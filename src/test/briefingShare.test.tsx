/**
 * Team briefing links, device side: the copy that leaves the device, the
 * Share dialog and the link holder's page. The server rules are tested on a
 * real Postgres in briefingLinksDb.test.ts. Fictional data only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock('../services/apiClient', () => ({ apiClient: api, default: api }));
vi.mock('react-hot-toast', () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));

import { buildBriefing } from '../services/briefing/buildBriefing';
import { withoutSensitive } from '../services/briefing/filters';
import { teamCopy, copyKey, briefingFromCopy, refusalText } from '../services/briefing/share';
import { copyProblem } from '../../api/_lib/briefingLinks.js';
import { TeamLinkButton } from '../components/briefing/TeamLinkButton';
import { BriefingDeck, DECK_BUTTON } from '../components/briefing/BriefingDeck';
import TeamBriefingPage from '../pages/TeamBriefingPage';
import { NOW, record } from './briefingFixture';
import type { Briefing } from '../services/briefing/types';

const deck = (over = {}, now = NOW) => buildBriefing(record(over), now);

describe('the copy that leaves the device', () => {
  it('has no photographs and no sensitive condition, and the server accepts it', () => {
    const full = deck();
    expect(JSON.stringify(full.slides)).toMatch(/data:image/);
    expect(JSON.stringify(full.slides)).toMatch(/HIV|Dolutegravir|viral load/i);
    const c = teamCopy(full);
    const text = JSON.stringify(c);
    expect(text).not.toMatch(/data:image/);
    expect(text).not.toMatch(/HIV|Retroviral|Dolutegravir|viral load/i);
    expect(c.slides.some((s) => s.blocks.some((b) => b.kind === 'photos'))).toBe(false);
    expect(text).toMatch(/photograph.*shown only to signed-in staff/);
    expect(copyProblem(c)).toBeNull();
    expect(c).not.toHaveProperty('ref'); // the hospital number stays on the device
    expect(JSON.stringify(c.slides[0])).not.toMatch(/"Built"/); // "Published hh:mm" shows instead
  });

  it('the server refuses an unfiltered deck', () => {
    const full = deck();
    const raw = { v: 1, setting: 'ward', patientName: full.patientName, where: full.where, builtAt: full.builtAt.toISOString(), slides: full.slides };
    expect(copyProblem(raw)).toBe('has_photos');
    const photoFree = { ...raw, slides: teamCopy(full).slides.concat([{ id: 'x', section: 'diagnosis', title: 'Diagnosis', blocks: [{ kind: 'bullets', items: ['HIV on TLD'] }], notes: [] }]) };
    expect(copyProblem(photoFree)).toBe('sensitive');
  });

  it('changes key only when what a link holder sees changes', () => {
    const a = teamCopy(deck());
    expect(copyKey(teamCopy(deck({}, new Date('2026-12-20T09:30:00'))))).toBe(copyKey(a));
    const b = teamCopy(deck({ wardRounds: [{ id: 10, round_date: '2026-12-20', reviewing_doctor: 'Dr Test Consultant', clinical_notes: 'Graft take 95%.' }] }));
    expect(copyKey(b)).not.toBe(copyKey(a));
  });

  it('a block whose heading or table head names a sensitive condition goes whole', () => {
    const b: Briefing = { setting: 'ward', patientName: 'Ada Testcase', where: 'Ward 2', builtAt: NOW, slides: [
      { id: 't', section: 'title', title: 'Ada Testcase', blocks: [], notes: [] },
      { id: 'l', section: 'labs', title: 'Labs', blocks: [
        { kind: 'table', head: ['CD4 count', 'Date'], rows: [['350', '1 Dec']] },
        { kind: 'bullets', heading: 'HIV clinic', items: ['Review in 2 weeks'] },
        { kind: 'bullets', heading: 'Ward', items: ['Dressing daily'] },
      ], notes: [] },
    ] };
    const out = withoutSensitive(b);
    expect(out.slides[1].blocks).toEqual([{ kind: 'bullets', heading: 'Ward', items: ['Dressing daily'] }]);
  });

  it('a stored copy turns back into the same deck', () => {
    const c = JSON.parse(JSON.stringify(teamCopy(deck())));
    const back = briefingFromCopy(c);
    expect(back.builtAt).toBeInstanceOf(Date);
    expect(back.builtAt.toISOString()).toBe(c.builtAt);
    expect(back.slides.map((s) => s.id)).toEqual(c.slides.map((s: any) => s.id));
  });

  it('every refusal reads as plain words', () => {
    expect(refusalText({ error: 'wrong_pin', tries_left: 1 })).toMatch(/1 more try before the link locks/);
    expect(refusalText({ error: 'ended' })).toMatch(/discharged/);
    expect(refusalText({ error: 'withdrawn' })).toMatch(/withdrawn/);
    expect(refusalText({ error: 'whatever' })).toMatch(/not valid/);
  });
});

const link = (over = {}) => ({
  id: 1, label: 'Ward 2 nurses', created_by_name: 'Dr Test Registrar', created_at: '2026-12-20T08:00:00Z', expires_at: '2026-12-27T08:00:00Z',
  failed_total: 0, locked_until: null, revoked_at: null, revoked_by_name: null, revoke_reason: null, open_count: 2, last_opened_at: null, status: 'active', ...over,
});

describe('Share dialog (signed-in staff)', () => {
  beforeEach(() => { api.get.mockReset(); api.post.mockReset(); });

  it('says when the database update has not been run', async () => {
    api.get.mockRejectedValue(Object.assign(new Error('[HTTP 503] not_set_up'), { status: 503 }));
    render(<TeamLinkButton patientId="7" briefing={deck()} className={DECK_BUTTON} />);
    fireEvent.click(screen.getByTestId('team-link-open'));
    expect(await screen.findByTestId('team-link-not-set-up')).toHaveTextContent(/migration 025/);
    expect(screen.queryByTestId('team-link-form')).toBeNull();
    expect(api.post).not.toHaveBeenCalled();
  });

  it('publishes a filtered copy only while a link is live, and only when it changed', async () => {
    api.get.mockResolvedValue({ links: [link()], published_at: null });
    api.post.mockResolvedValue({ ok: true, stored: true });
    const { rerender } = render(<TeamLinkButton patientId="7" briefing={deck()} className={DECK_BUTTON} />);
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(1));
    const [url, body] = api.post.mock.calls[0];
    expect(url).toBe('/briefing-links?action=publish');
    expect(JSON.stringify(body.copy)).not.toMatch(/data:image|HIV|Dolutegravir/);
    // A rebuild with the same content (only the clock moved) sends nothing.
    rerender(<TeamLinkButton patientId="7" briefing={deck({}, new Date('2026-12-20T09:01:00'))} className={DECK_BUTTON} />);
    // A real change is sent.
    rerender(<TeamLinkButton patientId="7" briefing={deck({ wardRounds: [{ id: 11, round_date: '2026-12-20', reviewing_doctor: 'Dr Test Consultant', clinical_notes: 'Seen.' }] })} className={DECK_BUTTON} />);
    await waitFor(() => expect(api.post).toHaveBeenCalledTimes(2));
  });

  it('sends nothing when the patient has no live link', async () => {
    api.get.mockResolvedValue({ links: [link({ status: 'withdrawn' }), link({ id: 2, status: 'ended' })], published_at: null });
    render(<TeamLinkButton patientId="7" briefing={deck()} className={DECK_BUTTON} />);
    await waitFor(() => expect(api.get).toHaveBeenCalled());
    await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
    expect(api.post).not.toHaveBeenCalled();
  });

  it('makes a link: shows the link and PIN once, and the WhatsApp text has no PIN', async () => {
    api.get.mockResolvedValue({ links: [], published_at: null });
    api.post.mockResolvedValue({ ok: true, id: 5, token: 'tok_' + 'a'.repeat(40), expires_at: '2026-12-27T08:00:00Z', ends_at_discharge: true });
    render(<TeamLinkButton patientId="7" briefing={deck()} className={DECK_BUTTON} />);
    fireEvent.click(screen.getByTestId('team-link-open'));
    const form = await screen.findByTestId('team-link-form');
    expect(form).toBeTruthy();
    fireEvent.change(screen.getByTestId('team-link-label'), { target: { value: 'Ward 2 nurses' } });
    fireEvent.change(screen.getByTestId('team-link-pin-input'), { target: { value: '48a21' } });
    expect((screen.getByTestId('team-link-pin-input') as HTMLInputElement).value).toBe('4821');
    fireEvent.click(screen.getByTestId('team-link-create'));
    await screen.findByTestId('team-link-made');
    const [url, body] = api.post.mock.calls[0];
    expect(url).toBe('/briefing-links?action=create');
    expect(body).toMatchObject({ patientId: '7', label: 'Ward 2 nurses', pin: '4821', days: 7 });
    expect(JSON.stringify(body.copy)).not.toMatch(/data:image|HIV/);
    expect(screen.getByTestId('team-link-url')).toHaveTextContent(`/team-briefing/tok_${'a'.repeat(40)}`);
    expect(screen.getByTestId('team-link-pin')).toHaveTextContent('4821');
    const wa = screen.getByTestId('team-link-whatsapp');
    expect(wa).toHaveTextContent('(you send it)');
    expect(decodeURIComponent(wa.getAttribute('href')!)).not.toContain('4821');
  });

  it('keys typed in the dialog do not drive the slideshow behind it', async () => {
    api.get.mockResolvedValue({ links: [], published_at: null });
    const onClose = vi.fn();
    const b = deck();
    render(<BriefingDeck briefing={b} onClose={onClose} actions={<TeamLinkButton patientId="7" briefing={b} className={DECK_BUTTON} />} />);
    fireEvent.click(screen.getByTestId('team-link-open'));
    await screen.findByTestId('team-link-form');
    const before = screen.getByTestId('slide-counter').textContent;
    fireEvent.keyDown(screen.getByTestId('team-link-create'), { key: 'ArrowRight' });
    expect(screen.getByTestId('slide-counter').textContent).toBe(before);
    fireEvent.keyDown(screen.getByTestId('team-link-create'), { key: 'Escape' });
    expect(screen.queryByTestId('team-link-dialog')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('the link holder\'s page', () => {
  const fetchMock = vi.fn();
  beforeEach(() => { fetchMock.mockReset(); vi.stubGlobal('fetch', fetchMock); });
  const reply = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
  const page = (refreshMs = 60_000) => render(
    <MemoryRouter initialEntries={['/team-briefing/tok123tok123tok123tok123']}>
      <Routes><Route path="/team-briefing/:token" element={<TeamBriefingPage refreshMs={refreshMs} />} /></Routes>
    </MemoryRouter>,
  );

  it('asks for the PIN, explains a wrong one, then shows the read-only deck', async () => {
    const copy = JSON.parse(JSON.stringify(teamCopy(deck())));
    fetchMock
      .mockResolvedValueOnce(reply({ ok: false, error: 'wrong_pin', tries_left: 4 }))
      .mockResolvedValueOnce(reply({ ok: true, briefing: copy, published_at: '2026-12-20T09:05:00Z' }));
    page();
    fireEvent.change(screen.getByTestId('team-briefing-pin'), { target: { value: '1111' } });
    fireEvent.click(screen.getByTestId('team-briefing-open'));
    expect(await screen.findByTestId('team-briefing-message')).toHaveTextContent(/4 more tries/);
    fireEvent.change(screen.getByTestId('team-briefing-pin'), { target: { value: '4821' } });
    fireEvent.click(screen.getByTestId('team-briefing-open'));
    await screen.findByTestId('briefing-deck');
    expect(screen.getByTestId('briefing-updated')).toHaveTextContent(/Published .* read-only/);
    expect(screen.queryByTestId('deck-download')).toBeNull();
    expect(screen.queryByTestId('team-link-open')).toBeNull();
    const sent = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(sent).toEqual({ token: 'tok123tok123tok123tok123', pin: '4821' });
  });

  it('checks for a newer copy with the PIN it was given, and drops the deck when the link ends', async () => {
    const copy = JSON.parse(JSON.stringify(teamCopy(deck())));
    fetchMock
      .mockResolvedValueOnce(reply({ ok: true, briefing: copy, published_at: '2026-12-20T09:05:00Z' }))
      .mockResolvedValueOnce(reply({ ok: true, unchanged: true, published_at: '2026-12-20T09:05:00Z' }))
      .mockResolvedValue(reply({ ok: false, error: 'ended' }));
    page(40);
    fireEvent.change(screen.getByTestId('team-briefing-pin'), { target: { value: '4821' } });
    fireEvent.click(screen.getByTestId('team-briefing-open'));
    await screen.findByTestId('briefing-deck');
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({ token: 'tok123tok123tok123tok123', pin: '4821', since: '2026-12-20T09:05:00Z' });
    expect(await screen.findByTestId('team-briefing-message')).toHaveTextContent(/discharged/);
    expect(screen.queryByTestId('briefing-deck')).toBeNull();
  });
});
