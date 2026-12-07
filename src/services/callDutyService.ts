import { apiClient } from './apiClient';
import { db } from '../db/database';
import { syncService } from '../db/syncService';
import { userManagementService } from './userManagementService';

// ─── Types ──────────────────────────────────────────────────────────────────

export type HOAssignment = 'ward' | 'emergency' | 'ward_and_emergency' | 'off';

/**
 * Senior registrars hold call in blocks instead of swapping every shift: 4
 * consecutive 48-hour shifts = 8 days, a weekly block that never splits a shift
 * between two senior registrars. Must match SR_SHIFTS_PER_BLOCK in
 * api/call-duty-roster.js, which is what generates the authoritative roster.
 */
export const SR_SHIFTS_PER_BLOCK = 4;

/**
 * A grade the on-call unit does not have — stored as '—' with no id by the
 * unit call roster — is not on that day's call team, so screens leave it out.
 */
export const NOT_IN_UNIT_TEAM = '—';
export function notInUnitTeam(id?: string | null, name?: string | null): boolean {
  return !id && (name || '').trim() === NOT_IN_UNIT_TEAM;
}

export interface CallDutyShift {
  id?: number;
  /** ISO date string for shift start (e.g. "2026-03-01T08:00:00") */
  start_date: string;
  /** ISO date string for shift end (48 h later) */
  end_date: string;
  /** User ID of the consultant on call (round-robin per shift) */
  consultant_id?: string;
  consultant_name?: string;
  consultant_phone?: string;
  /** User ID of the senior registrar on call */
  senior_registrar_id: string;
  senior_registrar_name: string;
  senior_registrar_phone?: string;
  /** User ID of the registrar on call */
  registrar_id: string;
  registrar_name: string;
  registrar_phone?: string;

  // ── House Officer assignments ──
  /** Legacy single HO field (kept for compat) — same as ho_ward_id */
  house_officer_id: string;
  house_officer_name: string;
  /** HO assigned to Ward duty */
  ho_ward_id: string;
  ho_ward_name: string;
  ho_ward_phone: string;
  /** HO assigned to Emergency duty (same as ward when only 2 HOs) */
  ho_emergency_id: string;
  ho_emergency_name: string;
  ho_emergency_phone: string;
  /** HO who is Off this shift */
  ho_off_id: string;
  ho_off_name: string;
  ho_off_phone: string;
  /** Number of house officers in the pool when roster was generated */
  ho_count: number;

  /**
   * Roster key stored in the month_key column.
   * Legacy: "YYYY-MM" for monthly rosters.
   * Custom range: "YYYY-MM-DD_YYYY-MM-DD" for custom duration rosters.
   */
  month_key: string;
  /** Shift number within the roster (1-based) */
  shift_number: number;
  created_by?: string;
  created_at?: string;
  updated_at?: string;

  // ── Server-resolved status (set by the API on every read, never stored) ──
  // The roster stores who was on call when it was generated; the server checks
  // each stored id against the live users table and sets these when the person
  // is no longer active/approved, so the slot renders as needing reassignment
  // instead of showing a deactivated staff member's name and phone.
  consultant_inactive?: boolean;
  senior_registrar_inactive?: boolean;
  registrar_inactive?: boolean;
  house_officer_inactive?: boolean;
  ho_ward_inactive?: boolean;
  ho_emergency_inactive?: boolean;
  ho_off_inactive?: boolean;

  // ── Unit call pattern (daily shifts; absent on legacy 48-hour shifts) ──
  unit_key?: string | null;
  unit_name?: string | null;
  /** 'mon_tue' | 'wed_thu' | 'weekend' */
  call_block?: string | null;
}

/** One unit's members, by user id. Order matters: it is the rotation order. */
export interface CallUnit {
  key: string;
  name: string;
  consultant_ids: string[];
  senior_registrar_ids: string[];
  registrar_ids: string[];
  house_officer_ids: string[];
}

/**
 * The unit call pattern: units alternate Mon–Tue / Wed–Thu / Fri–Sun, with the
 * following week starting on the other unit. `anchor_date` is a Monday on which
 * units[0] takes Mon–Tue. Must match api/_lib/unitCallPattern.js.
 */
export type RotatingGrade = 'senior_registrar' | 'registrar' | 'house_officer';

/**
 * Juniors rotate between the units: every `weeks[grade]` weeks (0 = fixed) the
 * two units exchange that grade's doctors, counted from `start_date`.
 */
export interface UnitRotation {
  enabled: boolean;
  start_date: string;
  weeks: Record<RotatingGrade, number>;
}

export interface UnitCallConfig {
  anchor_date: string;
  rotation?: UnitRotation;
  /** Stored base lists (first block of the rotation cycle). */
  units: CallUnit[];
  /** Who is in each unit TODAY, after rotation — what screens show and edit. */
  current_units?: CallUnit[];
  /** Next date each rotating grade changes units (null = does not rotate). */
  next_rotation?: Record<RotatingGrade, string | null>;
  updated_by?: string | null;
  updated_at?: string | null;
}

export const DEFAULT_ROTATION_WEEKS: Record<RotatingGrade, number> = { senior_registrar: 0, registrar: 6, house_officer: 2 };

export interface UnitApplyResult {
  checked: number;
  reassigned: number;
  byGrade: Record<RotatingGrade, number>;
}

export const CALL_BLOCK_LABELS: Record<string, string> = {
  mon_tue: 'Mon–Tue',
  wed_thu: 'Wed–Thu',
  weekend: 'Weekend',
};

/** Who is in each unit today (falls back to the stored lists on an old server). */
export function currentUnits(config: UnitCallConfig | null): CallUnit[] {
  if (!config) return [];
  return config.current_units && config.current_units.length ? config.current_units : config.units;
}

/**
 * Admitting-unit ids stored on admissions (admissions.assigned_unit), by unit
 * position: the first unit on Call Duty > Units is PS-UNIT-1. Must match
 * UNIT_IDS in api/_lib/teamAssignment.js.
 */
export const ADMITTING_UNIT_IDS = ['PS-UNIT-1', 'PS-UNIT-2'] as const;

/** Unit position (0/1) for 'PS-UNIT-1', 'unit1', a unit key or name; undefined if none. */
export function admittingUnitIndex(value: string | null | undefined, config: UnitCallConfig | null = null): number | undefined {
  const v = String(value ?? '').trim();
  if (!v) return undefined;
  const units = currentUnits(config);
  const i = units.findIndex(u => u.key === v || u.name.toLowerCase() === v.toLowerCase());
  if (i >= 0) return i;
  const m = /unit[\s_-]*([12])\b/i.exec(v);
  return m ? Number(m[1]) - 1 : undefined;
}

/** The configured units as admitting-unit choices: id + today's members. */
export function admittingUnitOptions(config: UnitCallConfig | null): Array<CallUnit & { id: string }> {
  return currentUnits(config).slice(0, 2).map((u, i) => ({ ...u, id: ADMITTING_UNIT_IDS[i] }));
}

/** Units the user belongs to (any grade). */
export function unitsForUser(config: UnitCallConfig | null, userId: string | number | undefined | null): CallUnit[] {
  if (!config || userId == null || userId === '') return [];
  const id = String(userId);
  return currentUnits(config).filter(u =>
    [...u.consultant_ids, ...u.senior_registrar_ids, ...u.registrar_ids, ...u.house_officer_ids].map(String).includes(id));
}

export interface StaffMember {
  id: string;
  full_name: string;
  email: string;
  role: string;
  phone: string;
}

// ─── Handover Notes ─────────────────────────────────────────────────────────

export interface HandoverTask {
  id: string;
  text: string;
  status: 'outstanding' | 'completed';
  completed_by_id?: string;
  completed_by_name?: string;
  completed_at?: string;
}

export interface HandoverNote {
  id?: number;
  shift_id: number;
  roster_key: string;
  /** Which assignment the author had during this shift */
  assignment: HOAssignment;
  author_id: string;
  author_name: string;
  /** Free-text handover summary */
  content: string;
  /** Individual tasks / outstanding items */
  tasks: HandoverTask[];
  created_at: string;
  updated_at: string;
}

/** Duration presets for roster generation */
export type DurationPreset = '2weeks' | '1month' | '6weeks' | '2months' | '3months' | 'custom';

export interface DurationOption {
  key: DurationPreset;
  label: string;
}

export const DURATION_OPTIONS: DurationOption[] = [
  { key: '2weeks',  label: '2 Weeks'  },
  { key: '1month',  label: '1 Month'  },
  { key: '6weeks',  label: '6 Weeks'  },
  { key: '2months', label: '2 Months' },
  { key: '3months', label: '3 Months' },
  { key: 'custom',  label: 'Custom Range' },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Build a month key like "2026-03" from year & month (0-indexed). */
function monthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

/** Format a Date to "YYYY-MM-DD" */
function fmtDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Build a roster key from a date range: "YYYY-MM-DD_YYYY-MM-DD" */
export function rosterKey(startDate: Date, endDate: Date): string {
  return `${fmtDate(startDate)}_${fmtDate(endDate)}`;
}

/** Parse a roster key back to {start, end} Date objects. Returns null for legacy month keys. */
export function parseRosterKey(key: string): { start: Date; end: Date } | null {
  const parts = key.split('_');
  if (parts.length !== 2) return null;
  const start = new Date(parts[0] + 'T00:00:00');
  const end = new Date(parts[1] + 'T00:00:00');
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;
  return { start, end };
}

/** Calculate end date from a start date and duration preset */
export function calcEndDate(startDate: Date, preset: DurationPreset): Date {
  const d = new Date(startDate);
  switch (preset) {
    case '2weeks':
      d.setDate(d.getDate() + 14);
      return d;
    case '1month':
      d.setMonth(d.getMonth() + 1);
      return d;
    case '6weeks':
      d.setDate(d.getDate() + 42);
      return d;
    case '2months':
      d.setMonth(d.getMonth() + 2);
      return d;
    case '3months':
      d.setMonth(d.getMonth() + 3);
      return d;
    case 'custom':
    default:
      return d; // caller must supply explicit end date
  }
}

/** Format a roster key for display (human-readable label). */
export function formatRosterLabel(key: string): string {
  const parsed = parseRosterKey(key);
  if (parsed) {
    const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    return `${parsed.start.toLocaleDateString('en-GB', opts)} — ${parsed.end.toLocaleDateString('en-GB', opts)}`;
  }
  // Legacy month key "YYYY-MM"
  const [yStr, mStr] = key.split('-');
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${MONTHS[parseInt(mStr, 10) - 1] || mStr} ${yStr}`;
}

/**
 * Round-robin picker: given an index and a list, returns the element at
 * index % list.length – effectively cycling through the list evenly.
 */
function pick<T>(list: T[], index: number): T {
  return list[index % list.length];
}

// ─── Service ────────────────────────────────────────────────────────────────

class CallDutyService {
  // ── Fetch staff by role ──────────────────────────────────────────────
  async getStaffByRole(role: string): Promise<StaffMember[]> {
    // 'registrar' and 'junior_registrar' are the same grade — the server pools
    // them together, so matching one spelling only left the pool empty.
    const matchRole = (userRole: string) =>
      (role === 'junior_registrar' || role === 'registrar')
        ? (userRole === 'junior_registrar' || userRole === 'registrar')
        : userRole === role;
    const toStaff = (u: any): StaffMember => ({
      id: String(u.id),
      full_name: u.full_name,
      email: u.email,
      role: u.role,
      phone: u.phone || '',
    });

    try {
      const allUsers = await userManagementService.getAllApprovedUsers();
      // Keep the offline mirror warm. Without it a failed staff fetch left every
      // on-call card with no way to tell an active person from a deactivated one,
      // so it fell back to the roster's stored name — which is exactly how a
      // deactivated house officer kept showing as on call on a phone with a bad
      // connection. The mirror stores everyone (active or not) and is filtered
      // on read, so deactivations known at last sync are still honoured offline.
      try {
        await db.approved_users.bulkPut(allUsers.map(u => ({ ...u, id: String(u.id) })) as any);
      } catch (cacheErr) {
        console.warn('Could not cache staff list for offline use (non-fatal):', cacheErr);
      }
      return allUsers.filter(u => matchRole(u.role) && u.is_active).map(toStaff);
    } catch (err) {
      console.error(`Error fetching ${role} users:`, err);
      try {
        const local = await db.approved_users
          .filter((u: any) => matchRole(u.role) && u.is_active === true && u.is_approved !== false)
          .toArray();
        return local.map(toStaff);
      } catch {
        return [];
      }
    }
  }

  // ── Generate roster for any date range ──────────────────────────────
  /**
   * Auto-generates a duty roster between startDate and endDate (inclusive of start, exclusive of end).
   * Each shift is 48 hours, starting at 08:00.
   * Staff are assigned round-robin so everyone gets roughly equal shifts.
   *
   * House Officer rotation:
   * - 3+ HOs: Ward / Emergency / Off — rotating each shift cycle
   * - 2 HOs:  Ward+Emergency / Off — alternating each shift
   * - 1 HO:   Always on duty (ward + emergency), never off
   */
  async generateRoster(
    startDate: Date,
    endDate: Date,
    createdBy?: string
  ): Promise<CallDutyShift[]> {
    // Fetch staff pools (consultants rotate on call round-robin per 48h shift too)
    const [consultants, seniorRegs, registrars, houseOfficers] = await Promise.all([
      this.getStaffByRole('consultant'),
      this.getStaffByRole('senior_registrar'),
      this.getStaffByRole('junior_registrar'),
      this.getStaffByRole('house_officer'),
    ]);

    if (consultants.length === 0 && seniorRegs.length === 0 && registrars.length === 0 && houseOfficers.length === 0) {
      throw new Error('No staff found. Ensure there are approved users with roles: consultant, senior_registrar, junior_registrar, house_officer.');
    }

    const rKey = rosterKey(startDate, endDate);
    const shifts: CallDutyShift[] = [];
    const hoCount = houseOfficers.length;

    let shiftNumber = 1;
    let consIdx = 0;
    let rIdx = 0;
    let hoRotationIdx = 0;

    // Walk through the date range in 2-day (48-hour) increments
    const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), 8, 0, 0);
    const rangeEnd = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate(), 8, 0, 0);

    while (cursor < rangeEnd) {
      const shiftStart = new Date(cursor);
      const shiftEnd = new Date(shiftStart.getTime() + 48 * 60 * 60 * 1000);

      const consultant = consultants.length > 0 ? pick(consultants, consIdx) : null;
      // Senior registrars hold call in blocks of SR_SHIFTS_PER_BLOCK shifts
      // (a weekly block aligned to 48h shift boundaries) instead of swapping
      // every shift; must match generateShifts() in api/call-duty-roster.js.
      const srIdx = Math.floor((shiftNumber - 1) / SR_SHIFTS_PER_BLOCK);
      const sr = seniorRegs.length > 0 ? pick(seniorRegs, srIdx) : null;
      const r = registrars.length > 0 ? pick(registrars, rIdx) : null;

      // ── House Officer rotation ─────────────────────────────────
      let hoWard: StaffMember | null = null;
      let hoEmergency: StaffMember | null = null;
      let hoOff: StaffMember | null = null;

      if (hoCount >= 3) {
        // 3+ HOs:  idx+0 → Ward,  idx+1 → Emergency,  idx+2 → Off
        // The rotation cycles through all HOs evenly.
        hoWard     = houseOfficers[hoRotationIdx % hoCount];
        hoEmergency = houseOfficers[(hoRotationIdx + 1) % hoCount];
        hoOff      = houseOfficers[(hoRotationIdx + 2) % hoCount];
      } else if (hoCount === 2) {
        // 2 HOs:  even shifts → HO[0] on duty, HO[1] off; odd → swap
        const onDutyIdx = hoRotationIdx % 2;
        const offIdx    = (hoRotationIdx + 1) % 2;
        hoWard     = houseOfficers[onDutyIdx];
        hoEmergency = houseOfficers[onDutyIdx]; // same person covers both
        hoOff      = houseOfficers[offIdx];
      } else if (hoCount === 1) {
        // 1 HO:  always on, never off
        hoWard     = houseOfficers[0];
        hoEmergency = houseOfficers[0];
        hoOff      = null;
      }

      shifts.push({
        start_date: shiftStart.toISOString(),
        end_date: shiftEnd.toISOString(),
        consultant_id: consultant?.id || '',
        consultant_name: consultant?.full_name || 'TBD',
        consultant_phone: consultant?.phone || '',
        senior_registrar_id: sr?.id || '',
        senior_registrar_name: sr?.full_name || 'TBD',
        senior_registrar_phone: sr?.phone || '',
        registrar_id: r?.id || '',
        registrar_name: r?.full_name || 'TBD',
        registrar_phone: r?.phone || '',
        // Legacy compat — primary HO is the ward HO
        house_officer_id: hoWard?.id || '',
        house_officer_name: hoWard?.full_name || 'TBD',
        // New granular HO assignments
        ho_ward_id: hoWard?.id || '',
        ho_ward_name: hoWard?.full_name || 'TBD',
        ho_ward_phone: hoWard?.phone || '',
        ho_emergency_id: hoEmergency?.id || '',
        ho_emergency_name: hoEmergency?.full_name || 'TBD',
        ho_emergency_phone: hoEmergency?.phone || '',
        ho_off_id: hoOff?.id || '',
        ho_off_name: hoOff?.full_name || 'Off',
        ho_off_phone: hoOff?.phone || '',
        ho_count: hoCount,
        month_key: rKey,
        shift_number: shiftNumber,
        created_by: createdBy,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      consIdx++;
      rIdx++;
      hoRotationIdx++;
      shiftNumber++;
      cursor.setDate(cursor.getDate() + 2);
    }

    return shifts;
  }

  // ── Legacy: Generate a monthly roster ───────────────────────────────
  async generateMonthlyRoster(
    year: number,
    month: number,
    createdBy?: string
  ): Promise<CallDutyShift[]> {
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0); // last day of month
    return this.generateRoster(startDate, endDate, createdBy);
  }

  // ── Persist roster (IndexedDB) ──────────────────────────────────────
  async saveRoster(shifts: CallDutyShift[]): Promise<void> {
    if (shifts.length === 0) return;
    const mKey = shifts[0].month_key;

    // Remove existing roster with the same key first
    const existing = await (db as any).call_duty_roster
      .where('month_key')
      .equals(mKey)
      .toArray();

    if (existing.length > 0) {
      await (db as any).call_duty_roster.bulkDelete(existing.map((s: any) => s.id));
    }

    await (db as any).call_duty_roster.bulkAdd(shifts);

    // Queue each shift for cloud sync
    for (const shift of shifts) {
      const savedShift = await (db as any).call_duty_roster
        .where('month_key').equals(mKey)
        .and((s: any) => s.shift_number === shift.shift_number)
        .first();
      if (savedShift?.id) {
        syncService.queueAction('create', 'call_duty_roster', savedShift.id, savedShift);
      }
    }
  }

  /**
   * Scrub locally cached shifts against the offline staff mirror. Cached rosters
   * can be months old and still name someone who has since been deactivated;
   * online the API does this against the live users table, and this is the same
   * guarantee for the offline fallback path. Anyone no longer active is blanked
   * and the slot flagged `<slot>_inactive` so the UI shows "Reassign" instead of
   * a deactivated colleague's name and phone number. If the mirror is empty we
   * know nothing about staff status, so the shifts are returned untouched.
   */
  private async scrubLocalShifts(shifts: CallDutyShift[]): Promise<CallDutyShift[]> {
    if (shifts.length === 0) return shifts;
    let activeIds: Set<string>;
    try {
      const mirror = await db.approved_users.toArray();
      if (mirror.length === 0) return shifts;
      activeIds = new Set(
        mirror.filter((u: any) => u.is_active === true && u.is_approved !== false).map((u: any) => String(u.id))
      );
    } catch {
      return shifts;
    }
    const SLOTS: { id: keyof CallDutyShift; name: keyof CallDutyShift; phone?: keyof CallDutyShift; flag: keyof CallDutyShift }[] = [
      { id: 'consultant_id', name: 'consultant_name', phone: 'consultant_phone', flag: 'consultant_inactive' },
      { id: 'senior_registrar_id', name: 'senior_registrar_name', phone: 'senior_registrar_phone', flag: 'senior_registrar_inactive' },
      { id: 'registrar_id', name: 'registrar_name', phone: 'registrar_phone', flag: 'registrar_inactive' },
      { id: 'house_officer_id', name: 'house_officer_name', flag: 'house_officer_inactive' },
      { id: 'ho_ward_id', name: 'ho_ward_name', phone: 'ho_ward_phone', flag: 'ho_ward_inactive' },
      { id: 'ho_emergency_id', name: 'ho_emergency_name', phone: 'ho_emergency_phone', flag: 'ho_emergency_inactive' },
      { id: 'ho_off_id', name: 'ho_off_name', phone: 'ho_off_phone', flag: 'ho_off_inactive' },
    ];
    const PLACEHOLDERS = new Set(['', 'tbd', 'off', 'none', 'n/a', '-']);
    return shifts.map(shift => {
      const out: any = { ...shift };
      for (const slot of SLOTS) {
        const id = shift[slot.id] === undefined || shift[slot.id] === null ? '' : String(shift[slot.id]).trim();
        const storedName = String(shift[slot.name] ?? '').trim();
        const isOff = slot.id === 'ho_off_id';
        const vacated = id
          ? !activeIds.has(id)
          : !!storedName && !PLACEHOLDERS.has(storedName.toLowerCase());
        if (!vacated) continue;
        out[slot.id] = '';
        out[slot.name] = isOff ? 'Off' : 'TBD';
        if (slot.phone) out[slot.phone] = '';
        out[slot.flag] = true;
      }
      return out as CallDutyShift;
    });
  }

  // ── Fetch saved roster by roster key ────────────────────────────────
  async getRosterByKey(rKey: string): Promise<CallDutyShift[]> {
    try {
      const shifts = await (db as any).call_duty_roster
        .where('month_key')
        .equals(rKey)
        .toArray();
      shifts.sort((a: CallDutyShift, b: CallDutyShift) => a.shift_number - b.shift_number);
      return await this.scrubLocalShifts(shifts);
    } catch {
      return [];
    }
  }

  // ── Legacy: Fetch saved roster by year/month ────────────────────────
  async getRoster(year: number, month: number): Promise<CallDutyShift[]> {
    return this.getRosterByKey(monthKey(year, month));
  }

  // ── Get roster by date range ────────────────────────────────────────
  async getRosterByRange(startDate: Date, endDate: Date): Promise<CallDutyShift[]> {
    return this.getRosterByKey(rosterKey(startDate, endDate));
  }

  // ══════════════════════════════════════════════════════════════════════════
  // Server-authoritative (cross-device) roster access. These are the source of
  // truth so every device sees the same roster / on-call team. Local IndexedDB
  // remains an offline cache/fallback.
  // ══════════════════════════════════════════════════════════════════════════

  /** The on-call shift for a date, from the server (auto-generates if none exists). */
  async serverGetOnCall(dateISO: string): Promise<CallDutyShift | null> {
    try {
      const r: any = await apiClient.get(`/call-duty-roster?action=on-call&date=${encodeURIComponent(dateISO)}`, { freshRead: true });
      return (r?.shift as CallDutyShift) || null;
    } catch {
      // Offline fallback — local cache.
      return this.getShiftForDate(new Date(`${dateISO}T12:00:00`));
    }
  }

  /** All shifts for a period, from the server; caches locally. Falls back to local when offline. */
  async serverGetRange(startDate: Date, endDate: Date): Promise<CallDutyShift[]> {
    try {
      const s = startDate.toISOString(), e = endDate.toISOString();
      const r: any = await apiClient.get(`/call-duty-roster?action=range&start=${encodeURIComponent(s)}&end=${encodeURIComponent(e)}`, { freshRead: true });
      const shifts = (r?.shifts as CallDutyShift[]) || [];
      if (shifts.length) { try { await this.cacheShifts(shifts); } catch { /* best effort */ } }
      return shifts.length ? shifts : await this.getRosterByRange(startDate, endDate);
    } catch {
      return this.getRosterByRange(startDate, endDate);
    }
  }

  /** Generate + persist a roster on the server (authoritative, cross-device). */
  async serverGenerate(startDate: Date, endDate: Date): Promise<CallDutyShift[]> {
    const r: any = await apiClient.post('/call-duty-roster?action=generate', {
      start: startDate.toISOString(), end: endDate.toISOString(),
    });
    const shifts = (r?.shifts as CallDutyShift[]) || [];
    if (shifts.length) { try { await this.cacheShifts(shifts); } catch { /* best effort */ } }
    return shifts;
  }

  /** The unit call-pattern configuration, or null (legacy 48-hour roster). Cached for offline. */
  async serverGetUnitConfig(): Promise<UnitCallConfig | null> {
    const CACHE_KEY = 'call_duty_unit_config';
    try {
      const r: any = await apiClient.get('/call-duty-roster?action=unit-config', { freshRead: true });
      const cfg = (r?.config as UnitCallConfig) || null;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(cfg)); } catch { /* storage unavailable */ }
      return cfg;
    } catch {
      try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch { return null; }
    }
  }

  /**
   * Save the units. `units` are the lists as they stand TODAY. Returns the
   * saved config and how many patients were handed to their unit's doctors.
   */
  async serverSaveUnitConfig(config: Pick<UnitCallConfig, 'anchor_date' | 'units' | 'rotation'>): Promise<{ config: UnitCallConfig | null; applied: UnitApplyResult | null }> {
    const r: any = await apiClient.put('/call-duty-roster?action=unit-config', config);
    return { config: (r?.config as UnitCallConfig) || null, applied: r?.applied || null };
  }

  /** Re-check every patient's junior team against today's units now. */
  async serverApplyUnits(): Promise<UnitApplyResult | null> {
    const r: any = await apiClient.post('/call-duty-roster?action=apply-units', {});
    return r?.applied || null;
  }

  /** Switch back to the legacy 48-hour round-robin. */
  async serverClearUnitConfig(): Promise<void> {
    await apiClient.delete('/call-duty-roster?action=unit-config');
  }

  /** Admin edit of one shift on the server. */
  async serverUpdateShift(id: number, updates: Partial<CallDutyShift>): Promise<CallDutyShift | null> {
    const r: any = await apiClient.put('/call-duty-roster?action=shift', { id, ...updates });
    return (r?.shift as CallDutyShift) || null;
  }

  /** Mirror server shifts into the local Dexie cache (offline fallback). */
  private async cacheShifts(shifts: CallDutyShift[]): Promise<void> {
    const key = shifts[0]?.month_key;
    if (!key) return;
    try {
      const existing = await (db as any).call_duty_roster.where('month_key').equals(key).toArray();
      if (existing.length) await (db as any).call_duty_roster.bulkDelete(existing.map((s: any) => s.id));
      await (db as any).call_duty_roster.bulkPut(shifts.map(s => ({ ...s })));
    } catch { /* ignore cache errors */ }
  }

  // ── Find the shift covering a given date (across ALL saved rosters) ──
  /**
   * Returns the call-duty shift whose [start_date, end_date) window covers the
   * given date, searching every saved roster. Used by the on-call team display
   * (date selector) and the dashboard "who's on call" panel. Null if none covers it.
   */
  async getShiftForDate(date: Date): Promise<CallDutyShift | null> {
    try {
      const all: CallDutyShift[] = await (db as any).call_duty_roster.toArray();
      const t = date.getTime();
      const covering = all.filter(s => {
        const start = new Date(s.start_date).getTime();
        const end = new Date(s.end_date).getTime();
        return t >= start && t < end;
      });
      if (covering.length === 0) return null;
      // Prefer the most recently updated when overlapping rosters exist.
      covering.sort((a, b) => new Date(b.updated_at || b.created_at || 0).getTime() - new Date(a.updated_at || a.created_at || 0).getTime());
      const [scrubbed] = await this.scrubLocalShifts([covering[0]]);
      return scrubbed || null;
    } catch {
      return null;
    }
  }

  // ── Delete roster by key ────────────────────────────────────────────
  async deleteRosterByKey(rKey: string): Promise<void> {
    const existing = await (db as any).call_duty_roster
      .where('month_key')
      .equals(rKey)
      .toArray();
    if (existing.length > 0) {
      await (db as any).call_duty_roster.bulkDelete(existing.map((s: any) => s.id));
    }
  }

  // ── Legacy: Delete roster ───────────────────────────────────────────
  async deleteRoster(year: number, month: number): Promise<void> {
    return this.deleteRosterByKey(monthKey(year, month));
  }

  // ── List all saved roster keys ──────────────────────────────────────
  async listRosterKeys(): Promise<string[]> {
    try {
      const allShifts = await (db as any).call_duty_roster.toArray();
      const keys = new Set<string>(allShifts.map((s: any) => s.month_key));
      return Array.from(keys).sort();
    } catch {
      return [];
    }
  }

  // ── Update a single shift ──────────────────────────────────────────
  async updateShift(shiftId: number, updates: Partial<CallDutyShift>): Promise<void> {
    await (db as any).call_duty_roster.update(shiftId, {
      ...updates,
      updated_at: new Date().toISOString(),
    });
  }

  // ── Staff summary (shift counts) — now includes HO assignment breakdown ──
  getStaffSummary(shifts: CallDutyShift[]): Record<string, { name: string; role: string; count: number; ward?: number; emergency?: number; off?: number }> {
    const summary: Record<string, { name: string; role: string; count: number; ward?: number; emergency?: number; off?: number }> = {};
    for (const s of shifts) {
      if (s.consultant_id) {
        if (!summary[s.consultant_id]) summary[s.consultant_id] = { name: s.consultant_name || 'TBD', role: 'Consultant', count: 0 };
        summary[s.consultant_id].count++;
      }
      if (s.senior_registrar_id) {
        if (!summary[s.senior_registrar_id]) summary[s.senior_registrar_id] = { name: s.senior_registrar_name, role: 'Senior Registrar', count: 0 };
        summary[s.senior_registrar_id].count++;
      }
      if (s.registrar_id) {
        if (!summary[s.registrar_id]) summary[s.registrar_id] = { name: s.registrar_name, role: 'Registrar', count: 0 };
        summary[s.registrar_id].count++;
      }
      // HO Ward
      if (s.ho_ward_id) {
        if (!summary[s.ho_ward_id]) summary[s.ho_ward_id] = { name: s.ho_ward_name, role: 'House Officer', count: 0, ward: 0, emergency: 0, off: 0 };
        summary[s.ho_ward_id].count++;
        summary[s.ho_ward_id].ward = (summary[s.ho_ward_id].ward || 0) + 1;
      }
      // HO Emergency (skip if same as ward — already counted)
      if (s.ho_emergency_id && s.ho_emergency_id !== s.ho_ward_id) {
        if (!summary[s.ho_emergency_id]) summary[s.ho_emergency_id] = { name: s.ho_emergency_name, role: 'House Officer', count: 0, ward: 0, emergency: 0, off: 0 };
        summary[s.ho_emergency_id].count++;
        summary[s.ho_emergency_id].emergency = (summary[s.ho_emergency_id].emergency || 0) + 1;
      } else if (s.ho_emergency_id && s.ho_emergency_id === s.ho_ward_id) {
        // Same person covers both — count as emergency too (already counted in count)
        if (summary[s.ho_emergency_id]) summary[s.ho_emergency_id].emergency = (summary[s.ho_emergency_id].emergency || 0) + 1;
      }
      // HO Off
      if (s.ho_off_id) {
        if (!summary[s.ho_off_id]) summary[s.ho_off_id] = { name: s.ho_off_name, role: 'House Officer', count: 0, ward: 0, emergency: 0, off: 0 };
        summary[s.ho_off_id].off = (summary[s.ho_off_id].off || 0) + 1;
      }
      // Fallback for legacy shifts without new HO fields
      if (!s.ho_ward_id && s.house_officer_id) {
        if (!summary[s.house_officer_id]) summary[s.house_officer_id] = { name: s.house_officer_name, role: 'House Officer', count: 0 };
        summary[s.house_officer_id].count++;
      }
    }
    return summary;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ── Handover Notes ────────────────────────────────────────────────────────
  // ═══════════════════════════════════════════════════════════════════════════

  /** Create or update a handover note for a shift */
  async saveHandoverNote(note: HandoverNote): Promise<number> {
    const now = new Date().toISOString();
    if (note.id) {
      await (db as any).call_duty_handover_notes.update(note.id, { ...note, updated_at: now });
      return note.id;
    }
    const id = await (db as any).call_duty_handover_notes.add({ ...note, created_at: now, updated_at: now });
    syncService.queueAction('create', 'call_duty_handover_notes' as any, id, { ...note, id });
    return id;
  }

  /** Get all handover notes for a specific shift */
  async getHandoverNotesByShift(shiftId: number): Promise<HandoverNote[]> {
    try {
      return await (db as any).call_duty_handover_notes
        .where('shift_id')
        .equals(shiftId)
        .toArray();
    } catch { return []; }
  }

  /** Get all handover notes for a roster */
  async getHandoverNotesByRoster(rKey: string): Promise<HandoverNote[]> {
    try {
      return await (db as any).call_duty_handover_notes
        .where('roster_key')
        .equals(rKey)
        .toArray();
    } catch { return []; }
  }

  /** Get outstanding tasks from all handover notes for a roster (tasks not yet completed) */
  getOutstandingTasks(notes: HandoverNote[]): Array<HandoverTask & { note_id: number; shift_id: number; author_name: string; assignment: HOAssignment }> {
    const outstanding: Array<HandoverTask & { note_id: number; shift_id: number; author_name: string; assignment: HOAssignment }> = [];
    for (const note of notes) {
      for (const task of (note.tasks || [])) {
        if (task.status === 'outstanding') {
          outstanding.push({
            ...task,
            note_id: note.id!,
            shift_id: note.shift_id,
            author_name: note.author_name,
            assignment: note.assignment,
          });
        }
      }
    }
    return outstanding;
  }

  /** Mark a handover task as completed */
  async completeTask(noteId: number, taskId: string, completedById: string, completedByName: string): Promise<void> {
    const note: HandoverNote = await (db as any).call_duty_handover_notes.get(noteId);
    if (!note) return;
    const now = new Date().toISOString();
    const updatedTasks = note.tasks.map(t =>
      t.id === taskId
        ? { ...t, status: 'completed' as const, completed_by_id: completedById, completed_by_name: completedByName, completed_at: now }
        : t
    );
    await (db as any).call_duty_handover_notes.update(noteId, { tasks: updatedTasks, updated_at: now });
  }

  /** Reopen a completed task */
  async reopenTask(noteId: number, taskId: string): Promise<void> {
    const note: HandoverNote = await (db as any).call_duty_handover_notes.get(noteId);
    if (!note) return;
    const updatedTasks = note.tasks.map(t =>
      t.id === taskId
        ? { ...t, status: 'outstanding' as const, completed_by_id: undefined, completed_by_name: undefined, completed_at: undefined }
        : t
    );
    await (db as any).call_duty_handover_notes.update(noteId, { tasks: updatedTasks, updated_at: new Date().toISOString() });
  }

  /** Find the current active shift for a given user (shift that contains now) */
  async getCurrentShiftForUser(userId: string): Promise<CallDutyShift | null> {
    try {
      const now = new Date().toISOString();
      const allShifts = await (db as any).call_duty_roster.toArray();
      return allShifts.find((s: CallDutyShift) =>
        s.start_date <= now && s.end_date > now &&
        (s.ho_ward_id === userId || s.ho_emergency_id === userId || s.house_officer_id === userId)
      ) || null;
    } catch { return null; }
  }
}
export const callDutyService = new CallDutyService();
