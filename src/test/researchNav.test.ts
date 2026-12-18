// @vitest-environment node
/** Research & Analytics is in the menu (Training & Presentations), not the per-patient actions, for the research roles. */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { canAccess } from '../config/routeAccess';
import { hubById } from '../config/menu';

describe('Research & Analytics in the menu', () => {
  const layout = readFileSync('src/components/Layout.tsx', 'utf8');
  const patient = layout.slice(layout.indexOf('export const patientActions'));
  it('is a menu entry under Training & Presentations, not a patient action', () => {
    const training = hubById('training').sections.flatMap(s => s.items).map(i => i.href);
    expect(training).toContain('/research');
    expect(patient).not.toContain("href: '/research'");
  });
  it('shows for consultants and registrars, not house officers', () => {
    for (const r of ['consultant', 'senior_registrar', 'registrar', 'admin', 'super_admin']) expect(canAccess('/research', r), r).toBe(true);
    expect(canAccess('/research', 'house_officer')).toBe(false);
  });
});
