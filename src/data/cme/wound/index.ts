/**
 * The wound care and chronic ulcer CME section, shared by all three training
 * levels. Each level gets its own module and topic ids (progress is stored
 * per topic id), but the articles are the same text.
 *
 * Type-only imports from medicalTrainingService keep this free of a runtime
 * import cycle: that service imports this file.
 */
import type { CMEArticle, CMEModule, TrainingLevel } from '../../../services/medicalTrainingService';
import { WOUND_CARE_PRINCIPLES } from './principles';
import { WOUND_CLASSIFICATIONS } from './classifications';
import { CHRONIC_LEG_ULCERS } from './legUlcers';
import { ULCER_PHASES } from './ulcerPhases';
import { WOUND_TIME_CONCEPTS } from './timeConcepts';

export const WOUND_CARE_ARTICLES: CMEArticle[] = [
  WOUND_CARE_PRINCIPLES,
  WOUND_CLASSIFICATIONS,
  CHRONIC_LEG_ULCERS,
  ULCER_PHASES,
  WOUND_TIME_CONCEPTS,
];

const PLACEMENT: Record<TrainingLevel, { prefix: string; moduleId: string; title: string }> = {
  house_officer: { prefix: 'ho', moduleId: 'ho-module-12', title: 'Module 12: Wound Care and Chronic Ulcers' },
  junior_resident: { prefix: 'jr', moduleId: 'jr-module-8', title: 'Section 8: Wound Care and Chronic Ulcers' },
  senior_resident: { prefix: 'sr', moduleId: 'sr-module-12', title: 'Module 12: Wound Care and Chronic Ulcers' },
};

export function woundCareModule(level: TrainingLevel): CMEModule {
  const { prefix, moduleId, title } = PLACEMENT[level];
  return {
    id: moduleId,
    title,
    level,
    topics: WOUND_CARE_ARTICLES.map((article, i) => ({
      id: `${prefix}-wc-${i + 1}`,
      moduleId,
      title: article.title,
      article: {
        ...article,
        selfAssessment: article.selfAssessment.map(q => ({ ...q, id: `${prefix}-${q.id}` })),
      },
    })),
  };
}
