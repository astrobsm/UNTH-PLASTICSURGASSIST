/**
 * The patient's prescribing safety screen, from the server — so a screen ticked
 * on one device is the screen on every device. A copy is kept on this device
 * only as a read fallback for when there is no signal.
 */
import { apiClient } from './apiClient';
import type { PrescribingScreen } from '../clinical/prescribing/safety';

const cacheKey = (pid: string) => `prescribingScreen.${pid}`;

export async function getScreen(patientId: string | number): Promise<PrescribingScreen | null> {
  const pid = String(patientId);
  try {
    const r = await apiClient.get<{ screen: PrescribingScreen | null }>(`/prescribing-screen?patient_id=${encodeURIComponent(pid)}`, { freshRead: true });
    const screen = r?.screen ?? null;
    if (screen) localStorage.setItem(cacheKey(pid), JSON.stringify(screen));
    return screen;
  } catch {
    try { return JSON.parse(localStorage.getItem(cacheKey(pid)) || 'null'); } catch { return null; }
  }
}

export async function saveScreen(patientId: string | number, screen: PrescribingScreen): Promise<PrescribingScreen> {
  const pid = String(patientId);
  const res: any = await apiClient.saveOrQueue('/prescribing-screen', {
    patient_id: pid, conditions: screen.conditions, other_allergies: screen.otherAllergies, notes: screen.notes || '',
  });
  const saved: PrescribingScreen = res?.screen ?? { ...screen, screenedAt: new Date().toISOString() };
  try { localStorage.setItem(cacheKey(pid), JSON.stringify(saved)); } catch { /* storage full */ }
  return saved;
}
