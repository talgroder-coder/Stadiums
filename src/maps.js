// Google Maps loading, stadium lookup and start-point search.
import { START_DISTANCE, START_TOLERANCE, parseStreetViewUrl } from './logic.js';

let loading = null;

/** Load the Maps JavaScript API once. Resolves with window.google. */
export function loadGoogleMaps(key) {
  if (window.google?.maps?.StreetViewPanorama) return Promise.resolve(window.google);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    window.__rttsMapsReady = () => resolve(window.google);
    window.gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('rtts:auth-failure'));
    };
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&libraries=geometry&callback=__rttsMapsReady`;
    s.async = true;
    s.onerror = () => reject(new Error('Could not load Google Maps.'));
    document.head.appendChild(s);
  });
  return loading;
}

const GEO_CACHE_KEY = 'rtts:stadiums:v1';
function readCache() {
  try { return JSON.parse(localStorage.getItem(GEO_CACHE_KEY)) || {}; } catch { return {}; }
}
function writeCache(cache) {
  try { localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache)); } catch { /* private mode */ }
}

/**
 * Where is the stadium? Asks the geocoder for "<stadium>, <city>" and trusts it
 * only if it lands within 3 km of the coordinates in clubs.js. Any failure
 * (Geocoding API not enabled, no result) falls back to clubs.js.
 */
export async function stadiumLocation(google, club) {
  const fallback = new google.maps.LatLng(club.lat, club.lng);
  const cache = readCache();
  if (cache[club.id]) return new google.maps.LatLng(cache[club.id].lat, cache[club.id].lng);
  try {
    const geocoder = new google.maps.Geocoder();
    const { results } = await geocoder.geocode({ address: `${club.stadium}, ${club.city}` });
    const loc = results?.[0]?.geometry?.location;
    if (loc && google.maps.geometry.spherical.computeDistanceBetween(loc, fallback) < 3000) {
      cache[club.id] = { lat: loc.lat(), lng: loc.lng() };
      writeCache(cache);
      return loc;
    }
  } catch {
    // Geocoding API off or quota hit: use clubs.js.
  }
  return fallback;
}

/**
 * Find an outdoor Street View panorama about START_DISTANCE from the stadium.
 * Tries random compass bearings until one lands 1.8–2.2 km out.
 * Returns { pano, position, heading } or null.
 */
export async function findStart(google, stadium, { tries = 14, rand = Math.random } = {}) {
  const sv = new google.maps.StreetViewService();
  const { computeOffset, computeDistanceBetween, computeHeading } = google.maps.geometry.spherical;
  const offset = Math.floor(rand() * 360);
  for (let i = 0; i < tries; i++) {
    const bearing = (offset + i * 137.5) % 360; // golden-angle spread
    const target = computeOffset(stadium, START_DISTANCE, bearing);
    try {
      const { data } = await sv.getPanorama({
        location: target,
        radius: 180,
        // Only Google's own street imagery (the Street View car), never
        // user photos, indoor panoramas or business interiors.
        sources: [google.maps.StreetViewSource.GOOGLE],
        source: google.maps.StreetViewSource.OUTDOOR,
        preference: google.maps.StreetViewPreference.NEAREST,
      });
      const position = data?.location?.latLng;
      if (!position) continue;
      if (!isWalkableStreet(data)) continue;
      const d = computeDistanceBetween(position, stadium);
      if (Math.abs(d - START_DISTANCE) > START_TOLERANCE) continue;
      // Face roughly away from or across the ground, never straight at it.
      const toStadium = computeHeading(position, stadium);
      const heading = (toStadium + 90 + rand() * 180) % 360;
      return { pano: data.location.pano, position, heading };
    } catch {
      // ZERO_RESULTS here: try another bearing.
    }
  }
  return null;
}

/**
 * A start must be a street you can walk along: Google's own imagery with at
 * least one arrow (link) to the next panorama. User photo spheres and indoor
 * panoramas have no links and a non-Google copyright.
 */
export function isWalkableStreet(data) {
  const links = data?.links || [];
  const copyright = data?.copyright || '';
  return links.length >= 1 && /google/i.test(copyright);
}

/** Turn a hand-picked Street View link into a start, if it parses. */
export function handpickedStart(google, entry) {
  const p = parseStreetViewUrl(entry.url);
  if (!p) return null;
  return {
    pano: p.pano,
    position: new google.maps.LatLng(p.lat, p.lng),
    heading: p.heading,
    pitch: p.pitch,
  };
}
