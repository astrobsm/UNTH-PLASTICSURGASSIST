/**
 * The menu in five groups (owner's design, 18 Dec): Today, Patients, Ward
 * Rounds, Clinic, Training & Presentations; every other screen inside the
 * group where the work happens, and nothing lost on the way.
 */
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MENU_HUBS, MENU_FOOTER, hubById, visibleSections, hubForPath, routeOf } from '../config/menu';

let role = 'house_officer';
vi.mock('../store/authStore', () => ({ useAuthStore: (sel: any) => sel({ user: { role } }) }));
// The ward page's patient list loads admissions; it has its own test.
vi.mock('../components/ward/WardPatientsPanel', () => ({ default: () => <div data-testid="ward-patients" /> }));

import MenuHubPage from '../pages/MenuHubPage';
import { HubShortcuts } from '../components/MenuHub';

const hrefsOf = (id: any, r?: string) => visibleSections(hubById(id), r).flatMap(s => s.items.map(i => routeOf(i.href)));
const allHrefs = () => [...MENU_HUBS.flatMap(h => [h.href, ...h.sections.flatMap(s => s.items.map(i => routeOf(i.href)))]), ...MENU_FOOTER.map(i => i.href)];

describe('the five groups', () => {
  it('are Today, Patients, Ward Rounds, Clinic, Training & Presentations, in that order', () => {
    expect(MENU_HUBS.map(h => h.name)).toEqual(['Today', 'Patients', 'Ward Rounds', 'Clinic', 'Training & Presentations']);
    expect(hubById('today').href).toBe('/');
  });

  it('every screen the old sidebar offered is still in the menu', () => {
    const old = ['/', '/patients', '/bulk-admit', '/ward-census', '/ward-list', '/departmental-meetings', '/academic-meetings', '/training',
      '/call-duty', '/clinic-duties', '/clinic-day-log', '/clinic-appointments', '/consults', '/wound-monitor', '/skin-grafts', '/scar-monitor',
      '/tumor-board', '/preoperative-workup', '/pre-surgical-conference', '/procedures', '/clinician-assistant', '/nutrition', '/critical-care',
      '/clinical-governance', '/research', '/notice-board', '/shopping-list', '/lymphedema', '/substance-detox', '/chat', '/conference',
      '/notifications', '/settings', '/ho-tracking', '/training-admin', '/admin'];
    const now = new Set(allHrefs());
    expect(old.filter(h => !now.has(h))).toEqual([]);
  });

  it('every link is a real route', () => {
    const app = readFileSync('src/App.tsx', 'utf8');
    const missing = [...new Set(allHrefs())].filter(h => !app.includes(`path="${h}"`));
    expect(missing).toEqual([]);
  });

  it('no screen is listed twice inside one group', () => {
    for (const h of MENU_HUBS) {
      const items = h.sections.flatMap(s => s.items.map(i => i.href + i.name));
      expect(new Set(items).size, h.name).toBe(items.length);
    }
  });

  it('Dept. meetings sit with academic meeting, training, training admin and HO tracking', () => {
    expect(hrefsOf('training', 'consultant')).toEqual(expect.arrayContaining(['/departmental-meetings', '/academic-meetings', '/training', '/training-admin', '/ho-tracking']));
  });

  it('risk assessment comes before booking surgery and before admission, in the clinic', () => {
    const clinic = hubById('clinic').sections.map(s => s.title);
    expect(clinic).toEqual(['Clinic day', 'Before surgery: risk assessment', 'Before admission: risk assessment', 'Plans & follow-up']);
    const surgery = hubById('clinic').sections[1].items.map(i => i.href);
    expect(surgery[0]).toBe('/clinic-appointments?tab=surgery');
    expect(hubById('clinic').sections[2].items[0].href).toBe('/patients?register=1');
  });

  it('the ward works toward discharge: plans, readiness, discharge, documents', () => {
    const wardSections = hubById('ward').sections;
    const last = wardSections[wardSections.length - 1];
    expect(last.title).toBe('Toward discharge');
    expect(last.items.map(i => i.href)).toEqual(['/labs?tab=chase', '/treatment-plan-manager', '/treatment-planning', '/admission-discharge', '/paperwork', '/patient-education']);
  });

  it('the new risk scores sit where they are taken: pre-op in clinic, falls and pressure on admission and the ward', () => {
    const items = (id: any, title: string) => hubById(id).sections.find(s => s.title === title)!.items.map(i => i.href);
    expect(items('clinic', 'Before surgery: risk assessment')).toContain('/risk-scores?set=preop');
    expect(items('clinic', 'Before admission: risk assessment')).toContain('/risk-scores?set=admission');
    expect(items('ward', 'Inpatient care & safety')).toContain('/risk-scores?set=admission');
    expect(items('patients', 'Plans, investigations & medicines')).toContain('/labs?tab=chase');
  });

  it('the old Admissions and Discharges addresses land on Admission & Discharge', () => {
    const app = readFileSync('src/App.tsx', 'utf8');
    expect(app).toContain('<Route path="/admissions" element={<Navigate to="/admission-discharge?tab=admit" replace />} />');
    expect(app).toContain('<Route path="/discharges" element={<Navigate to="/admission-discharge?tab=discharge" replace />} />');
  });
});

describe('what each role sees', () => {
  it('a house officer is not offered the consultant and supervisor screens', () => {
    const all = MENU_HUBS.flatMap(h => hrefsOf(h.id, 'house_officer'));
    for (const h of ['/ward-list', '/ward-census', '/training-admin', '/ho-tracking', '/research', '/audit-logs', '/topic-management']) expect(all).not.toContain(h);
    expect(all).toEqual(expect.arrayContaining(['/ward-rounds', '/training', '/academic-meetings', '/preoperative-workup']));
  });
  it('a consultant is', () => {
    const all = MENU_HUBS.flatMap(h => hrefsOf(h.id, 'consultant'));
    expect(all).toEqual(expect.arrayContaining(['/ward-list', '/ward-census', '/training-admin', '/ho-tracking', '/research']));
  });
});

describe('which group a page belongs to', () => {
  it('a group page is its own group; a patient record is under Patients', () => {
    expect(hubForPath('/clinic', null)).toBe('clinic');
    expect(hubForPath('/', null)).toBe('today');
    expect(hubForPath('/patients/42', 'ward')).toBe('patients');
  });
  it('a screen in two groups keeps the group you came from', () => {
    expect(hubForPath('/wound-monitor', 'clinic')).toBe('clinic');
    expect(hubForPath('/wound-monitor', 'ward')).toBe('ward');
    expect(hubForPath('/wound-monitor', null)).toBe('ward');
    expect(hubForPath('/labs', 'today')).toBe('patients');
  });
});

describe('the group pages', () => {
  beforeEach(() => { localStorage.clear(); });
  it('Clinic shows its sections as tiles with what each screen is for', () => {
    role = 'house_officer';
    render(<MemoryRouter><MenuHubPage hubId="clinic" /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Clinic');
    expect(screen.getByText('Before surgery: risk assessment')).toBeTruthy();
    const link = screen.getByText('Pre-op Risk Assessment').closest('a')!;
    expect(link.getAttribute('href')).toBe('/clinic-appointments?tab=surgery');
    expect(screen.getByText(/Caprini VTE, bleeding, RCRI cardiac risk/)).toBeTruthy();
  });
  it('Ward Rounds hides what the role cannot open', () => {
    role = 'house_officer';
    render(<MemoryRouter><MenuHubPage hubId="ward" /></MemoryRouter>);
    expect(screen.queryByText('Ward Round List')).toBeNull();
    role = 'consultant';
    render(<MemoryRouter><MenuHubPage hubId="ward" /></MemoryRouter>);
    expect(screen.getByText('Ward Round List')).toBeTruthy();
  });
  it('the strip on a page folds away and remembers', () => {
    role = 'consultant';
    const { unmount } = render(<MemoryRouter><HubShortcuts hubId="today" title="Today — quick links" /></MemoryRouter>);
    expect(screen.getByText('Call Duty Roster')).toBeTruthy();
    fireEvent.click(screen.getByText('Hide'));
    expect(screen.queryByText('Call Duty Roster')).toBeNull();
    unmount();
    render(<MemoryRouter><HubShortcuts hubId="today" title="Today — quick links" /></MemoryRouter>);
    expect(screen.queryByText('Call Duty Roster')).toBeNull();
  });
});
