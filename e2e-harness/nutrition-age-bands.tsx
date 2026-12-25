/** Assessment results for a child with SAM, a breastfed infant, a pregnant woman and an older adult (fictional). */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { assessNutrition } from '../src/clinical/nutrition/assess';
import { AssessmentResultView } from '../src/components/nutrition/AssessmentResultView';

const CASES: [string, Parameters<typeof assessNutrition>[0]][] = [
  ['sam', { ageYears: 1, sex: 'male', weightKg: 7, heightCm: 72, muacCm: 10.9, dangerSign: true }],
  ['infant', { ageYears: 0, ageMonths: 8, sex: 'female', weightKg: 7.8, heightCm: 69 }],
  ['child', { ageYears: 7, sex: 'female', weightKg: 21, heightCm: 120, woundAreaCm2: 12 }],
  ['pregnant', { ageYears: 27, sex: 'female', weightKg: 62, heightCm: 163, pregnant: true, trimester: 2 }],
  ['older', { ageYears: 79, sex: 'male', weightKg: 58, heightCm: 168, mobility: 'chair' }],
];
const which = new URLSearchParams(location.search).get('case') || 'sam';
const c = CASES.find(x => x[0] === which)!;
createRoot(document.getElementById('root')!).render(<React.StrictMode><div data-testid="ready"><AssessmentResultView a={assessNutrition(c[1])} /></div></React.StrictMode>);
