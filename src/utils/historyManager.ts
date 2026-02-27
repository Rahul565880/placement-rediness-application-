import { type AnalysisResult, type AnalysisInput, getAllSkills } from '../types/analysis';
import { extractSkills } from './skillExtractor';
import { calculateReadinessScore } from './readinessScore';
import { generateChecklist, generate7DayPlan, generateQuestions } from './planGenerator';
import { generateCompanyIntel } from './companyIntel';
import { generateRoundMapping } from './roundMapping';

const STORAGE_KEY = 'placement_analysis_history';

// Validate that an entry matches the required schema
function isValidAnalysisEntry(entry: unknown): entry is AnalysisResult {
  if (!entry || typeof entry !== 'object') return false;
  
  const e = entry as Record<string, unknown>;
  
  // Check required fields
  const hasRequiredFields = 
    typeof e.id === 'string' &&
    typeof e.createdAt === 'string' &&
    typeof e.updatedAt === 'string' &&
    typeof e.company === 'string' &&
    typeof e.role === 'string' &&
    typeof e.jdText === 'string' &&
    typeof e.baseScore === 'number' &&
    typeof e.finalScore === 'number' &&
    typeof e.skillConfidenceMap === 'object' &&
    Array.isArray(e.checklist) &&
    Array.isArray(e.plan7Days) &&
    Array.isArray(e.questions) &&
    Array.isArray(e.roundMapping) &&
    typeof e.extractedSkills === 'object';
  
  if (!hasRequiredFields) return false;
  
  // Validate extractedSkills structure
  const skills = e.extractedSkills as Record<string, unknown>;
  const hasValidSkills = 
    Array.isArray(skills.coreCS) &&
    Array.isArray(skills.languages) &&
    Array.isArray(skills.web) &&
    Array.isArray(skills.data) &&
    Array.isArray(skills.cloud) &&
    Array.isArray(skills.testing) &&
    Array.isArray(skills.other);
  
  return hasValidSkills;
}

export function getHistory(): AnalysisResult[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        // Filter out corrupted entries
        const validEntries = parsed.filter(isValidAnalysisEntry);
        
        // If some entries were filtered out, log and update storage
        if (validEntries.length < parsed.length) {
          console.warn(`Filtered out ${parsed.length - validEntries.length} corrupted entries`);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(validEntries));
        }
        
        return validEntries;
      }
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  return [];
}

export function hasCorruptedEntries(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed.some(entry => !isValidAnalysisEntry(entry));
      }
    }
  } catch {
    return false;
  }
  return false;
}

export function saveToHistory(result: AnalysisResult): void {
  try {
    const history = getHistory();
    // Add new result at the beginning
    const updatedHistory = [result, ...history];
    // Keep only last 50 entries
    const trimmedHistory = updatedHistory.slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

export function getAnalysisById(id: string): AnalysisResult | null {
  const history = getHistory();
  return history.find(item => item.id === id) || null;
}

export function deleteAnalysis(id: string): void {
  try {
    const history = getHistory();
    const updatedHistory = history.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Error deleting from localStorage:', error);
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}

export function analyzeJobDescription(input: AnalysisInput): AnalysisResult {
  const { company, role, jdText } = input;
  const now = new Date().toISOString();

  // Extract skills
  const extractedSkills = extractSkills(jdText);
  const allSkills = getAllSkills(extractedSkills);

  // Calculate base readiness score (computed only once on analyze)
  const baseScore = calculateReadinessScore(jdText, company, role);

  // Generate outputs using standardized schema
  const checklist = generateChecklist(extractedSkills);
  const plan7Days = generate7DayPlan(extractedSkills);
  const questions = generateQuestions(extractedSkills);

  // Initialize skill confidence map (default all to 'practice')
  const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
  allSkills.forEach((skill) => {
    skillConfidenceMap[skill] = 'practice';
  });

  // Generate company intel if company name provided
  const companyIntel = generateCompanyIntel(company);

  // Generate round mapping based on company size and skills
  const roundMapping = companyIntel 
    ? generateRoundMapping(companyIntel.size, extractedSkills)
    : [];

  // Calculate initial finalScore (same as baseScore initially)
  const finalScore = baseScore;

  // Create result with standardized schema
  const result: AnalysisResult = {
    // Core identifiers
    id: generateId(),
    createdAt: now,
    updatedAt: now,
    
    // Input fields
    company: company || '',
    role: role || '',
    jdText,
    
    // Skills (standardized schema)
    extractedSkills,
    
    // Round mapping (standardized schema)
    roundMapping,
    
    // Preparation content
    checklist,
    plan7Days,
    questions,
    
    // Scoring (stable)
    baseScore,
    skillConfidenceMap,
    finalScore,
    
    // Optional company intel
    companyIntel: companyIntel || undefined,
    
    // Legacy fields for backward compatibility
    readinessScore: finalScore,
    plan: plan7Days.map(p => ({ day: p.day, title: p.focus, tasks: p.tasks })),
  };

  // Save to history
  saveToHistory(result);

  return result;
}

export function updateSkillConfidence(
  id: string,
  skill: string,
  confidence: 'know' | 'practice'
): AnalysisResult | null {
  const history = getHistory();
  const index = history.findIndex((item) => item.id === id);
  
  if (index === -1) return null;
  
  const item = history[index];
  
  // Update confidence map
  item.skillConfidenceMap[skill] = confidence;
  
  // Calculate finalScore based on baseScore + skill adjustments
  // baseScore remains unchanged (computed only on analyze)
  const knowCount = Object.values(item.skillConfidenceMap).filter((v) => v === 'know').length;
  const practiceCount = Object.values(item.skillConfidenceMap).filter((v) => v === 'practice').length;
  
  // +2 for each "know", -2 for each "practice" (from baseScore)
  let adjustedScore = item.baseScore + (knowCount * 2) - (practiceCount * 2);
  
  // Bounds: 0-100
  item.finalScore = Math.max(0, Math.min(100, adjustedScore));
  
  // Update timestamp
  item.updatedAt = new Date().toISOString();
  
  // Update legacy fields for backward compatibility
  item.readinessScore = item.finalScore;
  
  // Save back
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  
  return item;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
