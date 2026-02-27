import { type RoundMappingItem, type CompanySize, type ExtractedSkills, getAllSkills } from '../types/analysis';

export function generateRoundMapping(
  companySize: CompanySize,
  skills: ExtractedSkills
): RoundMappingItem[] {
  const allSkills = getAllSkills(skills);
  const hasSkill = (keyword: string) => 
    allSkills.some(s => s.toLowerCase().includes(keyword.toLowerCase()));
  
  const hasDSA = hasSkill('DSA');
  const hasWeb = hasSkill('React') || hasSkill('Node') || hasSkill('Angular');
  const hasSystemDesign = hasSkill('System Design') || hasSkill('AWS') || hasSkill('Cloud');
  
  if (companySize === 'enterprise') {
    return generateEnterpriseRounds(hasDSA, hasWeb, hasSystemDesign);
  } else if (companySize === 'mid') {
    return generateMidSizeRounds(hasDSA, hasWeb, hasSystemDesign);
  } else {
    return generateStartupRounds(hasDSA, hasWeb, hasSystemDesign);
  }
}

function generateEnterpriseRounds(hasDSA: boolean, hasWeb: boolean, hasSystemDesign: boolean): RoundMappingItem[] {
  return [
    {
      roundTitle: 'Round 1: Online Assessment',
      focusAreas: hasDSA ? ['Arrays', 'Strings', 'Basic DSA', 'Aptitude'] : ['Aptitude', 'Logical reasoning', 'Basic coding'],
      whyItMatters: 'Screens large applicant pools efficiently. Tests fundamental problem-solving under time pressure.',
    },
    {
      roundTitle: 'Round 2: Technical Round 1',
      focusAreas: hasDSA ? ['Trees', 'Graphs', 'DP', 'OOP', 'DBMS'] : ['Core concepts', 'Problem solving', 'Debugging'],
      whyItMatters: 'Validates depth of technical knowledge and ability to explain your thought process clearly.',
    },
    {
      roundTitle: 'Round 3: Technical Round 2',
      focusAreas: hasWeb ? ['React/Node', 'Projects', 'REST APIs', 'Architecture'] : ['Projects', 'Technical depth', 'Best practices'],
      whyItMatters: 'Assesses practical experience and ability to apply knowledge to real-world scenarios.',
    },
    {
      roundTitle: hasSystemDesign ? 'Round 4: System Design Round' : 'Round 4: Managerial Round',
      focusAreas: hasSystemDesign ? ['Scalability', 'Database design', 'Microservices'] : ['Behavioral', 'Leadership', 'Communication'],
      whyItMatters: hasSystemDesign 
        ? 'Tests ability to design scalable, maintainable systems - critical for senior roles.'
        : 'Evaluates cultural fit and alignment with company values.',
    },
    {
      roundTitle: 'Round 5: HR Round',
      focusAreas: ['Salary negotiation', 'Joining date', 'Questions for HR'],
      whyItMatters: 'Ensures mutual fit and aligns expectations before extending an offer.',
    },
  ];
}

function generateMidSizeRounds(hasDSA: boolean, hasWeb: boolean, hasSystemDesign: boolean): RoundMappingItem[] {
  return [
    {
      roundTitle: 'Round 1: Technical Screening',
      focusAreas: hasDSA ? ['DSA', 'Coding', 'Aptitude'] : ['Coding', 'Basics', 'Aptitude'],
      whyItMatters: 'Quick assessment of technical competence and problem-solving approach.',
    },
    {
      roundTitle: 'Round 2: Technical Deep Dive',
      focusAreas: hasWeb ? ['Frontend', 'Backend', 'Projects', 'APIs'] : ['Technical depth', 'Projects', 'Best practices'],
      whyItMatters: 'Evaluates hands-on experience and depth of understanding in relevant technologies.',
    },
    {
      roundTitle: hasSystemDesign ? 'Round 3: Design Round' : 'Round 3: Culture Fit',
      focusAreas: hasSystemDesign ? ['Design patterns', 'Scalability'] : ['Behavioral', 'Values', 'Growth mindset'],
      whyItMatters: hasSystemDesign 
        ? 'Tests architectural thinking for growth-stage challenges.'
        : 'Mid-size companies prioritize cultural alignment for team cohesion.',
    },
    {
      roundTitle: 'Round 4: Final Round',
      focusAreas: ['Leadership', 'Expectations', 'Compensation'],
      whyItMatters: 'Leadership sign-off and final alignment on role expectations.',
    },
  ];
}

function generateStartupRounds(_hasDSA: boolean, hasWeb: boolean, _hasSystemDesign: boolean): RoundMappingItem[] {
  return [
    {
      roundTitle: 'Round 1: Practical Coding',
      focusAreas: ['Practical coding', 'Debugging', 'Code quality'],
      whyItMatters: 'Startups need developers who can ship code quickly and solve practical problems.',
    },
    {
      roundTitle: 'Round 2: System & Architecture',
      focusAreas: hasWeb ? ['Full stack', 'Product sense', 'Iteration'] : ['Architecture', 'Problem solving', 'Ownership'],
      whyItMatters: 'Tests ability to build and iterate on products with limited resources.',
    },
    {
      roundTitle: 'Round 3: Culture & Fit',
      focusAreas: ['Ownership', 'Adaptability', 'Mission alignment', 'Growth mindset'],
      whyItMatters: 'Early-stage startups prioritize cultural fit and willingness to wear multiple hats.',
    },
  ];
}
