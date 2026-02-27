export type SkillConfidence = 'know' | 'practice';
export type CompanySize = 'startup' | 'mid' | 'enterprise';

// Standardized ExtractedSkills Schema
export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloud: string[];
  testing: string[];
  other: string[];
}

// Helper to get all skills as flat array
export function getAllSkills(skills: ExtractedSkills): string[] {
  return [
    ...skills.coreCS,
    ...skills.languages,
    ...skills.web,
    ...skills.data,
    ...skills.cloud,
    ...skills.testing,
    ...skills.other,
  ];
}

// Standardized RoundMapping Schema
export interface RoundMappingItem {
  roundTitle: string;
  focusAreas: string[];
  whyItMatters: string;
}

// Standardized Checklist Schema
export interface ChecklistItem {
  roundTitle: string;
  items: string[];
}

// Standardized Plan Schema
export interface Plan7DayItem {
  day: number;
  focus: string;
  tasks: string[];
}

export interface CompanyIntel {
  name: string;
  industry: string;
  size: CompanySize;
  sizeLabel: string;
  hiringFocus: string;
  isKnown: boolean;
}

// Legacy interfaces for backward compatibility during transition
export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface RoundChecklist {
  round: string;
  items: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
}

export interface Round {
  roundNumber: number;
  name: string;
  description: string;
  whyItMatters: string;
  focusAreas: string[];
}

export interface RoundMapping {
  rounds: Round[];
  estimatedTotalRounds: number;
}

// Standardized AnalysisResult Schema
export interface AnalysisResult {
  // Core identifiers
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // Input fields
  company: string;
  role: string;
  jdText: string;
  
  // Skills (standardized schema)
  extractedSkills: ExtractedSkills;
  
  // Round mapping (standardized schema)
  roundMapping: RoundMappingItem[];
  
  // Preparation content
  checklist: ChecklistItem[];
  plan7Days: Plan7DayItem[];
  questions: string[];
  
  // Scoring (stable)
  baseScore: number;
  skillConfidenceMap: Record<string, SkillConfidence>;
  finalScore: number;
  
  // Optional company intel
  companyIntel?: CompanyIntel;
  
  // Legacy fields for backward compatibility
  readinessScore?: number;
  plan?: DayPlan[];
}

export interface AnalysisInput {
  company: string;
  role: string;
  jdText: string;
}

export const SKILL_KEYWORDS: Record<string, string[]> = {
  'Core CS': ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Operating System', 'Database'],
  'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Golang', 'Ruby', 'PHP'],
  'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Angular', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'Tailwind'],
  'Data': ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'NoSQL', 'Database', 'Elasticsearch'],
  'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'Git', 'GitHub', 'Terraform'],
  'Testing': ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Testing', 'Automation'],
};
