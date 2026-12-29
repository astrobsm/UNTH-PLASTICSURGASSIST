// @vitest-environment node
import { describe, it, expect, vi } from 'vitest';

// The patient record, as the bridge fetches it (synthetic patient).
const UPLOADS = { uploads: [{ results: [
  { test_name: 'WBC', result_value: '16.92', unit: '10^9/L' },
  { test_name: 'HCT', result_value: '21.4', unit: '%' },
  { test_name: 'RDW-CV', result_value: '32.8', unit: '%' },
  { test_name: 'NEU%', result_value: '78.2', unit: '%' },
  { test_name: 'LYM%', result_value: '15.9', unit: '%' },
  { test_name: 'BAS%', result_value: '0.2', unit: '%' },
] }] };
vi.mock('../services/apiClient', () => ({
  apiClient: { get: (url: string) => Promise.resolve(url.startsWith('/investigation-uploads') ? UPLOADS : null) },
}));

import { buildFromPatientRecord } from '../services/clinicianAssistant/patientBridge';
import { toPercentage } from '../services/clinicianAssistant/analyteMapping';

describe('percent-unit results that are not a white cell differential', () => {
  it('toPercentage accepts only the five white cell types', () => {
    expect(toPercentage('HCT', '21.4')).toBeNull();
    expect(toPercentage('RDW-CV', '32.8')).toBeNull();
    expect(toPercentage('NEU%', '78.2')?.key).toBe('neut');
    expect(toPercentage('BAS%', '0.2')?.key).toBe('baso');
  });

  it('a haematocrit of 21.4% stays a haematocrit, not a cell count', async () => {
    const { extraction } = await buildFromPatientRecord('7');
    const by = (k: string) => extraction.analytes.filter(a => a.key === k);
    expect(by('hct').map(a => a.value)).toEqual([21.4]);
    expect(by('rdw').map(a => a.value)).toEqual([32.8]);
    // The real differential still becomes absolute counts: 16.92 × 78.2% ≈ 13.2.
    expect(by('neut')[0]?.value).toBeCloseTo(13.23, 1);
    expect(by('baso')).toHaveLength(1);
  });
});
