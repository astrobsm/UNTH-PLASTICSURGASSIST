/**
 * The care plan on the wound monitor screen: foreign body (and exposed bone)
 * from the latest assessment, by the same rules as the Dressing protocol PDF.
 */
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WoundCarePlan } from '../components/wound/WoundCarePlan';
import { dressingProtocol } from '../services/woundDressingProtocol';

const base = { granulation_pct: 70, slough_pct: 30, exudate_amount: 'moderate', tissue_types: [] as string[] };

describe('wound monitor care plan', () => {
  it('shows the foreign-body plan with its % when one is recorded', () => {
    render(<WoundCarePlan latest={{ ...base, foreign_body_pct: 5 } as any} />);
    const box = screen.getByTestId('plan-foreign-body');
    expect(box.textContent).toContain('Foreign body (5% of the wound bed)');
    expect(box.textContent).toMatch(/remove loose debris/);
    expect(box.textContent).toMatch(/do not remove on the ward; inform the operating surgeon/);
    expect(box.textContent).toMatch(/tetanus/);
    expect(box.textContent).toMatch(/X-ray for radio-opaque material, ultrasound for wood/);
    // The plan lines are the protocol's own, so the screen matches the PDF.
    const p = dressingProtocol({ ...base, foreign_body_pct: 5 } as any);
    for (const line of [...p.foreignBody.dressing, ...p.foreignBody.actions]) expect(box.textContent).toContain(line);
  });

  it('shows the foreign-body plan when only the chip is ticked, without a %', () => {
    render(<WoundCarePlan latest={{ ...base, tissue_types: ['foreign body'] } as any} />);
    const box = screen.getByTestId('plan-foreign-body');
    expect(box.textContent).toContain('Foreign body');
    expect(box.textContent).not.toMatch(/% of the wound bed/);
    expect(screen.getByTestId('wound-care-plan').textContent).toMatch(/never pull out embedded or surgical material/);
  });

  it('no foreign body: no foreign-body box, the ordinary plan still shows', () => {
    render(<WoundCarePlan latest={base as any} />);
    expect(screen.queryByTestId('plan-foreign-body')).toBeNull();
    expect(screen.queryByTestId('plan-exposed-bone')).toBeNull();
    expect(screen.getByTestId('wound-care-plan').textContent).toMatch(/Frequency/);
  });

  it('foreign body and exposed bone together: foreign body first, both shown', () => {
    render(<WoundCarePlan latest={{ ...base, foreign_body_pct: 4, bone_pct: 10 } as any} />);
    const fb = screen.getByTestId('plan-foreign-body');
    const bone = screen.getByTestId('plan-exposed-bone');
    expect(bone.textContent).toContain('Exposed bone (10% of the wound bed)');
    expect(fb.compareDocumentPosition(bone) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('the monitor page shows the plan and a foreign-body alert', async () => {
    const fs = await import('fs');
    const src = fs.readFileSync('src/pages/WoundProgressMonitorPage.tsx', 'utf8');
    expect(src).toMatch(/<WoundCarePlan latest=\{latest\} \/>/);
    expect(src).toMatch(/foreignBodyOf\(latest\)\.present/);
  });
});
