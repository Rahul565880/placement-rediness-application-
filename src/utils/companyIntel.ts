import { type CompanyIntel, type CompanySize } from '../types/analysis';

// Known enterprise companies
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'ibm',
  'oracle', 'sap', 'salesforce', 'adobe', 'intel', 'qualcomm',
  'cisco', 'dell', 'hp', 'hpe', 'vmware', 'broadcom',
  'jpmorgan', 'goldman sachs', 'morgan stanley', 'bank of america',
  'wells fargo', 'citi', 'citigroup', 'deutsche bank',
];

// Known mid-size companies
const MIDSIZE_COMPANIES = [
  'zoho', 'freshworks', 'postman', 'razorpay', 'zerodha',
  ' CRED', 'phonepe', 'paytm', 'swiggy', 'zomato', 'ola',
  'uber india', 'flipkart', 'myntra', 'bigbasket',
];

export function generateCompanyIntel(companyName: string): CompanyIntel | null {
  if (!companyName.trim()) {
    return null;
  }

  const normalizedName = companyName.toLowerCase().trim();
  
  // Determine size
  let size: CompanySize = 'startup';
  let isKnown = false;
  
  if (ENTERPRISE_COMPANIES.some(c => normalizedName.includes(c))) {
    size = 'enterprise';
    isKnown = true;
  } else if (MIDSIZE_COMPANIES.some(c => normalizedName.includes(c))) {
    size = 'mid';
    isKnown = true;
  }
  
  // Infer industry
  const industry = inferIndustry(normalizedName);
  
  // Get hiring focus based on size
  const hiringFocus = getHiringFocus(size);
  
  return {
    name: companyName,
    industry,
    size,
    sizeLabel: getSizeLabel(size),
    hiringFocus,
    isKnown,
  };
}

function inferIndustry(companyName: string): string {
  // Check for finance/banking keywords
  if (companyName.includes('bank') || companyName.includes('finance') || 
      companyName.includes('capital') || companyName.includes('invest')) {
    return 'Finance & Banking';
  }
  
  // Check for healthcare
  if (companyName.includes('health') || companyName.includes('med') || 
      companyName.includes('pharma') || companyName.includes('bio')) {
    return 'Healthcare';
  }
  
  // Default to Technology Services
  return 'Technology Services';
}

function getSizeLabel(size: CompanySize): string {
  switch (size) {
    case 'startup':
      return 'Startup (<200 employees)';
    case 'mid':
      return 'Mid-size (200-2000 employees)';
    case 'enterprise':
      return 'Enterprise (2000+ employees)';
    default:
      return 'Unknown';
  }
}

function getHiringFocus(size: CompanySize): string {
  switch (size) {
    case 'startup':
      return 'Practical problem solving, stack depth, and ability to work in fast-paced environments with minimal supervision.';
    case 'mid':
      return 'Balanced focus on technical skills and cultural fit, with emphasis on growth mindset and adaptability.';
    case 'enterprise':
      return 'Structured approach to DSA, core CS fundamentals, and ability to work within established processes and teams.';
    default:
      return 'General technical skills and cultural fit.';
  }
}
