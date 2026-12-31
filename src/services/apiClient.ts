import { db } from '../db/database';
import { getCachedLocation, toStorageFormat } from './geolocationService';

// Endpoints that should NOT receive automatic geolocation stamping
const GEO_EXEMPT_ENDPOINTS = new Set([
  '/auth', '/login', '/register', '/health', '/diagnostics',
  '/students/register', '/students/login', '/change-password',
]);

// API Base URL - handles all environments
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.PROD
    ? '/api'  // Production fallback: use relative path (proxied by Nginx)
    : 'http://localhost:3005/api');  // Development: direct to backend

// Entity type mapping for IndexedDB caching (endpoint segment → db table name)
const ENDPOINT_TO_TABLE: Record<string, string> = {
  patients: 'patients',
  'treatment-plans': 'treatment_plans',
  'plan-steps': 'plan_steps',
  admissions: 'admissions',
  'discharge-summaries': 'discharges',
  discharges: 'discharges',
  prescriptions: 'prescriptions',
  'wound-care': 'wound_care',
  'lab-orders': 'lab_investigations',
  'lab-results': 'lab_results',
  'lab-investigations': 'lab_investigations',
  surgeries: 'surgery_bookings',
  'ward-rounds': 'ward_rounds',
  'ward-rounds-clinical': 'ward_rounds_clinical',
  users: 'users',
  activities: 'user_activities',
  'activity-logs': 'activity_logs',
  performance: 'performance_metrics',
  duties: 'duty_assignments',
  rotations: 'rotation_records',
  'cbt-tests': 'cbt_tests',
  'cbt-attempts': 'cbt_attempts',
  'cbt-progress': 'cbt_progress',
  chat: 'chat_messages',
  'chat-rooms': 'chat_rooms',
  'shopping-lists': 'shopping_lists',
  'progress-notes': 'progress_notes',
  'notice-board': 'notice_board',
  'clinic-appointments': 'clinic_sessions',
  'clinic-sessions': 'clinic_sessions',
  'surgery-bookings': 'surgery_bookings',
  'blood-transfusions': 'blood_transfusions',
  'preoperative-assessments': 'preoperative_assessments',
  'risk-assessments': 'dvt_assessments',
  'dvt-assessments': 'dvt_assessments',
  'pressure-sore-assessments': 'pressure_sore_assessments',
  'nutritional-assessments': 'nutritional_assessments',
  'diabetic-foot': 'diabetic_foot_assessments',
  'burn-patients': 'burn_patients',
  'who-safety-checklists': 'who_safety_checklists',
  procedures: 'procedures',
  'patient-assignments': 'patient_assignments',
  'audit-logs': 'audit_logs',
  'call-duty-roster': 'call_duty_roster',
  'clinic-duty-logs': 'clinic_duty_logs',
  'sjs-assessments': 'sjs_assessments',
  'investigation-uploads': 'investigation_uploads',
  'mdt-meetings': 'mdt_meetings',
  'mdt-contact-logs': 'mdt_contact_logs',
  'mdt-patient-teams': 'mdt_patient_teams',
  'vital-signs': 'vital_signs',
  'tumor-board': 'tumor_board_cases',
  'clinician-assistant': 'clinician_analyses',
};

/**
 * Never stored on the device and always read live: chat (messages and
 * base64 attachments are patient data, and a cached poll is always one
 * interval behind) and conferencing (config holds TURN credentials).
 */
const NO_CACHE_PREFIXES = ['/chat', '/conference-config', '/conference-attendance'];
const isNoCache = (endpoint: string) => NO_CACHE_PREFIXES.some(p => endpoint.startsWith(p));

/** How old a cached copy may be and still be shown instantly while it refreshes. */
const SWR_MAX_AGE_MS = 60_000;

// Sync state for cross-device sync
interface SyncState {
  lastSyncTimestamp: string | null;
  pendingChanges: number;
  isSyncing: boolean;
}

// API Client with enhanced cross-device sync support
/** Mutations that are actions on the server, never queued for offline replay. */
const NON_QUEUEABLE_PREFIXES = [
  '/medical-team/backfill', '/medical-team/rebalance', '/medical-team/assign',
  '/call-duty-roster', '/clinical-governance', '/ai/', '/ocr/',
  // A burn-chart review mark is a consultant's decision now; a queued replay would fake success.
  '/burn-chart-review',
  // Versioned clerking saves: a stale replay would hit a 409; the draft lives on the device instead.
  '/clinical-encounters',
  // Starting a rotation must happen now, with the dates the trainee sees.
  '/posting-onboarding',
  // A reset replayed later would issue a temporary password nobody sees.
  '/users/reset-password',
  // Subscribing / unsubscribing a device is about this moment only.
  '/push-subscriptions',
  // Live, or decisions: a chat message, a conference heartbeat, a consultant's
  // clearance or a tumour-board plan replayed hours later is wrong, and the
  // offline stand-in response (no id) crashed the screens that used it.
  '/chat', '/conference-attendance', '/pre-surgical-brief', '/tumor-board',
  // Answering or closing a consultant's comment is a decision made now (a new comment still queues).
  '/consultant-comments?action=',
  // Writing a paper section or planning the academic rota happens now, or not at all.
  '/research', '/academic-meetings',
  // A conference section written by Claude is wanted now; replayed later it has no caller.
  '/clinical-conference',
  // Team briefing links: a link made later has nobody to see its one-time PIN; a stale copy is wrong.
  '/briefing-links',
];

class ApiClient {
  private baseURL: string;
  private token: string | null;
  private syncState: SyncState;
  private syncListeners: Set<(state: SyncState) => void>;
  private retryQueue: Map<string, { request: () => Promise<any>, retries: number }>;
  // Short-lived memo so the several getUsers() callers on one page load share a
  // single fresh /users fetch instead of each hitting the network.
  private _usersMemo: { at: number; promise: Promise<any[]> } | null = null;

  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('auth_token');
    this.syncState = {
      lastSyncTimestamp: localStorage.getItem('last_sync_timestamp'),
      pendingChanges: 0,
      isSyncing: false
    };
    this.syncListeners = new Set();
    this.retryQueue = new Map();

    // Listen for storage changes from other tabs/devices
    window.addEventListener('storage', this.handleStorageChange.bind(this));

    // Listen for online/offline events
    window.addEventListener('online', this.handleOnline.bind(this));
    window.addEventListener('offline', this.handleOffline.bind(this));
  }

  private handleStorageChange(event: StorageEvent) {
    if (event.key === 'auth_token') {
      this.token = event.newValue;
    }
    if (event.key === 'last_sync_timestamp') {
      this.syncState.lastSyncTimestamp = event.newValue;
      this.notifySyncListeners();
    }
  }

  private handleOnline() {
    console.log('🌐 Back online - processing retry queue');
    this.processRetryQueue();
  }

  private handleOffline() {
    console.log('📴 Gone offline - requests will be queued');
  }

  private async processRetryQueue() {
    for (const [id, item] of this.retryQueue) {
      try {
        await item.request();
        this.retryQueue.delete(id);
      } catch (error) {
        if (item.retries < 3) {
          item.retries++;
        } else {
          this.retryQueue.delete(id);
          console.error(`Failed to process queued request after 3 retries:`, id);
        }
      }
    }
  }

  private notifySyncListeners() {
    this.syncListeners.forEach(listener => listener(this.syncState));
  }

  onSyncStateChange(listener: (state: SyncState) => void) {
    this.syncListeners.add(listener);
    return () => this.syncListeners.delete(listener);
  }

  getSyncState(): SyncState {
    return { ...this.syncState };
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  getToken(): string | null {
    // Always check localStorage as backup in case this.token wasn't set
    if (!this.token) {
      this.token = localStorage.getItem('auth_token');
    }
    // Last resort: recover from the persisted auth store. `auth_token` and the
    // zustand `psa-auth` token are two copies of the same session and can
    // diverge — a 401 handler clears only `auth_token`, and the offline-login
    // path only ever writes the store. When they diverge the UI stays logged in
    // (the route gate reads the store) while every protected request throws
    // "No token provided" locally without reaching the server. Read the store
    // directly rather than importing it: authStore imports this module.
    if (!this.token) {
      try {
        const persisted = localStorage.getItem('psa-auth');
        const storeToken = persisted ? JSON.parse(persisted)?.state?.token : null;
        if (storeToken) {
          this.setToken(storeToken); // heal the divergence
        }
      } catch {
        // Corrupt/absent persisted state — fall through to null.
      }
    }
    return this.token;
  }

  async request<T = any>(endpoint: string, options: RequestInit & { freshRead?: boolean } = {}): Promise<T> {
    // Ensure token is loaded from localStorage
    const token = this.getToken();
    const method = (options.method || 'GET').toUpperCase();
    const isGet = method === 'GET';
    // When true, skip the stale-while-revalidate "return cached immediately" branch
    // and wait for the network so the caller gets FRESH data (still cached for
    // offline, and still falls back to cache on network failure). Used for small,
    // correctness-critical reads like the staff list and team assignments, where a
    // stale copy (e.g. a just-deactivated user) must not be shown.
    const freshRead = options.freshRead === true;

    // Check if this is a protected endpoint that requires authentication
    const isProtectedEndpoint = !endpoint.includes('/auth') && !endpoint.includes('/health') && !endpoint.includes('/diagnostics') && !endpoint.includes('/students/register') && !endpoint.includes('/students/login');

    // If it's a protected endpoint and we don't have a token, throw immediately
    if (isProtectedEndpoint && !token) {
      throw new Error('No token provided');
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(options.headers || {})
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    // ─── Per-request fetch timeout (poor-network safety) ─────────────────
    // Without this, hospital Wi-Fi half-open TCP states cause fetch() to hang
    // for 30-90s before the browser gives up — users see a frozen UI.
    // Login/auth gets a tighter 8s budget so the offline fallback kicks in fast.
    const isAuthEndpoint = endpoint.startsWith('/auth') || endpoint.startsWith('/health') || endpoint.startsWith('/students/login');
    // Server-side actions, not clinical edits: run now or fail now. Queued and
    // replayed later they do harm — the admin team backfill timed out, was
    // queued, replayed five times against the server and dead-lettered; an AI
    // or OCR call replayed hours later has no one waiting for its answer.
    // `noQueue`: the caller keeps its own outbox (services/captureQueue.ts) and
    // needs the real reply — a queued placeholder has no server id to chain on.
    const isNonQueueable = (options as any).noQueue === true || NON_QUEUEABLE_PREFIXES.some(p => endpoint.startsWith(p));
    // Sign-in itself gets longer: after a quiet spell the serverless function
    // and the database both wake from cold, and 8 s refused people whose login
    // would have succeeded a few seconds later.
    const isSignIn = !isGet && (endpoint === '/auth' || endpoint.startsWith('/auth/login') || endpoint.startsWith('/students/login'));
    const requestTimeoutMs = (options as any).timeout
      ?? (isSignIn ? 25000 : isAuthEndpoint ? 8000 : (isGet ? 12000 : 20000));
    const abortController = new AbortController();
    const externalSignal = (options as any).signal as AbortSignal | undefined;
    if (externalSignal) {
      if (externalSignal.aborted) abortController.abort();
      else externalSignal.addEventListener('abort', () => abortController.abort(), { once: true });
    }
    const timeoutHandle = setTimeout(() => abortController.abort(), requestTimeoutMs);

    const fetchOptions: RequestInit = {
      ...options,
      headers,
      signal: abortController.signal,
    };

    // Parse entity info from endpoint for caching
    const entityInfo = this.parseEndpoint(endpoint);

    // ─── Offline-first: if clearly offline, skip network for GETs ───
    if (!navigator.onLine && isGet) {
      const cached = await this.getCachedResponse<T>(endpoint, entityInfo);
      if (cached !== null) {
        console.log(`📦 Offline: serving cached data for ${endpoint}`);
        clearTimeout(timeoutHandle);
        return cached;
      }
      // No cache — let SERVICE WORKER handle (it may have Cache API data)
      // Fall through to fetch which the SW will intercept
    }

    // ─── Stale-while-revalidate for GETs on poor networks ───
    // If we have cached data, return it immediately and refresh in background.
    // This prevents the app from hanging 3-4s per request on slow connections.
    // Auth endpoints are EXCLUDED: /auth/me is the startup token check, and
    // serving it from cache made that check a no-op from the second load
    // onward — a revoked or deactivated account kept a "valid" client session
    // for the full 30-day token life because no GET could ever see a 401.
    if (navigator.onLine && isGet && !freshRead && !isAuthEndpoint && !isNoCache(endpoint)
        && (await this.cachedAgeMs(endpoint)) < SWR_MAX_AGE_MS) {
      // Only a copy under a minute old is shown instantly. An older one made
      // every screen show the previous visit's data (and, after a save, the
      // pre-save data) until the next reload; it now waits for the network
      // and is used only if the network fails.
      const cached = await this.getCachedResponse<T>(endpoint, entityInfo);
      if (cached !== null) {
        // Return cached data immediately, refresh in background.
        // clearTimeout first: this request's abort timer is still armed, and
        // _backgroundRefresh must not inherit it (see below).
        clearTimeout(timeoutHandle);
        this._backgroundRefresh<T>(endpoint, fetchOptions, entityInfo);
        return cached;
      }
      // No cache — must wait for network (first load)
    }

    // ─── Offline: queue mutations immediately ───
    // Auth is never queued — see the queueing guard in the catch block.
    if (!navigator.onLine && !isGet && !isAuthEndpoint && !isNonQueueable) {
      return this.queueOfflineMutation<T>(endpoint, method, options, token, entityInfo);
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, fetchOptions);
      clearTimeout(timeoutHandle);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Request failed' }));

        // Handle token expiration
        if (response.status === 401 || response.status === 403) {
          const errorMsg = typeof errorData.error === 'string' ? errorData.error : '';
          if (errorMsg.includes('expired') || errorMsg.includes('invalid')) {
            this.setToken(null);
            window.dispatchEvent(new CustomEvent('auth:expired'));
          }
        }

        // Handle 503 from service worker (offline/queued)
        if (response.status === 503) {
          // Check if SW sent rich offline metadata
          const isOfflineResponse = response.headers.get('X-Offline') === 'true';
          if (isGet) {
            const cached = await this.getCachedResponse<T>(endpoint, entityInfo);
            if (cached !== null) {
              console.log(`📦 ${isOfflineResponse ? 'Offline' : 'SW 503'}: serving IndexedDB data for ${endpoint}`);
              return cached;
            }
            // If SW returned the _offline enriched response, return empty array
            // so the app can continue (no unhandled rejection)
            if (isOfflineResponse) {
              console.log(`📴 Offline, no cached data for ${endpoint}`);
              return [] as unknown as T;
            }
          } else if (isOfflineResponse && !isNonQueueable) {
            // MUTATION already captured by the service worker's background-sync
            // queue. The SW resolves with a synthetic 503 rather than throwing,
            // so this fell past the `isGet` branch and surfaced as a hard save
            // failure — the clinician saw "save failed", re-entered the entry,
            // and BOTH copies landed on the server once connectivity returned.
            //
            // Report it as queued-pending instead. The SW owns the replay, so
            // deliberately do NOT also add it to db.sync_queue — that would
            // reintroduce the duplicate from the other direction.
            console.log(`📥 SW queued ${method} ${endpoint} for background sync`);
            return {
              success: true,
              _offline: true,
              _queued: true,
              _queuedBy: 'service-worker',
              message: 'Saved on this device — will sync when you reconnect.',
            } as unknown as T;
          }
        }

        let errorMessage = `HTTP ${response.status}`;
        if (response.status === 503 && !isGet && isNonQueueable && response.headers.get('X-Offline') === 'true') {
          // Not queued (an action that runs now or not at all): say so, rather
          // than the placeholder "saved on this device" with no server reply in it.
          errorMessage = 'The connection to the server dropped before it answered. Nothing was saved — try again.';
        } else if (typeof errorData.error === 'string') {
          errorMessage = errorData.error;
        } else if (typeof errorData.message === 'string') {
          errorMessage = errorData.message;
        }

        if (errorData.userRole) {
          errorMessage += ` (Your role: ${errorData.userRole})`;
        }
        if (errorData.debug) {
          console.error('API Error Debug:', errorData.debug);
        }

        // Prefix the HTTP status code so callers (e.g. cacheWarmer) can
        // distinguish expected 404/405/501 (endpoint not available) from
        // real server errors.
        const err = new Error(`[HTTP ${response.status}] ${errorMessage}`);
        (err as any).status = response.status;
        // The body too — e.g. which patient already holds a number (409).
        (err as any).data = errorData;
        throw err;
      }

      // Update sync timestamp for successful mutations, and drop cached reads
      // of the same module so the next read shows what was just saved.
      if (!isGet) {
        this.updateSyncTimestamp();
        this.invalidateModule(endpoint).catch(() => {});
      }

      const data = await response.json();

      // Service-worker offline fallback: SW returns 200 + X-Offline header
      // when network failed. Serve cached data if available; otherwise return
      // the empty offline payload so callers don't crash.
      const isOfflineSWResponse =
        response.headers.get('X-Offline') === 'true' ||
        (data && typeof data === 'object' && (data as any)._offline === true);

      if (isOfflineSWResponse && isGet) {
        const cached = await this.getCachedResponse<T>(endpoint, entityInfo);
        if (cached !== null) {
          console.log(`📦 SW offline: serving IndexedDB data for ${endpoint}`);
          return cached;
        }
        // No cache — return what SW gave us so the app can keep going
        return data as T;
      }

      // Cache successful GET responses in IndexedDB (skip offline fallbacks)
      if (isGet && data && !isOfflineSWResponse && !isNoCache(endpoint)) {
        this.cacheResponse(endpoint, entityInfo, data).catch(err =>
          console.warn('Cache write failed:', err)
        );
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutHandle);

      // Classify the failure: AbortError = our timeout fired, TypeError = fetch
      // failed (DNS/CORS/connection refused/network down). Both mean the network
      // is unusable RIGHT NOW even if navigator.onLine is still true.
      const isAbort = (error as any)?.name === 'AbortError';
      const isNetworkFail = error instanceof TypeError;
      const isPoorNetworkFailure = isAbort || isNetworkFail;

      // Network error — try to serve from cache for GETs
      if (isGet) {
        const cached = await this.getCachedResponse<T>(endpoint, entityInfo);
        if (cached !== null) {
          console.log(`📦 ${isAbort ? 'Timeout' : 'Network error'}: serving cached data for ${endpoint}`);
          return cached;
        }
      }

      // Mutation failed because of poor network → queue for sync instead of erroring
      // (User on hospital Wi-Fi clicks Save → request hangs → before this fix the
      //  call would just throw and the entry would be lost.)
      // NEVER queue auth endpoints. A login POST that times out on hospital
      // Wi-Fi was being written to db.sync_queue with the PLAINTEXT PASSWORD in
      // the body, persisted indefinitely in IndexedDB on a shared ward device,
      // and later replayed as a stray unauthenticated POST. Let the timeout
      // propagate instead — authStore.login() already falls back to the offline
      // credential path on a thrown error.
      if (!isGet && isPoorNetworkFailure && !isAuthEndpoint && !isNonQueueable) {
        console.log(`📥 ${isAbort ? 'Timeout' : 'Network error'}: queueing ${method} ${endpoint} for background sync`);
        return this.queueOfflineMutation<T>(endpoint, method, options, token, entityInfo);
      }

      // Translate AbortError into a clearer message for callers (login flow uses this)
      if (isAbort) {
        const timeoutErr = new Error(`Request timed out after ${requestTimeoutMs}ms`);
        (timeoutErr as any).code = 'TIMEOUT';
        throw timeoutErr;
      }
      throw error;
    }
  }

  /**
   * Save, and if the SERVER fails (5xx) queue the write for background replay
   * exactly as an offline write is queued — so it reaches the server, and every
   * other device, once the server recovers. A 4xx is the request's own fault
   * (validation, permission) and is thrown, never queued to fail again.
   *
   * Use this instead of catching a failed save and keeping it in localStorage:
   * a copy kept there is visible only on the device that made it.
   */
  async saveOrQueue<T = any>(endpoint: string, body: any, method: 'POST' | 'PUT' | 'PATCH' = 'POST'): Promise<T & { _queued?: boolean }> {
    try {
      return await this.request<T>(endpoint, { method, body: JSON.stringify(body) }) as T & { _queued?: boolean };
    } catch (err: any) {
      const status = Number(err?.status) || 0;
      if (status >= 400 && status < 500) throw err;
      const entityInfo = this.parseEndpoint(endpoint);
      return this.queueOfflineMutation<T & { _queued?: boolean }>(endpoint, method, { method, body: JSON.stringify(body) }, this.getToken(), entityInfo);
    }
  }

  // Queue a mutation for offline sync and return optimistic data
  private async queueOfflineMutation<T>(
    endpoint: string,
    method: string,
    options: RequestInit,
    token: string | null,
    entityInfo: { entityType: string; entityId?: string | number; tableName?: string }
  ): Promise<T> {
    let bodyData: any;
    try {
      bodyData = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
    } catch {
      bodyData = options.body;
    }

    try {
      await db.sync_queue.add({
        action: method === 'DELETE' ? 'delete' : method === 'PUT' || method === 'PATCH' ? 'update' : 'create',
        table: entityInfo.tableName || entityInfo.entityType,
        local_id: entityInfo.entityId ? (typeof entityInfo.entityId === 'string' ? parseInt(entityInfo.entityId, 10) || 0 : entityInfo.entityId) : 0,
        data: {
          url: `${this.baseURL}${endpoint}`,
          method,
          body: bodyData,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          priority: 'normal',
        },
        created_at: new Date(),
        retries: 0,
      });
      console.log(`📥 Queued offline ${method} to ${endpoint}`);
    } catch (queueError) {
      console.error('CRITICAL: Failed to queue offline request — data may be lost:', queueError);
      // Notify the user that their action wasn't saved
      if (typeof window !== 'undefined' && 'dispatchEvent' in window) {
        window.dispatchEvent(new CustomEvent('sync-queue-error', {
          detail: { error: queueError, endpoint, method }
        }));
      }
      throw new Error(`Failed to save offline change for ${method} ${endpoint}. Please try again.`);
    }
    this.syncState.pendingChanges++;
    this.notifySyncListeners();

    // Return optimistic data for mutations
    if (bodyData && typeof bodyData === 'object') {
      return { ...bodyData, _offline: true, _queued: true } as T;
    }
    // Return a minimal success indicator
    return { success: true, _offline: true, _queued: true } as T;
  }

  // Background refresh: fetch from network and update IndexedDB cache silently.
  // Used by stale-while-revalidate pattern — caller already returned cached data.
  private _backgroundRefreshInFlight = new Set<string>();

  private _backgroundRefresh<T>(endpoint: string, fetchOptions: RequestInit, entityInfo: { entityType: string; entityId?: string | number; tableName?: string }): void {
    // Deduplicate: don't fire multiple background fetches for the same endpoint
    if (this._backgroundRefreshInFlight.has(endpoint)) return;
    this._backgroundRefreshInFlight.add(endpoint);

    // Own abort budget. This previously reused the caller's fetchOptions.signal,
    // whose 12s timer was already armed and running — so on the slow networks
    // this mechanism exists for, revalidation was aborted mid-flight and the
    // abort swallowed below. The cache then never refreshed and users were
    // served stale clinical data indefinitely. Nobody is waiting on this
    // request, so give it a generous budget.
    const refreshController = new AbortController();
    const refreshTimeout = setTimeout(() => refreshController.abort(), 45000);

    fetch(`${this.baseURL}${endpoint}`, { ...fetchOptions, signal: refreshController.signal })
      .then(async (response) => {
        // A 401/403 here is the only signal that a cached-GET session died.
        // Silently discarding it is what let revoked sessions live on.
        if (response.status === 401 || response.status === 403) {
          const errorData = await response.json().catch(() => ({} as any));
          const errorMsg = typeof errorData?.error === 'string' ? errorData.error : '';
          if (errorMsg.includes('expired') || errorMsg.includes('invalid')) {
            this.setToken(null);
            window.dispatchEvent(new CustomEvent('auth:expired'));
          }
          return;
        }
        if (response.ok) {
          const data = await response.json();
          if (data) {
            await this.cacheResponse(endpoint, entityInfo, data).catch(() => {});
          }
        }
      })
      .catch(() => {
        // Network failed — silently ignore, cached data already served
      })
      .finally(() => {
        clearTimeout(refreshTimeout);
        this._backgroundRefreshInFlight.delete(endpoint);
      });
  }

  // Parse endpoint to extract entity type and ID
  private parseEndpoint(endpoint: string): { entityType: string; entityId?: string | number; tableName?: string } {
    // Remove query params and leading slash
    const path = endpoint.split('?')[0].replace(/^\//, '');
    const segments = path.split('/').filter(Boolean);

    // Try to match first segment to a known entity table
    const entityType = segments[0] || '';
    const tableName = ENDPOINT_TO_TABLE[entityType];
    const entityId = segments.length > 1 ? segments[1] : undefined;

    return { entityType, entityId, tableName };
  }

  // Tables managed by DataSyncService — cacheResponse must NOT clear() these
  // because DataSyncService does its own merge-and-put logic concurrently.
  // Doing clear() + bulkPut() here while sync is running causes IndexedDB corruption.
  private static readonly SYNC_MANAGED_TABLES = new Set([
    'patients', 'admissions', 'discharges', 'treatment_plans', 'prescriptions',
    'lab_investigations', 'surgery_bookings', 'ward_rounds', 'wound_care',
    'mdt_patient_teams', 'mdt_meetings', 'mdt_contact_logs',
    'blood_transfusions', 'burn_patients', 'diabetic_foot_assessments',
    'preoperative_assessments', 'dvt_assessments', 'pressure_sore_assessments',
    'nutritional_assessments', 'procedures', 'who_safety_checklists',
    'progress_notes', 'shopping_lists', 'call_duty_roster', 'clinic_duty_logs',
    'cbt_attempts', 'substance_use_assessments', 'detox_monitoring_records',
    'detox_follow_ups', 'substance_use_clinical_summaries',
  ]);

  // Cache API response in IndexedDB
  private async cacheResponse(endpoint: string, entityInfo: { entityType: string; entityId?: string | number; tableName?: string }, data: any): Promise<void> {
    try {
      // If we have a dedicated table, cache entities there
      // BUT skip destructive clear()+bulkPut() for tables managed by DataSyncService
      // — those tables are written to by the sync loop and clear() would corrupt mid-write
      // Entity tables are only ever MERGED into (put / bulkPut), never
      // cleared: clear() deleted records created offline and not yet pushed
      // (notices), and the "first array in the object" rule wrote one
      // response's sub-list (tumour-board assessments) over another table's
      // rows. Filtered or action responses (?…) are not entity lists, and a
      // single entity is only stored when it actually looks like one.
      const plainPath = !endpoint.includes('?');
      if (plainPath && entityInfo.tableName && !ApiClient.SYNC_MANAGED_TABLES.has(entityInfo.tableName)) {
        const table = (db as any)[entityInfo.tableName];
        const rows = (list: any[]) => list.filter(item => item && typeof item === 'object' && item.id != null)
          .map((item: any) => ({ ...item, synced: true, updated_at: new Date() }));
        if (table) {
          if (entityInfo.entityId) {
            if (data && typeof data === 'object' && !Array.isArray(data) && data.id != null) {
              await table.put({ ...data, synced: true, updated_at: new Date() });
            }
          } else if (Array.isArray(data)) {
            const r = rows(data);
            if (r.length) await table.bulkPut(r);
          } else if (data && typeof data === 'object') {
            const arrays = Object.keys(data).filter(k => Array.isArray(data[k]));
            if (arrays.length === 1) {
              const r = rows(data[arrays[0]]);
              if (r.length) await table.bulkPut(r);
            }
          }
          // Don't return — also write to api_cache for full response structure
        }
      }

      // Always store in generic api_cache table (preserves full response including metadata)
      await db.api_cache.put({
        endpoint,
        data,
        updated_at: new Date(),
      });
    } catch (err) {
      // Silently fail - caching is best-effort
      console.warn('Cache write error:', err);
    }
  }

  // Retrieve cached response from IndexedDB
  private async getCachedResponse<T>(endpoint: string, entityInfo: { entityType: string; entityId?: string | number; tableName?: string }): Promise<T | null> {
    try {
      // Only use the dedicated entity table for single-entity lookups (by ID in path).
      // For filtered queries (endpoints with query params like ?patientId=X),
      // the entity table can't filter — it would return ALL records as a raw array,
      // which has the wrong shape (raw array vs { notes: [...] }) and wrong data
      // (all patients instead of one). Use api_cache for those instead.
      // The stored response for this exact request keeps its real shape
      // ({ notices: [...] }); the entity table is only a fallback.
      const exact = await db.api_cache.get(endpoint);
      if (exact?.data && (!exact.updated_at || Date.now() - new Date(exact.updated_at).getTime() <= 30 * 24 * 60 * 60 * 1000)) {
        return exact.data as T;
      }
      const hasQueryParams = endpoint.includes('?');
      if (entityInfo.tableName && !hasQueryParams) {
        const table = (db as any)[entityInfo.tableName];
        if (table) {
          if (entityInfo.entityId) {
            const id = parseInt(entityInfo.entityId as string, 10);
            const item = await table.get(isNaN(id) ? entityInfo.entityId : id);
            if (item) return item as T;
          } else {
            const items = await table.toArray();
            if (items.length > 0) return items as T;
          }
        }
      }

      // Check generic api_cache (keyed by full endpoint including query params)
      const cached = await db.api_cache.get(endpoint);
      if (cached && cached.data) {
        // Check freshness — skip data older than 30 days
        if (cached.updated_at) {
          const age = Date.now() - new Date(cached.updated_at).getTime();
          if (age > 30 * 24 * 60 * 60 * 1000) {
            await db.api_cache.delete(endpoint);
            return null;
          }
        }
        return cached.data as T;
      }

      return null;
    } catch (err) {
      console.warn('Cache read error:', err);
      return null;
    }
  }

  // HTTP convenience methods
  async get<T = any>(endpoint: string, opts?: { freshRead?: boolean }): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET', ...(opts?.freshRead ? { freshRead: true } : {}) } as any);
  }

  /**
   * Automatically attach geolocation to POST/PUT data for documentation stamping.
   * Skips auth and other exempt endpoints.
   */
  private _attachGeoLocation(endpoint: string, data: any): any {
    if (!data || typeof data !== 'object') return data;
    // Skip if endpoint is exempt from geo stamping
    if ([...GEO_EXEMPT_ENDPOINTS].some(ex => endpoint.startsWith(ex))) return data;
    // Skip if data already has geolocation (manually set)
    if (data.geolocation) return data;
    const loc = getCachedLocation();
    if (loc) {
      return { ...data, geolocation: toStorageFormat(loc) };
    }
    return data;
  }

  async post<T = any>(endpoint: string, data?: any): Promise<T> {
    const stamped = data ? this._attachGeoLocation(endpoint, data) : data;
    return this.request<T>(endpoint, {
      method: 'POST',
      body: stamped ? JSON.stringify(stamped) : undefined,
    });
  }

  async put<T = any>(endpoint: string, data?: any): Promise<T> {
    const stamped = data ? this._attachGeoLocation(endpoint, data) : data;
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: stamped ? JSON.stringify(stamped) : undefined,
    });
  }

  async delete<T = any>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  /** Age of the stored response for an endpoint (Infinity when none). */
  private async cachedAgeMs(endpoint: string): Promise<number> {
    try {
      const c = await db.api_cache.get(endpoint);
      return c?.updated_at ? Date.now() - new Date(c.updated_at).getTime() : Infinity;
    } catch {
      return Infinity;
    }
  }

  /** Drop every stored read of a module (e.g. all /tumor-board… reads) after a write to it. */
  private async invalidateModule(endpoint: string): Promise<void> {
    const base = '/' + (endpoint.split('?')[0].replace(/^\//, '').split('/')[0] || '');
    if (base === '/') return;
    await db.api_cache.where('endpoint').startsWith(base).delete();
  }

  /**
   * Invalidate stale-while-revalidate cache for a specific endpoint.
   * Call after mutations (POST/PUT/DELETE) so the next GET fetches fresh data.
   */
  async invalidateCache(endpoint: string): Promise<void> {
    try {
      await db.api_cache.delete(endpoint);
    } catch {
      // Best-effort — ignore errors
    }
  }

  /**
   * Invalidate every cached endpoint starting with `prefix` (covers query-param
   * variants like `/sync/patients?since=...`). Call after mutations so the next
   * GET returns fresh data instead of the 30-day stale-while-revalidate copy.
   */
  async invalidateCacheByPrefix(prefix: string): Promise<void> {
    try {
      const keys = await db.api_cache.where('endpoint').startsWith(prefix).primaryKeys();
      if (keys.length) await db.api_cache.bulkDelete(keys as any);
    } catch {
      // Best-effort — ignore errors
    }
  }

  private updateSyncTimestamp() {
    const timestamp = new Date().toISOString();
    this.syncState.lastSyncTimestamp = timestamp;
    localStorage.setItem('last_sync_timestamp', timestamp);
    this.notifySyncListeners();
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const data = await this.request('/auth', {
      method: 'POST',
      body: JSON.stringify({ username: email, password })
    });

    // Diagnostic: log response shape to help debug auth issues
    console.log('🔐 Login response keys:', data ? Object.keys(data) : 'null/undefined');
    if (!data || !data.user) {
      console.error('🔐 Login response missing user:', JSON.stringify(data));
    }

    // Guard before setToken: a null/tokenless body would throw a raw TypeError
    // here, and setToken(undefined) actively REMOVES auth_token — turning a
    // malformed login response into a logout of the existing working session.
    if (!data?.token) {
      throw new Error('Login failed — server did not return a session token.');
    }
    this.setToken(data.token);

    // Log login activity for training tracking (non-blocking)
    this.request('/activities?action=login', {
      method: 'POST',
      body: JSON.stringify({})
    }).catch(() => {});

    return data;
  }

  async register(userData: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  async logout() {
    this.setToken(null);
  }

  // User management
  async getUsers() {
    // Fresh read: active/approved status is correctness-critical (a deactivated
    // resident must not linger in the cached copy and reappear on the dashboard).
    // A ~4s memo lets the multiple callers on a single page load share one fetch.
    const now = Date.now();
    if (this._usersMemo && now - this._usersMemo.at < 4000) return this._usersMemo.promise;
    const promise = (async () => {
      const response = await this.request('/users', { freshRead: true } as any);
      if (Array.isArray(response)) return response;
      if (response && Array.isArray(response.users)) return response.users;
      console.warn('Unexpected getUsers response structure:', response);
      return [];
    })();
    // If the fetch rejects, drop the memo so the next call retries.
    promise.catch(() => { if (this._usersMemo?.promise === promise) this._usersMemo = null; });
    this._usersMemo = { at: now, promise };
    return promise;
  }

  async approveUser(userId: string, isApproved: boolean = true) {
    return this.request('/users/approve', {
      method: 'PATCH',
      body: JSON.stringify({ userId, is_approved: isApproved })
    });
  }

  // Create a new user with auto-generated credentials
  async createUser(userData: {
    fullName: string;
    email: string;
    phone?: string;
    role?: string;
  }) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async updateUser(userId: string, userData: {
    fullName?: string;
    email?: string;
    phone?: string;
    role?: string;
  }) {
    const data = await this.request(`/users/${encodeURIComponent(userId)}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    });
    // Drop stale cached user lists so the edit reflects immediately.
    await this.invalidateCacheByPrefix('/users');
    await this.invalidateCacheByPrefix('/medical-team');
    return data;
  }

  async updateUserStatus(userId: string, isActive: boolean) {
    const data = await this.request('/users/update-status', {
      method: 'PATCH',
      body: JSON.stringify({ userId, is_active: isActive })
    });
    // The 4s memo and the cached /users list would otherwise keep serving the
    // old status to everything that just re-read the staff directory.
    this._usersMemo = null;
    await this.invalidateCacheByPrefix('/users');
    await this.invalidateCacheByPrefix('/medical-team');
    return data;
  }

  /**
   * Officially sign a user out: ends their sessions on every device AND
   * deactivates the account, reassigning their patients and clearing their
   * call-duty slots server-side.
   */
  async signOutAndDeactivateUser(userId: string, reason?: string) {
    const data = await this.request('/users/sign-out', {
      method: 'POST',
      body: JSON.stringify({ userId, reason })
    });
    this._usersMemo = null;
    await this.invalidateCacheByPrefix('/users');
    await this.invalidateCacheByPrefix('/medical-team');
    await this.invalidateCacheByPrefix('/call-duty-roster');
    return data;
  }

  async deleteUser(userId: string) {
    return this.request(`/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE'
    });
  }

  // Bulk import users with auto-generated credentials
  async bulkImportUsers(users: Array<{
    fullName: string;
    email: string;
    role?: string;
    department?: string;
  }>) {
    return this.request('/users/bulk-import', {
      method: 'POST',
      body: JSON.stringify({ users })
    });
  }

  // Force password change (for first login after bulk import)
  async forcePasswordChange(userId: string, currentPassword: string, newPassword: string) {
    return this.request('/users/force-password-change', {
      method: 'PATCH',
      body: JSON.stringify({ userId, currentPassword, newPassword })
    });
  }

  // Change user password
  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    return this.request('/users/change-password', {
      method: 'PATCH',
      body: JSON.stringify({ userId, currentPassword, newPassword })
    });
  }

  // Patient management
  async getPatients(since?: string) {
    try {
      const query = since ? `?since=${since}` : '';
      const data = await this.request(`/sync/patients${query}`);
      // Handle various response formats
      if (Array.isArray(data)) {
        return data;
      }
      if (data && Array.isArray(data.patients)) {
        return data.patients;
      }
      console.warn('Unexpected patients response format:', data);
      return [];
    } catch (error) {
      console.error('Error fetching patients:', error);
      throw error;
    }
  }

  async getPatient(id: string) {
    try {
      // Use /sync/patients endpoint to match server routes
      const data = await this.request(`/sync/patients/${id}`);
      return data?.patient || data;
    } catch (error) {
      // 404 is expected for locally-cached patients not yet on server
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('404')) {
        console.warn(`Patient ${id} not found on server (may exist locally)`);
      } else {
        console.error('Error fetching patient:', error);
      }
      throw error;
    }
  }

  async createPatient(patientData: any) {
    // /patients, not /sync/patients: a POST to /sync/patients is the full-sync
    // handler, which creates nothing and returns every table. /patients
    // inserts, answers 409 on a duplicate hospital number, and is idempotent.
    const data = await this.request('/patients', {
      method: 'POST',
      body: JSON.stringify(patientData)
    });
    await this.invalidateCacheByPrefix('/sync/patients');
    await this.invalidateCacheByPrefix('/patients');
    return data.patient;
  }

  async updatePatient(id: string, patientData: any) {
    // Use the REST patient endpoint (the /sync route has no PUT handler → 405).
    const data = await this.request(`/patients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(patientData)
    });
    // Drop stale cached reads so the edit reflects immediately everywhere.
    await this.invalidateCacheByPrefix('/patients');
    await this.invalidateCacheByPrefix('/sync/patients');
    await this.invalidateCacheByPrefix('/admissions');
    await this.invalidateCacheByPrefix('/medical-team');
    return data.patient;
  }

  async deletePatient(id: string) {
    return this.request(`/sync/patients/${id}`, {
      method: 'DELETE'
    });
  }

  // Admission management
  async createAdmission(admissionData: any) {
    // Send ALL fields to server using snake_case (server accepts both)
    const backendData = {
      patient_id: admissionData.patient_id,
      patient_name: admissionData.patient_name,
      hospital_number: admissionData.hospital_number,
      age: admissionData.age,
      gender: admissionData.gender,
      admission_date: admissionData.admission_date,
      admission_time: admissionData.admission_time,
      ward_location: admissionData.ward_location,
      bed_number: admissionData.bed_number,
      route_of_admission: admissionData.route_of_admission,
      referring_specialty: admissionData.referring_specialty,
      referring_doctor: admissionData.referring_doctor,
      reasons_for_admission: admissionData.reasons_for_admission,
      presenting_complaint: admissionData.presenting_complaint,
      provisional_diagnosis: admissionData.provisional_diagnosis || admissionData.reasons_for_admission,
      admitting_doctor: admissionData.admitting_doctor,
      admitting_consultant: admissionData.admitting_consultant,
      vital_signs: admissionData.vital_signs,
      allergies: admissionData.allergies,
      current_medications: admissionData.current_medications,
      past_medical_history: admissionData.past_medical_history,
      past_surgical_history: admissionData.past_surgical_history,
      social_history: admissionData.social_history,
      family_history: admissionData.family_history,
      comorbidities: admissionData.comorbidities,
      examination_findings: admissionData.examination_findings,
      initial_management_plan: admissionData.initial_management_plan,
      status: admissionData.status || 'active'
    };

    console.log('📤 Sending FULL admission to server:', Object.keys(backendData).length, 'fields');
    const data = await this.request('/admissions', {
      method: 'POST',
      body: JSON.stringify(backendData)
    });
    console.log('✅ Server created admission:', data.admission?.id);
    return data.admission;
  }

  async getAdmissions(since?: string, patientId?: string) {
    const params: string[] = [];
    if (since) params.push(`since=${since}`);
    if (patientId) params.push(`patientId=${patientId}`);
    const query = params.length > 0 ? `?${params.join('&')}` : '';
    const data = await this.request(`/admissions${query}`);
    return data.admissions || [];
  }

  async getAdmission(id: string) {
    const data = await this.request(`/admissions/${id}`);
    return data.admission;
  }

  async updateAdmission(id: string, admissionData: any) {
    const data = await this.request(`/admissions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(admissionData)
    });
    return data.admission;
  }

  // Discharge management
  async createDischarge(dischargeData: any) {
    const data = await this.request('/discharge-summaries', {
      method: 'POST',
      body: JSON.stringify(dischargeData)
    });
    return data.discharge;
  }

  async getDischarges(since?: string) {
    const query = since ? `?since=${since}` : '';
    const data = await this.request(`/discharge-summaries${query}`);
    return data.discharges || [];
  }

  // Treatment plans
  async getTreatmentPlans(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/treatment-plans${query}`);
    return data.treatmentPlans || data.plans || [];
  }

  async createTreatmentPlan(planData: any) {
    // Transform snake_case to camelCase for backend
    const transformedData = {
      patientId: planData.patient_id,
      diagnosis: planData.diagnosis,
      treatmentType: planData.treatment_type || 'comprehensive',
      description: planData.title || planData.description,
      objectives: planData.objectives || [],
      procedures: planData.planned_procedures || planData.procedures || [],
      medications: planData.planned_medications || planData.medications || [],
      investigations: planData.planned_investigations || planData.investigations || [],
      followUpSchedule: planData.planned_reviews || planData.reviews || [],
      medicalTeam: planData.medical_team || null,
      dischargePlan: planData.discharge_plan || null,
      notes: planData.notes || '',
      status: planData.status || 'active'
    };

    console.log('🔄 Sending treatment plan to API:', transformedData);

    const data = await this.request('/treatment-plans', {
      method: 'POST',
      body: JSON.stringify(transformedData)
    });
    return data.treatmentPlan;
  }

  async updateTreatmentPlan(id: string, planData: any) {
    const data = await this.request(`/treatment-plans/${id}`, {
      method: 'PUT',
      body: JSON.stringify(planData)
    });
    return data.plan;
  }

  // Progress notes
  async createProgressNote(noteData: any) {
    const data = await this.request('/progress-notes', {
      method: 'POST',
      body: JSON.stringify(noteData)
    });
    return data.note;
  }

  async getProgressNotes(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/progress-notes${query}`);
    return data.notes || [];
  }

  // Prescriptions
  async createPrescription(prescriptionData: any) {
    const data = await this.request('/prescriptions', {
      method: 'POST',
      body: JSON.stringify(prescriptionData)
    });
    return data.prescription;
  }

  async getPrescriptions(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/prescriptions${query}`);
    return data.prescriptions || [];
  }

  // Lab investigations
  async createLabInvestigation(labData: any) {
    const data = await this.request('/lab-orders', {
      method: 'POST',
      body: JSON.stringify(labData)
    });
    return data.labOrder || data.investigation || data;
  }

  async getLabInvestigations(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/lab-orders${query}`);
    return data.labOrders || data.investigations || [];
  }

  async updateLabInvestigation(id: string, labData: any) {
    const data = await this.request(`/lab-orders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(labData)
    });
    return data.labOrder || data.investigation || data;
  }

  // Lab results - stored as part of lab orders (no standalone /lab-results endpoint)
  async createLabResult(resultData: any) {
    // Results are attached to their parent lab order via PUT /lab-orders/{id}
    const investigationId = resultData.investigation_id;
    if (!investigationId) {
      console.warn('createLabResult: no investigation_id, skipping server push');
      return resultData;
    }
    const data = await this.request(`/lab-orders/${investigationId}`, {
      method: 'PUT',
      body: JSON.stringify({
        results: resultData,
        status: 'completed',
        completedAt: new Date().toISOString()
      })
    });
    return data.labOrder || data;
  }

  /**
   * Results entered on any device: one patient's, or (no patient) every
   * patient's from the last 180 days. One item per result. This used to ask
   * /lab-orders with no patient, which the server always refused, so results
   * never reached another device.
   */
  async getLabResults(patientId?: string, since?: string) {
    const params = new URLSearchParams();
    if (patientId) params.set('patientId', patientId); else params.set('recent', '1');
    if (since) params.set('since', since);
    try {
      const data = await this.request(`/lab-results?${params.toString()}`);
      return Array.isArray(data?.labResults) ? data.labResults : [];
    } catch {
      return [];
    }
  }

  // Blood Transfusions
  async createBloodTransfusion(data: any) {
    const res = await this.request('/sync/push', {
      method: 'POST',
      body: JSON.stringify({ changes: [{ entityType: 'blood_transfusions', entityId: data.id || `bt_${Date.now()}`, action: 'upsert', payload: data }] })
    });
    return res;
  }

  async getBloodTransfusions(patientId?: string) {
    const data = await this.request('/sync/blood-transfusions');
    const all = Array.isArray(data) ? data : [];
    return patientId ? all.filter((t: any) => String(t.patient_id) === String(patientId)) : all;
  }

  async updateBloodTransfusion(id: string, updates: any) {
    return this.request('/sync/push', {
      method: 'POST',
      body: JSON.stringify({ changes: [{ entityType: 'blood_transfusions', entityId: id, action: 'upsert', payload: { ...updates, id } }] })
    });
  }

  // Shopping Lists
  async createShoppingList(listData: any) {
    return this.request('/sync/push', {
      method: 'POST',
      body: JSON.stringify({ changes: [{ entityType: 'shopping_lists', entityId: listData.id || `sl_${Date.now()}`, action: 'upsert', payload: listData }] })
    });
  }

  async getShoppingLists(patientId?: string) {
    try {
      const data = await this.request('/sync/shopping-lists');
      const all = Array.isArray(data) ? data : [];
      return patientId ? all.filter((s: any) => String(s.patient_id) === String(patientId)) : all;
    } catch { return []; }
  }

  // Risk assessments
  async createRiskAssessment(assessmentData: any) {
    const data = await this.request('/risk-assessments', {
      method: 'POST',
      body: JSON.stringify(assessmentData)
    });
    return data.assessment;
  }

  async getRiskAssessments(patientId?: string, type?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (type) query += (query ? '&' : '?') + `type=${type}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/risk-assessments${query}`);
    return data.assessments || [];
  }

  // Preoperative assessments
  async createPreoperativeAssessment(assessmentData: any) {
    const data = await this.request('/preoperative-assessments', {
      method: 'POST',
      body: JSON.stringify(assessmentData)
    });
    return data.assessment;
  }

  async getPreoperativeAssessments(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/preoperative-assessments${query}`);
    return data.assessments || [];
  }

  // Surgery Planning (pre-operative booking register data)
  async getSurgeryPlanning(patientId: string) {
    try {
      const data = await this.request(`/surgery-planning?patientId=${patientId}`);
      return data.planning || null;
    } catch {
      return null;
    }
  }

  async saveSurgeryPlanning(planningData: any) {
    const data = await this.request('/surgery-planning', {
      method: 'POST',
      body: JSON.stringify(planningData)
    });
    return data.planning;
  }

  // Surgeries (booking/scheduling)
  async createSurgery(surgeryData: any) {
    const data = await this.request('/surgeries', {
      method: 'POST',
      body: JSON.stringify(surgeryData)
    });
    return data.surgery;
  }

  async getSurgeries(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/surgeries${query}`);
    return data.surgeries || [];
  }

  async updateSurgery(id: string, surgeryData: any) {
    const data = await this.request(`/surgeries/${id}`, {
      method: 'PUT',
      body: JSON.stringify(surgeryData)
    });
    return data.surgery;
  }

  // Patient transfers
  async createPatientTransfer(transferData: any) {
    const data = await this.request('/patient-transfers', {
      method: 'POST',
      body: JSON.stringify(transferData)
    });
    return data.transfer;
  }

  async getPatientTransfers(patientId?: string, since?: string) {
    let query = '';
    if (patientId) query += `?patientId=${patientId}`;
    if (since) query += (query ? '&' : '?') + `since=${since}`;
    const data = await this.request(`/patient-transfers${query}`);
    return data.transfers || [];
  }

  // Ward Rounds
  async getWardRounds(startDate?: string, endDate?: string) {
    let query = '';
    if (startDate) query += `?startDate=${startDate}`;
    if (endDate) query += (query ? '&' : '?') + `endDate=${endDate}`;
    const data = await this.request(`/ward-rounds${query}`);
    return data.wardRounds || [];
  }

  async getWardRoundsByPatient(patientId: string) {
    const data = await this.request(`/ward-rounds?action=by-patient&patientId=${patientId}`);
    return data.wardRounds || [];
  }

  async getWardRound(roundId: string) {
    const data = await this.request(`/ward-rounds?action=detail&roundId=${roundId}`);
    return data.wardRound;
  }

  async createWardRound(roundData: any) {
    const data = await this.request('/ward-rounds?action=create', {
      method: 'POST',
      body: JSON.stringify(roundData)
    });
    return data.wardRound;
  }

  async updateWardRound(roundId: string, updateData: any) {
    const data = await this.request('/ward-rounds?action=update', {
      method: 'PUT',
      body: JSON.stringify({ roundId, ...updateData })
    });
    return data.wardRound;
  }

  async deleteWardRound(roundId: string) {
    return this.request(`/ward-rounds?roundId=${roundId}`, {
      method: 'DELETE'
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiClient = new ApiClient();
export default apiClient;
