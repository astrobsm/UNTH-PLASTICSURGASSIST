/**
 * Family links, device side: the frozen family copy, the Family tab of the
 * Share dialog, and the family's own page. Server rules: briefingFamilyDb.test.ts.
 * Fictional data only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock('../services/apiClient', () => ({ apiClient: api, default: api }));
vi.mock('react-hot-toast', () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));

import { buildBriefing } from '../services/briefing/buildBriefing';
import { familyCopy } from '../services/briefing/share';
import { familyCopyProblem } from '../../api/_lib/familyLinks.js';
import { FamilyLinkPanel } from '../components/briefing/FamilyLinkPanel';
import { TeamLinkButton } from '../components/briefing/TeamLinkButton';
import { DECK_BUTTON } from '../components/briefing/BriefingDeck';
import { FamilyBriefingApp, tokenFromLocation } from '../family/FamilyBriefingApp';
import { NOW, record } from './briefingFixture';

const deck = () => buildBriefing(record(), NOW);

describe('the frozen family copy', () => {
  it('has no photographs, no sensitive condition and no presenter notes, and the server accepts it', () => {
    const full = deck();
    expect(full.slides.some((s) => s.notes.length)).toBe(true);
    const c = familyCopy(full);
    const text = JSON.stringify(c);
    expect(text).not.toMatch(/data:image/);
    expect(text).not.toMatch(/HIV|Retroviral|Dolutegravir|viral load/i);
    expect(c.slides.every((s) => s.notes.length === 0)).toBe(true);
    expect(c.slides.some((s) => s.blocks.some((b) => b.kind === 'photos'))).toBe(false);
    expect(c.audience).toBe('family');
    expect(familyCopyProblem(c)).toBeNull();
    // The same deck without the notes stripped is refused.
    expect(familyCopyProblem({ ...c, slides: full.slides.map((s) => ({ ...s, blocks: s.blocks.filter((b) => b.kind !== 'photos') })) })).not.toBeNull();
  });
});

describe('Family tab (signed-in staff)', () => {
  beforeEach(() => { api.get.mockReset(); api.post.mockReset(); });

  it('needs the consent tick; the link and PIN are shown once; share texts never carry the PIN', async () => {
    api.get.mockResolvedValue({ links: [] });
    api.post.mockResolvedValue({ ok: true, id: 3, token: 'fam_' + 'c'.repeat(40), expires_at: '2026-12-27T08:00:00Z', max_views: 2 });
    render(<FamilyLinkPanel patientId="7" briefing={deck()} />);
    await screen.findByTestId('family-link-form');
    fireEvent.change(screen.getByTestId('family-link-label'), { target: { value: "Patient's sister" } });
    fireEvent.change(screen.getByTestId('family-link-pin-input'), { target: { value: '2580' } });
    expect(screen.getByTestId('family-link-create')).toBeDisabled();
    fireEvent.click(screen.getByTestId('family-link-consent'));
    expect(screen.getByTestId('family-link-create')).not.toBeDisabled();
    fireEvent.click(screen.getByTestId('family-link-create'));
    await screen.findByTestId('family-link-made');
    const [url, body] = api.post.mock.calls[0];
    expect(url).toBe('/briefing-links?action=family-create');
    expect(body).toMatchObject({ patientId: '7', label: "Patient's sister", pin: '2580', days: 7, consent: true });
    expect(body.copy.audience).toBe('family');
    expect(JSON.stringify(body.copy)).not.toMatch(/data:image|HIV/);
    expect(body.copy.slides.every((s: any) => s.notes.length === 0)).toBe(true);
    expect(screen.getByTestId('family-link-url')).toHaveTextContent(`/family-briefing/fam_${'c'.repeat(40)}`);
    expect(screen.getByTestId('family-link-pin')).toHaveTextContent('2580');
    for (const id of ['family-link-whatsapp', 'family-link-sms']) {
      const a = screen.getByTestId(id);
      expect(a).toHaveTextContent('(you send it)');
      expect(decodeURIComponent(a.getAttribute('href')!)).toContain(`fam_${'c'.repeat(40)}`);
      expect(decodeURIComponent(a.getAttribute('href')!)).not.toContain('2580');
    }
  });

  it('lists links with openings used, and says when the database update is missing', async () => {
    api.get.mockResolvedValue({ links: [{ id: 1, label: 'Brother', created_by_name: 'Dr Test Registrar', created_at: '2026-12-20T08:00:00Z', expires_at: '2026-12-27T08:00:00Z', max_views: 2, views_used: 2, failed_total: 0, locked_until: null, revoked_at: null, revoked_by_name: null, revoke_reason: null, last_opened_at: null, status: 'used_up' }] });
    const { unmount } = render(<FamilyLinkPanel patientId="7" briefing={deck()} />);
    expect(await screen.findByTestId('family-link-row')).toHaveTextContent(/Opened twice \(finished\) · opened 2 of 2/);
    expect(screen.queryByTestId('family-link-withdraw')).toBeNull();
    unmount();
    api.get.mockRejectedValue(Object.assign(new Error('[HTTP 503] not_set_up'), { status: 503 }));
    render(<FamilyLinkPanel patientId="7" briefing={deck()} />);
    expect(await screen.findByTestId('family-link-not-set-up')).toHaveTextContent(/migration 026/);
  });

  it('the Share dialog has Team and Family tabs', async () => {
    api.get.mockResolvedValue({ links: [] });
    render(<TeamLinkButton patientId="7" briefing={deck()} className={DECK_BUTTON} />);
    fireEvent.click(screen.getByTestId('team-link-open'));
    await screen.findByTestId('team-link-form');
    fireEvent.click(screen.getByTestId('share-tab-family'));
    await screen.findByTestId('family-link-form');
    expect(screen.queryByTestId('team-link-form')).toBeNull();
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/briefing-links?patientId=7&kind=family', { freshRead: true }));
  });
});

describe("the family's page", () => {
  const fetchMock = vi.fn();
  beforeEach(() => { fetchMock.mockReset(); vi.stubGlobal('fetch', fetchMock); });
  const reply = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
  const frozen = () => JSON.parse(JSON.stringify(familyCopy(deck())));

  it('reads the token from the path, or from ?t= on the test page', () => {
    expect(tokenFromLocation({ pathname: '/family-briefing/abc123', search: '' })).toBe('abc123');
    expect(tokenFromLocation({ pathname: '/family-briefing.html', search: '?t=xyz' })).toBe('xyz');
  });

  it('says how many openings are left, explains a wrong PIN, then shows the deck without notes or download', async () => {
    fetchMock
      .mockResolvedValueOnce(reply({ ok: true, needs_pin: true, views_left: 2, expires_at: '2026-12-27T08:00:00Z' }))
      .mockResolvedValueOnce(reply({ ok: false, error: 'wrong_pin', tries_left: 4 }))
      .mockResolvedValueOnce(reply({ ok: true, briefing: frozen(), views_left: 1, shared_at: '2026-12-20T09:00:00Z' }));
    render(<FamilyBriefingApp token="famtok" />);
    expect(await screen.findByTestId('family-views-left')).toHaveTextContent('2 more times');
    fireEvent.change(screen.getByTestId('family-pin'), { target: { value: '1111' } });
    fireEvent.click(screen.getByTestId('family-open'));
    expect(await screen.findByTestId('family-message')).toHaveTextContent(/4 more tries/);
    fireEvent.change(screen.getByTestId('family-pin'), { target: { value: '2580' } });
    fireEvent.click(screen.getByTestId('family-open'));
    await screen.findByTestId('briefing-deck');
    expect(screen.queryByTestId('notes-toggle')).toBeNull();
    expect(screen.queryByTestId('deck-download')).toBeNull();
    expect(screen.queryByTestId('team-link-open')).toBeNull();
    expect(screen.getByTestId('briefing-updated')).toHaveTextContent(/Shared .* read-only/);
    expect(fetchMock.mock.calls.map((c) => String(c[0]))).toEqual([
      '/api/briefing-links?action=family-status', '/api/briefing-links?action=family-open', '/api/briefing-links?action=family-open']);
    // Closing tells them how many openings remain; going back costs nothing.
    fireEvent.click(screen.getByTestId('briefing-close'));
    expect(screen.getByTestId('family-closed')).toHaveTextContent('1 more time.');
    fireEvent.click(screen.getByTestId('family-reopen'));
    await screen.findByTestId('briefing-deck');
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('a used-up or withdrawn link says so before asking for a PIN', async () => {
    fetchMock.mockResolvedValueOnce(reply({ ok: false, error: 'used_up' }));
    render(<FamilyBriefingApp token="famtok" />);
    expect(await screen.findByTestId('family-refused')).toHaveTextContent(/opened twice/);
    expect(screen.queryByTestId('family-pin')).toBeNull();
  });
});
