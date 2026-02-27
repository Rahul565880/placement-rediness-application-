import { SKILL_KEYWORDS, type ExtractedSkills, getAllSkills } from '../types/analysis';

// Default skills when no skills detected
const DEFAULT_SKILLS: ExtractedSkills = {
  coreCS: [],
  languages: [],
  web: [],
  data: [],
  cloud: [],
  testing: [],
  other: ['Communication', 'Problem solving', 'Basic coding', 'Projects'],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const normalizedText = jdText.toLowerCase();
  
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: [],
  };

  // Map category names to ExtractedSkills keys
  const categoryMap: Record<string, keyof ExtractedSkills> = {
    'Core CS': 'coreCS',
    'Languages': 'languages',
    'Web': 'web',
    'Data': 'data',
    'Cloud/DevOps': 'cloud',
    'Testing': 'testing',
  };

  for (const [categoryName, keywords] of Object.entries(SKILL_KEYWORDS)) {
    const foundSkills: string[] = [];

    for (const keyword of keywords) {
      const normalizedKeyword = keyword.toLowerCase();
      // Check for exact word match or common variations
      const regex = new RegExp(
        `\\b${normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`,
        'i'
      );
      
      if (regex.test(normalizedText)) {
        foundSkills.push(keyword);
      }
    }

    if (foundSkills.length > 0) {
      const key = categoryMap[categoryName];
      if (key) {
        extracted[key] = foundSkills;
      }
    }
  }

  // If no skills found in any category, use default skills
  const hasAnySkills = getAllSkills(extracted).length > 0;
  if (!hasAnySkills) {
    return { ...DEFAULT_SKILLS };
  }

  return extracted;
}

// Helper to check if extraction returned empty results
export function hasNoSkills(extracted: ExtractedSkills): boolean {
  return getAllSkills(extracted).length === 0;
}

export function detectCategories(jdText: string): string[] {
  const normalizedText = jdText.toLowerCase();
  const detectedCategories: string[] = [];

  for (const [categoryName, keywords] of Object.entries(SKILL_KEYWORDS)) {
    for (const keyword of keywords) {
      const normalizedKeyword = keyword.toLowerCase();
      const regex = new RegExp(
        `\\b${normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`,
        'i'
      );
      
      if (regex.test(normalizedText)) {
        detectedCategories.push(categoryName);
        break; // Only count category once
      }
    }
  }

  return detectedCategories;
}
