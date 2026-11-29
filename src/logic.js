// Pure game rules: no Google Maps, no DOM. Covered by tests/logic.test.js.

export const START_DISTANCE = 1000; // metres from the stadium
export const START_TOLERANCE = 200; // accept starts 0.8–1.2 km out
export const ARRIVED_DISTANCE = 150; // closer than this = you reached the ground
export const ROUNDS = 5;
// Rounds 1-3: top flight from 1 km. Rounds 4-5: second division from 500 m (harder).
export const ROUND_TIERS = [1, 1, 1, 2, 2];
export const SECOND_TIER_DISTANCE = 500;
/** Division (1 or 2) for a round number counted from 1. */
export const tierFor = (round) => ROUND_TIERS[Math.max(0, Math.min(ROUNDS, round) - 1)] || 1;
/** How far from the ground a round starts, in metres. */
export const startDistanceFor = (round) => (tierFor(round) === 2 ? SECOND_TIER_DISTANCE : START_DISTANCE);
export const MAX_POINTS = 1000;
export const MIN_POINTS = 100;
export const COUNTRY_POINTS = 150;

/** Points a correct guess is worth at `distance` metres from the ground. */
export function pointsAt(distance, start = START_DISTANCE) {
  const raw = Math.round((MAX_POINTS * distance) / start);
  return Math.max(MIN_POINTS, Math.min(MAX_POINTS, raw));
}

/** Score a guess. Clubs in the same `group` (shared ground) all count as correct. */
export function scoreGuess(answer, guess, distance, { countryCredit = true, start = START_DISTANCE } = {}) {
  if (!guess) return { result: 'none', points: 0 };
  const sameClub = guess.id === answer.id || (answer.group && guess.group === answer.group);
  if (sameClub) return { result: 'correct', points: pointsAt(distance, start) };
  // Right country only earns points when there is more than one country to choose from.
  if (countryCredit && guess.league === answer.league) return { result: 'country', points: COUNTRY_POINTS };
  return { result: 'wrong', points: 0 };
}

/** 'warmer' | 'colder' | 'same', with a few metres of slack for GPS jitter. */
export function trend(prevDistance, distance, slack = 5) {
  if (prevDistance == null) return 'same';
  if (distance < prevDistance - slack) return 'warmer';
  if (distance > prevDistance + slack) return 'colder';
  return 'same';
}

/** How many of the 10 meter segments are lit: 0 far away … 10 at the ground. */
export function heatSegments(distance, range = START_DISTANCE * 1.25) {
  const heat = 1 - Math.min(distance, range) / range;
  return Math.max(1, Math.min(10, Math.ceil(heat * 10)));
}

/** Pick `n` clubs at random, never two from the same shared ground. */
export function pickClubs(clubs, n, rand = Math.random) {
  const pool = [...clubs];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const out = [];
  const usedGroups = new Set();
  for (const club of pool) {
    if (club.group && usedGroups.has(club.group)) continue;
    if (club.group) usedGroups.add(club.group);
    out.push(club);
    if (out.length === n) break;
  }
  return out;
}

/**
 * Read a Google Maps Street View link.
 * Returns { lat, lng, heading, pitch, pano } or null.
 * In the URL "…,154.81h,80.74t" the tilt t is 90 = level, so pitch = t − 90.
 */
export function parseStreetViewUrl(url) {
  if (typeof url !== 'string') return null;
  let decoded = url;
  try { decoded = decodeURIComponent(url); } catch { /* keep raw */ }
  const at = decoded.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)((?:,[^/]*)?)/);
  if (!at) return null;
  const parts = at[3] || '';
  const h = parts.match(/,(-?\d+(?:\.\d+)?)h/);
  const t = parts.match(/,(-?\d+(?:\.\d+)?)t/);
  const pano = decoded.match(/!1s([A-Za-z0-9_-]{10,})!2e/);
  return {
    lat: Number(at[1]),
    lng: Number(at[2]),
    heading: h ? Number(h[1]) : 0,
    pitch: t ? Number(t[1]) - 90 : 0,
    pano: pano ? pano[1] : null,
  };
}

/** Great-circle distance in metres (used in tests and as a fallback). */
export function haversine(a, b) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function formatKm(m) {
  return (m / 1000).toFixed(m < 10000 ? 1 : 0) + ' km';
}

export const HINT_AFTER_COLD = 3; // colder steps in a row before the direction hint

/** Count colder steps in a row: warmer resets, 'same' keeps the count. */
export function nextColdStreak(streak, t) {
  if (t === 'colder') return streak + 1;
  if (t === 'warmer') return 0;
  return streak;
}

/** Where is the stadium relative to where you're looking? */
export function relativeDirection(headingToStadium, viewHeading) {
  const rel = (((headingToStadium - viewHeading) % 360) + 360) % 360;
  let words;
  if (rel < 45 || rel >= 315) words = 'straight ahead';
  else if (rel < 135) words = 'to your right';
  else if (rel < 225) words = 'behind you';
  else words = 'to your left';
  return { rel, words };
}
