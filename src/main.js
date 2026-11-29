import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './style.css';
import { LEAGUES as ALL_LEAGUES, CLUBS as ALL_CLUBS, HANDPICKED, ACTIVE_LEAGUES } from './data/clubs.js';
import { flagSvg } from './flags.js';
import {
  ROUNDS, ARRIVED_DISTANCE, HINT_AFTER_COLD, pointsAt, scoreGuess, trend, heatSegments, pickClubs, formatKm,
  nextColdStreak, relativeDirection,
} from './logic.js';

// Only the leagues switched on in clubs.js (Israel for now).
const LEAGUES = ALL_LEAGUES.filter((l) => ACTIVE_LEAGUES.includes(l.id));
const CLUBS = ALL_CLUBS.filter((c) => ACTIVE_LEAGUES.includes(c.league));
const SINGLE_LEAGUE = LEAGUES.length === 1;
import { loadGoogleMaps, stadiumLocation, findStart, handpickedStart, findStadiumView } from './maps.js';
import { STADIUM_INFO } from './data/stadiums.js';

const $ = (sel) => document.querySelector(sel);
const fmt = (n) => n.toLocaleString('en-US');
const SEG_COLORS = ['#3A86FF', '#4DA3FF', '#73B7F0', '#A7CCEB', '#E0E0E0', '#FFD8A8', '#FFC078', '#FFA94D', '#FF922B', '#F76707'];
const KEY_STORE = 'rtts:key';

// ---------- state ----------
let google = null;
let panorama = null;
const game = {
  clubs: [], round: 0, total: 0, history: [],
  // per round
  club: null, stadium: null, start: null, path: [], walked: 0, coldStreak: 0, hint: false,
  prevDistance: null, distance: 0, over: true,
  pickedLeague: null, pickedClub: null,
};

// ---------- small UI helpers ----------
function show(el, on = true) { el.classList.toggle('hidden', !on); }
function toast(msg, ms = 4000) {
  const t = $('#toast');
  t.textContent = msg;
  show(t, true);
  clearTimeout(toast._t);
  toast._t = setTimeout(() => show(t, false), ms);
}
function openModal(id) { show($(id), true); $(id).querySelector('button, input')?.focus(); }
function closeModals() { document.querySelectorAll('.modal').forEach((m) => show(m, false)); }

// ---------- home ----------
function renderHomeLeagues() {
  $('#home-leagues-title').textContent = SINGLE_LEAGUE
    ? `Tonight: clubs from ${LEAGUES[0].country} · ${LEAGUES[0].name}`
    : `Tonight: clubs from ${LEAGUES.map((l) => l.country).join(', ')}`;
}

// "Finish the pint & go": drain the glass, then kick off.
let kickingOff = false;
function kickOff() {
  if (kickingOff) return;
  const home = $('#home');
  const homeVisible = !home.classList.contains('hidden');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!homeVisible || reduceMotion) return newGame();
  kickingOff = true;
  home.classList.add('drinking');
  setTimeout(() => {
    kickingOff = false;
    newGame();
    home.classList.remove('drinking');
  }, 1100);
}

// ---------- meter segments ----------
function renderSegments(lit) {
  $('#segments').innerHTML = SEG_COLORS.map((c, i) =>
    `<i style="background:${c};opacity:${i < lit ? 1 : 0.22}"></i>`).join('');
}

// ---------- guess panel ----------
function renderLeagues() {
  if (SINGLE_LEAGUE) return renderTeams(LEAGUES[0].id);
  game.pickedLeague = null;
  game.pickedClub = null;
  $('#guess-heading').textContent = 'Which league is it?';
  show($('#league-grid'), true);
  show($('#team-view'), false);
  $('#league-grid').innerHTML = LEAGUES.map((l) => `
    <button type="button" class="league-btn" data-league="${l.id}">
      ${flagSvg(l.flag, 54)}<b>${l.country}</b><span>${l.name}</span>
    </button>`).join('');
  updateGuessButton();
}

function renderTeams(leagueId) {
  const league = LEAGUES.find((l) => l.id === leagueId);
  game.pickedLeague = SINGLE_LEAGUE ? null : leagueId; // single league: panel may close again
  game.pickedClub = null;
  $('#guess-heading').textContent = 'Pick a club';
  show($('#league-grid'), false);
  show($('#team-view'), true);
  $('#team-league').innerHTML = `${flagSvg(league.flag, 36)} ${league.country} · ${league.name}`;
  show($('#back-leagues'), !SINGLE_LEAGUE);
  const clubs = CLUBS.filter((c) => c.league === leagueId).sort((a, b) => a.name.localeCompare(b.name));
  $('#team-grid').innerHTML = clubs.map((c) =>
    `<button type="button" class="team-btn" data-club="${c.id}">${c.name}</button>`).join('');
  updateGuessButton();
}

function pickTeam(id) {
  game.pickedClub = CLUBS.find((c) => c.id === id) || null;
  document.querySelectorAll('.team-btn').forEach((b) => b.classList.toggle('selected', b.dataset.club === id));
  $('#guess-heading').textContent = game.pickedClub ? `Selected: ${game.pickedClub.name}` : 'Pick a club';
  updateGuessButton();
}

function updateGuessButton() {
  const btn = $('#guess-btn');
  const ready = !!game.pickedClub && !game.over;
  btn.disabled = game.over;
  btn.classList.toggle('ready', ready);
  btn.innerHTML = ready ? `<span>Lock it in<span class="lock-club">: ${game.pickedClub.name}</span></span>` : 'Ready to guess?';
}

// Small "Guess the club" pill by default; the full panel opens on click
// (or the Guess button) and closes again if you move away before picking a league.
function setPanelOpen(open) {
  $('#guess-panel').classList.toggle('collapsed', !open);
  $('#guess-mini').setAttribute('aria-expanded', String(open));
}
function renderMiniFlags() {
  $('#mini-flags').innerHTML = LEAGUES.map((l) => flagSvg(l.flag, 30)).join('');
}

// ---------- HUD ----------
function updateHud() {
  $('#round-chip').textContent = `Round ${game.round}/${ROUNDS}`;
  $('#total-chip').textContent = `${fmt(game.total)} pts`;
  $('#worth-chip').textContent = `Guess now: ${fmt(pointsAt(game.distance))}`;
  $('#distance').textContent = `${formatKm(game.distance)} from the stadium`;
  $('#walked').textContent = `Walked ${formatKm(game.walked)}`;
  renderSegments(heatSegments(game.distance));
}

function setTrend(t) {
  const el = $('#trend');
  el.className = `trend ${t}`;
  el.textContent = t === 'warmer' ? 'WARMER' : t === 'colder' ? 'COLDER' : '';
}

// ---------- direction hint ----------
function updateHint() {
  const el = $('#hint');
  if (!game.hint || game.over || !panorama) return show(el, false);
  const pos = panorama.getPosition();
  if (!pos) return;
  const to = google.maps.geometry.spherical.computeHeading(pos, game.stadium);
  const { rel, words } = relativeDirection(to, panorama.getPov().heading);
  $('#hint-arrow').style.transform = `rotate(${rel}deg)`;
  $('#hint-text').textContent = words;
  show(el, true);
}

// ---------- Street View ----------
function ensurePanorama() {
  if (panorama) return panorama;
  panorama = new google.maps.StreetViewPanorama($('#pano'), {
    addressControl: false, // hides the street name and address box
    showRoadLabels: false, // hides street names painted on the road
    fullscreenControl: false,
    enableCloseButton: false,
    motionTracking: false,
    motionTrackingControl: false,
    imageDateControl: false,
    panControl: false,
    zoomControl: true,
    linksControl: true,
    clickToGo: true,
    visible: true,
  });
  panorama.addListener('position_changed', onMove);
  panorama.addListener('pov_changed', updateHint);
  return panorama;
}

function onMove() {
  if (game.over || !panorama) return;
  const pos = panorama.getPosition();
  if (!pos) return;
  const { computeDistanceBetween } = google.maps.geometry.spherical;
  const last = game.path[game.path.length - 1];
  if (last) {
    const step = computeDistanceBetween(last, pos);
    if (step < 0.5) return; // same spot
    game.walked += step;
  }
  game.path.push(pos);
  const d = computeDistanceBetween(pos, game.stadium);
  const t = trend(game.prevDistance, d);
  setTrend(t);
  game.coldStreak = nextColdStreak(game.coldStreak, t);
  if (game.coldStreak >= HINT_AFTER_COLD) game.hint = true;
  if (t === 'warmer') game.hint = false; // back on track: hint goes away
  updateHint();
  game.prevDistance = d;
  game.distance = d;
  updateHud();
  if (d < ARRIVED_DISTANCE) endRound(null, 'arrived');
}

// ---------- rounds ----------
async function prepareRound(club) {
  const stadium = await stadiumLocation(google, club);
  const hp = HANDPICKED.find((h) => h.club === club.id);
  let start = hp ? handpickedStart(google, hp) : null;
  if (!start) start = await findStart(google, stadium);
  return start ? { club, stadium, start } : null;
}

async function startRound() {
  game.round += 1;
  game.over = true;
  show($('#result'), false);
  show($('#loading'), true);
  $('#loading-text').textContent = 'Finding a street 1 km from a stadium…';

  let prepared = null;
  let attempts = 0;
  // Try this round's club; if it has no walkable Street View 1 km out, try another club.
  while (!prepared && game.clubs.length && attempts < 8) {
    attempts += 1;
    const club = game.clubs.shift();
    $('#loading-text').textContent = attempts === 1
      ? 'Walking out with the fans… finding a street 1 km from the ground'
      : `Still looking for a good street… (${attempts})`;
    try {
      prepared = await prepareRound(club);
    } catch (err) {
      console.warn('Round setup failed for', club.id, err);
    }
    if (!prepared) console.info('No 1 km Street View start found for', club.name);
  }
  if (!prepared) {
    show($('#loading'), false);
    game.round -= 1;
    if (game.round === 0) {
      show($('#game'), false);
      show($('#home'), true);
      toast('Couldn’t find a walkable street near the stadiums just now. Press Play to try again.', 8000);
      return;
    }
    toast('Couldn’t find a walkable street for the next round, so the game ends here.', 8000);
    return showSummary();
  }

  Object.assign(game, {
    club: prepared.club, stadium: prepared.stadium, start: prepared.start,
    path: [], walked: 0, prevDistance: null, coldStreak: 0, hint: false,
    distance: google.maps.geometry.spherical.computeDistanceBetween(prepared.start.position, prepared.stadium),
    over: false,
  });
  renderLeagues();
  setPanelOpen(false);
  setTrend('same');
  updateHud();

  const p = ensurePanorama();
  p.setPano(prepared.start.pano);
  p.setPov({ heading: prepared.start.heading, pitch: prepared.start.pitch || 0 });
  p.setZoom(0);
  show($('#loading'), false);
}

function endRound(guess, reason) {
  if (game.over) return;
  game.over = true;
  updateGuessButton();
  updateHint();
  setPanelOpen(false);
  const { result, points } = reason === 'arrived'
    ? { result: 'arrived', points: 0 }
    : scoreGuess(game.club, guess, game.distance, { countryCredit: !SINGLE_LEAGUE });
  game.total += points;
  game.history.push({ club: game.club, guess, result, points, distance: game.distance, walked: game.walked });

  const verdict = {
    correct: 'Correct', country: 'Right country, wrong club', wrong: 'Wrong club', arrived: 'You reached the ground',
  }[result];
  $('#result-verdict').textContent = verdict;
  $('#result-verdict').className = `verdict ${result}`;
  $('#result-club').textContent = game.club.name;
  $('#result-detail').textContent = reason === 'arrived'
    ? `You walked ${formatKm(game.walked)} and arrived without guessing.`
    : `You guessed ${guess.name} ${formatKm(game.distance)} from the ground, after walking ${formatKm(game.walked)}.`;
  $('#result-points').textContent = `+${fmt(points)}`;
  $('#result-total').textContent = `pts · total ${fmt(game.total)}`;
  $('#next-btn').textContent = game.round >= ROUNDS ? 'See full time' : 'Next round';
  renderStadiumInfo(game.club);
  show($('#result'), true);
  drawResultMap();
  showStadiumView();
  updateHud();
}

// ---------- stadium reveal ----------
function renderStadiumInfo(club) {
  const info = STADIUM_INFO[club.stadium];
  $('#stadium-name').textContent = `${club.stadium}, ${club.city}`;
  const chips = [];
  if (info?.opened) chips.push(`Opened ${info.opened}`);
  if (info?.seats) chips.push(`${info.seats} seats`);
  $('#stadium-chips').innerHTML = chips.map((c) => `<span>${c}</span>`).join('');
  $('#stadium-facts').innerHTML = (info?.facts || []).map((f) => `<li>${f}</li>`).join('');
}

let stadiumPano = null;
function setResultTab(tab) {
  const media = $('#result-media');
  media.classList.toggle('show-walk', tab === 'walk');
  $('#tab-stadium').setAttribute('aria-selected', String(tab === 'stadium'));
  $('#tab-walk').setAttribute('aria-selected', String(tab === 'walk'));
  setTimeout(refitResultMap, 30);
}

async function showStadiumView() {
  const round = game.round;
  const media = $('#result-media');
  show($('#result-stadium-missing'), false);
  media.classList.remove('no-stadium');
  show($('#tab-stadium'), true);
  setResultTab('stadium');
  let view = null;
  try { view = await findStadiumView(google, game.stadium); } catch { view = null; }
  if (round !== game.round) return; // player already moved on
  if (!view) {
    media.classList.add('no-stadium');
    show($('#result-stadium-missing'), true);
    show($('#tab-stadium'), false);
    setResultTab('walk');
    return;
  }
  if (!stadiumPano) {
    stadiumPano = new google.maps.StreetViewPanorama($('#result-stadium'), {
      addressControl: false, showRoadLabels: true, fullscreenControl: false, enableCloseButton: false,
      motionTracking: false, motionTrackingControl: false, panControl: false, zoomControl: true,
      linksControl: true, clickToGo: true,
    });
  }
  stadiumPano.setPano(view.pano);
  stadiumPano.setPov({ heading: view.heading, pitch: 8 });
  stadiumPano.setZoom(0);
}

let leafletMap = null;
let resultBounds = null;
function refitResultMap() {
  if (!leafletMap) return;
  leafletMap.invalidateSize();
  if (resultBounds) leafletMap.fitBounds(resultBounds);
}
function drawResultMap() {
  if (leafletMap) { leafletMap.remove(); leafletMap = null; }
  const toLL = (p) => [p.lat(), p.lng()];
  leafletMap = L.map('result-map', { zoomControl: false, attributionControl: true });
  L.control.zoom({ position: 'bottomright' }).addTo(leafletMap);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(leafletMap);
  const start = toLL(game.start.position);
  const walked = game.path.length ? game.path.map(toLL) : [start];
  const here = walked[walked.length - 1];
  const stadium = toLL(game.stadium);
  L.polyline(walked, { color: '#F76707', weight: 5, dashArray: '2 10', lineCap: 'round' }).addTo(leafletMap);
  L.polyline([here, stadium], { color: '#111111', weight: 3, dashArray: '8 8' }).addTo(leafletMap);
  L.circleMarker(start, { radius: 8, color: '#FBFBF8', weight: 3, fillColor: '#111111', fillOpacity: 1 })
    .bindTooltip('Start · 1 km out', { permanent: true, direction: 'top' }).addTo(leafletMap);
  L.circleMarker(here, { radius: 9, color: '#FFFFFF', weight: 3, fillColor: '#FF922B', fillOpacity: 1 })
    .bindTooltip(game.history.at(-1).result === 'arrived' ? 'You arrived' : 'You guessed here', { permanent: true, direction: 'top' }).addTo(leafletMap);
  L.circleMarker(stadium, { radius: 11, color: '#23242F', weight: 3, fillColor: '#7FB069', fillOpacity: 1 })
    .bindTooltip(game.club.stadium, { permanent: true, direction: 'bottom' }).addTo(leafletMap);
  resultBounds = L.latLngBounds([start, here, stadium]).pad(0.25);
  leafletMap.fitBounds(resultBounds);
  setTimeout(refitResultMap, 50);
}

function showSummary() {
  show($('#result'), false);
  $('#summary-total').textContent = `${fmt(game.total)} points`;
  $('#summary-list').innerHTML = game.history.map((h) => `
    <li><b>${h.club.name}</b><span>${h.result === 'correct' ? 'Correct' : h.result === 'country' ? 'Right country' : h.result === 'arrived' ? 'Reached the ground' : 'Wrong'} · ${formatKm(h.distance)} out</span><em>+${fmt(h.points)}</em></li>`).join('');
  show($('#summary'), true);
}

async function newGame() {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || localStorage.getItem(KEY_STORE);
  if (!key) return openModal('#keygate');

  show($('#home'), false);
  show($('#game'), true);
  show($('#summary'), false);
  show($('#loading'), true);
  $('#loading-text').textContent = 'Leaving the pub…';
  try {
    google = await loadGoogleMaps(key);
  } catch (err) {
    show($('#loading'), false);
    toast(err.message);
    return;
  }
  // The whole club list, shuffled: rounds take clubs from the front and skip
  // any club with no walkable Street View 1 km out.
  Object.assign(game, { clubs: pickClubs(CLUBS, CLUBS.length), round: 0, total: 0, history: [] });
  await startRound();
}

// ---------- events ----------
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-action]')?.dataset.action;
  if (action === 'play') kickOff();
  if (action === 'howto') openModal('#howto');
  if (e.target.closest('[data-close]')) closeModals();
  const league = e.target.closest('[data-league]')?.dataset.league;
  if (league) renderTeams(league);
  const club = e.target.closest('[data-club]')?.dataset.club;
  if (club) pickTeam(club);
});

$('#back-leagues').addEventListener('click', renderLeagues);
$('#guess-btn').addEventListener('click', () => {
  if (game.over) return;
  if (game.pickedClub) endRound(game.pickedClub, 'guess');
  else setPanelOpen(true);
});
$('#guess-mini').addEventListener('click', () => setPanelOpen(true));
$('#guess-close').addEventListener('click', () => { renderLeagues(); setPanelOpen(false); });
const canHover = window.matchMedia('(hover: hover)').matches;
if (canHover) {
  $('#guess-panel').addEventListener('mouseleave', () => { if (!game.pickedLeague && !game.pickedClub) setPanelOpen(false); });
}
$('#to-start').addEventListener('click', () => {
  if (!panorama || game.over) return;
  panorama.setPano(game.start.pano);
  panorama.setPov({ heading: game.start.heading, pitch: game.start.pitch || 0 });
});
$('#next-btn').addEventListener('click', () => {
  if (game.round >= ROUNDS) showSummary();
  else startRound();
});
$('#again-btn').addEventListener('click', newGame);
$('#tab-stadium').addEventListener('click', () => setResultTab('stadium'));
$('#tab-walk').addEventListener('click', () => setResultTab('walk'));
window.addEventListener('resize', () => { if (!$('#result').classList.contains('hidden')) refitResultMap(); });
$('#home-btn').addEventListener('click', () => { show($('#game'), false); show($('#home'), true); });
$('#key-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#key-input').value.trim();
  if (!v) return;
  localStorage.setItem(KEY_STORE, v);
  closeModals();
  newGame();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModals(); });
window.addEventListener('rtts:auth-failure', () => {
  show($('#loading'), false);
  localStorage.removeItem(KEY_STORE);
  toast('Google rejected the API key. Check that Maps JavaScript API is enabled, billing is on, and this site is allowed in the key’s website restrictions.', 12000);
});

renderHomeLeagues();
renderMiniFlags();
renderSegments(1);
