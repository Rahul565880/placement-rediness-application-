import { detectCategories } from './skillExtractor';

export function calculateReadinessScore(
  jdText: string,
  company: string,
  role: string
): number {
  let score = 35; // Base score

  // +5 per detected category (max 30)
  const categories = detectCategories(jdText);
  const categoryBonus = Math.min(categories.length * 5, 30);
  score += categoryBonus;

  // +10 if company name provided
  if (company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (jdText.length > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}
