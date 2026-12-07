// Matching a name from a ward round list to patients already in the app.
//
// Lists are typed from memory on a ward round: surname or first name first,
// apostrophes dropped ("Godsgift"), a letter short ("Mba" / "Mbah"). So names
// are compared as sets of words, each word exactly or nearly. The matcher only
// SUGGESTS — a person ticks which record is the patient on the list.

const TITLES = new Set(['rev', 'dr', 'mr', 'mrs', 'miss', 'ms', 'chief', 'prof', 'pastor', 'sir', 'engr', 'barr']);

export function nameTokens(...parts) {
  return parts
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/['’`]/g, '')
    .replace(/[^a-z]+/g, ' ')
    .split(' ')
    .filter((w) => w.length >= 2 && !TITLES.has(w));
}

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

/** 1 = same word; 0.8 = nearly (one letter, or one is the start of the other); 0 otherwise. */
export function wordSimilarity(a, b) {
  if (a === b) return 1;
  const short = a.length <= b.length ? a : b, long = a.length <= b.length ? b : a;
  if (short.length >= 3 && long.startsWith(short)) return 0.8;
  const d = editDistance(a, b);
  if (d === 1 && short.length >= 3) return 0.8;
  if (d === 2 && short.length >= 6) return 0.8;
  return 0;
}

/**
 * 0–100: how well a patient's name covers the list name. 100 = the same words
 * (any order); 90 = every listed word found exactly; lower = near spellings or
 * only some words.
 */
export function matchScore(listTokens, patientTokens) {
  if (!listTokens.length || !patientTokens.length) return 0;
  let sum = 0, exact = 0;
  for (const t of listTokens) {
    let best = 0;
    for (const p of patientTokens) best = Math.max(best, wordSimilarity(t, p));
    sum += best;
    if (best === 1) exact++;
  }
  if (exact === listTokens.length) {
    return exact === patientTokens.length ? 100 : 90;
  }
  return Math.round((sum / listTokens.length) * 85);
}

/** Candidate patients for a list name, best first; at least one word must match exactly or nearly. */
export function candidatesFor(listName, patients, { limit = 5, minScore = 40 } = {}) {
  const lt = nameTokens(listName);
  const out = [];
  for (const p of patients) {
    const pt = p._tokens || (p._tokens = nameTokens(p.first_name, p.last_name, p.other_names, p.middle_name));
    const score = matchScore(lt, pt);
    if (score >= minScore) out.push({ patient: p, score });
  }
  return out
    .sort((a, b) => b.score - a.score || Number(!!b.patient.admission) - Number(!!a.patient.admission))
    .slice(0, limit);
}

/** Admitted under a consult: auto-admitted from one, an incoming referral, or a consult-created record. */
export function isConsultAdmission(a) {
  return /from consult/i.test(a.notes || '')
    || /referral|consult/i.test(a.route_of_admission || '')
    || /^CONSULT-/i.test(a.hospital_number || '');
}
