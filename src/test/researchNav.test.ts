// @vitest-environment node
/** Research & Analytics is in the sidebar (not the per-patient actions) for the research roles. */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { canAccess } from '../config/routeAccess';

describe('Research & Analytics in the sidebar', () => {
  const layout = readFileSync('src/components/Layout.tsx', 'utf8');
  const sidebar = layout.slice(layout.indexOf('const navigation = ['), layout.indexOf('export const patientActions'));
  const patient = layout.slice(layout.indexOf('export const patientActions'));
  it('is a sidebar entry, not a patient action', () => {
    expect(sidebar).toContain("href: '/research'");
    expect(patient).not.toContain("href: '/research'");
  });
  it('shows for consultants and registrars, not house officers', () => {
    for (const r of ['consultant', 'senior_registrar', 'registrar', 'admin', 'super_admin']) expect(canAccess('/research', r), r).toBe(true);
    expect(canAccess('/research', 'house_officer')).toBe(false);
  });
});
