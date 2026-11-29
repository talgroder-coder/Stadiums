import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './style.css';
import { LEAGUES as ALL_LEAGUES, CLUBS as ALL_CLUBS, HANDPICKED, PLAYABLE } from './data/clubs.js';
import { STADIUM_INFO } from './data/stadiums.js';
import { flagSvg, globeSvg } from './flags.js';
import {
  ROUNDS, ARRIVED_DISTANCE, HINT_AFTER_COLD, pointsAt, scoreGuess, trend, heatSegments, pickClubs,
  nextColdStreak, relativeDirection,
} from './logic.js';
import { loadGoogleMaps, stadiumLocation, findStart, handpickedStart, findStadiumView } from './maps.js';
import {
  t, num, km, clubName, countryName, leagueName, getLang, setLang, initialLang,
} from './i18n.js';
import {
  leaderboardOn, submitScore, fetchTop, rankFor, savedNickname, cleanNickname, playerId,
} from './leaderboard.js';

// The country picked on the home page ('all' = every playable country).
const COUNTRY_STORE = 'rtts:country';
const COUNTRY_OPTIONS = [...PLAYABLE, 'all'];
let country = 'il';
let LEAGUES = [];
let CLUBS = [];
let SINGLE_LEAGUE = true;
function setCountry(id) {
  country = COUNTRY_OPTIONS.includes(id) ? id : 'il';
  try { localStorage.setItem(COUNTRY_STORE, country); } catch { /* private mode */ }
  const ids = country === 'all' ? PLAYABLE : [country];
  LEAGUES = ids.map((x) => ALL_LEAGUES.find((l) => l.id === x));
  CLUBS = ALL_CLUBS.filter((c) => ids.includes(c.league));
  SINGLE_LEAGUE = LEAGUES.length === 1;
  const flag = $('#country-flag');
  if (flag) flag.innerHTML = country === 'all' ? globeSvg(26) : flagSvg(LEAGUES[0].flag, 30);
}
function savedCountry() {
  try { return localStorage.getItem(COUNTRY_STORE) || 'il'; } catch { return 'il'; }
}

const $ = (sel) => document.querySelector(sel);
const SEG_COLORS = ['#3A86FF', '#4DA3FF', '#73B7F0', '#A7CCEB', '#E0E0E0', '#FFD8A8', '#FFC078', '#FFA94D', '#FF922B', '#F76707'];
const KEY_STORE = 'rtts:key';

// ---------- state ----------
let google = null;
let panorama = null;
const game = {
  clubs: [], round: 0, total: 0, correct: 0, history: [],
  // per round
  club: null, stadium: null, start: null, path: [], walked: 0, coldStreak: 0, hint: false,
  prevDistance: null, distance: 0, over: true, trend: 'same',
  pickedLeague: null, pickedClub: null,
};

// ---------- small UI helpers ----------
function show(el, on = true) { el.classList.toggle('hidden', !on); }
function toast(msg, ms = 4000) {
  const el = $('#toast');
  el.textContent = msg;
  show(el, true);
  clearTimeout(toast._t);
  toast._t = setTimeout(() => show(el, false), ms);
}
function openModal(id) { show($(id), true); $(id).querySelector('button, input')?.focus(); }
function closeModals() { document.querySelectorAll('.modal').forEach((m) => show(m, false)); }

// ---------- language ----------
function applyLang(lang) {
  setLang(lang);
  renderCountrySelect();
}

// ---------- home: country dropdown ----------
function renderCountrySelect() {
  const sel = $('#country-select');
  sel.innerHTML = COUNTRY_OPTIONS.map((id) => {
    const label = id === 'all' ? t('allCountries') : countryName(ALL_LEAGUES.find((l) => l.id === id));
    return `<option value="${id}">${label}</option>`;
  }).join('');
  sel.value = country;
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
  $('#guess-heading').textContent = t('whichLeague');
  show($('#league-grid'), true);
  show($('#team-view'), false);
  $('#league-grid').innerHTML = LEAGUES.map((l) => `
    <button type="button" class="league-btn" data-league="${l.id}">
      ${flagSvg(l.flag, 54)}<b>${countryName(l)}</b><span>${leagueName(l)}</span>
    </button>`).join('');
  updateGuessButton();
}

function renderTeams(leagueId) {
  const league = LEAGUES.find((l) => l.id === leagueId);
  game.pickedLeague = SINGLE_LEAGUE ? null : leagueId; // single league: panel may close again
  game.pickedClub = null;
  $('#guess-heading').textContent = t('pickClub');
  show($('#league-grid'), false);
  show($('#team-view'), true);
  $('#team-league').innerHTML = `${flagSvg(league.flag, 36)} ${countryName(league)} · ${leagueName(league)}`;
  show($('#back-leagues'), !SINGLE_LEAGUE);
  const locale = getLang() === 'he' ? 'he' : 'en';
  const clubs = CLUBS.filter((c) => c.league === leagueId)
    .sort((a, b) => clubName(a).localeCompare(clubName(b), locale));
  $('#team-grid').innerHTML = clubs.map((c) =>
    `<button type="button" class="team-btn" data-club="${c.id}">${clubName(c)}</button>`).join('');
  updateGuessButton();
}

function pickTeam(id) {
  game.pickedClub = CLUBS.find((c) => c.id === id) || null;
  document.querySelectorAll('.team-btn').forEach((b) => b.classList.toggle('selected', b.dataset.club === id));
  $('#guess-heading').textContent = game.pickedClub ? t('selected', { club: clubName(game.pickedClub) }) : t('pickClub');
  updateGuessButton();
}

function updateGuessButton() {
  const btn = $('#guess-btn');
  const ready = !!game.pickedClub && !game.over;
  btn.disabled = game.over;
  btn.classList.toggle('ready', ready);
  btn.innerHTML = ready
    ? `<span>${t('lockIn')}<span class="lock-club">: ${clubName(game.pickedClub)}</span></span>`
    : t('readyToGuess');
}

// Small "Ready to guess?" pill by default; the full panel opens on click
// and closes again if you move away before picking anything.
function setPanelOpen(open) {
  $('#guess-panel').classList.toggle('collapsed', !open);
  $('#guess-mini').setAttribute('aria-expanded', String(open));
}
function renderMiniFlags() {
  $('#mini-flags').innerHTML = LEAGUES.map((l) => flagSvg(l.flag, 30)).join('');
}

// ---------- HUD ----------
// ---------- live score: 5 round dots, correct count, points ----------
const CHECK = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5 L5 9 L10 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
let lastScore = { correct: 0, total: 0 };
function bump(el) {
  el.classList.remove('bump');
  void el.offsetWidth; // restart the animation
  el.classList.add('bump');
}
function renderScorebug() {
  const dots = [];
  for (let i = 0; i < ROUNDS; i++) {
    const h = game.history[i];
    if (h) dots.push(h.result === 'correct' ? `<i class="sb-dot ok">${CHECK}</i>` : `<i class="sb-dot miss">${CROSS}</i>`);
    else if (i === game.round - 1 && !game.over) dots.push('<i class="sb-dot now"></i>');
    else dots.push('<i class="sb-dot"></i>');
  }
  const rounds = $('#sb-rounds');
  rounds.innerHTML = dots.join('');
  rounds.setAttribute('aria-label', t('roundsAria', { r: Math.max(game.round, 1), n: ROUNDS, c: game.correct }));
  $('#correct-chip').textContent = t('correctChip', { c: game.correct, n: ROUNDS });
  $('#total-chip').textContent = t('pts', { n: num(game.total) });
  if (game.correct !== lastScore.correct) bump($('#correct-chip'));
  if (game.total !== lastScore.total) bump($('#total-chip'));
  lastScore = { correct: game.correct, total: game.total };
}

function updateHud() {
  renderScorebug();
  $('#worth-chip').textContent = t('guessNow', { n: num(pointsAt(game.distance)) });
  $('#distance').textContent = t('fromStadium', { km: km(game.distance) });
  $('#walked').textContent = t('walked', { km: km(game.walked) });
  renderSegments(heatSegments(game.distance));
}

function setTrend(tr) {
  game.trend = tr;
  const el = $('#trend');
  el.className = `trend ${tr}`;
  el.textContent = tr === 'warmer' ? t('warmer') : tr === 'colder' ? t('colder') : '';
}

// ---------- direction hint ----------
const DIR_KEY = { 'straight ahead': 'dirAhead', 'to your right': 'dirRight', 'behind you': 'dirBehind', 'to your left': 'dirLeft' };
function updateHint() {
  const el = $('#hint');
  if (!game.hint || game.over || !panorama) return show(el, false);
  const pos = panorama.getPosition();
  if (!pos) return;
  const to = google.maps.geometry.spherical.computeHeading(pos, game.stadium);
  const { rel, words } = relativeDirection(to, panorama.getPov().heading);
  $('#hint-arrow').style.transform = `rotate(${rel}deg)`;
  $('#hint-text').textContent = t(DIR_KEY[words]);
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
  const tr = trend(game.prevDistance, d);
  setTrend(tr);
  game.coldStreak = nextColdStreak(game.coldStreak, tr);
  if (game.coldStreak >= HINT_AFTER_COLD) game.hint = true;
  if (tr === 'warmer') game.hint = false; // back on track: hint goes away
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

  let prepared = null;
  let attempts = 0;
  // Try this round's club; if it has no walkable Street View 1 km out, try another club.
  while (!prepared && game.clubs.length && attempts < 8) {
    attempts += 1;
    const club = game.clubs.shift();
    $('#loading-text').textContent = attempts === 1 ? t('loadingFirst') : t('loadingMore', { n: attempts });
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
      toast(t('noStreetFirst'), 8000);
      return;
    }
    toast(t('noStreetNext'), 8000);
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

const VERDICT_KEY = { correct: 'verdictCorrect', country: 'verdictCountry', wrong: 'verdictWrong', arrived: 'verdictArrived' };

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
  if (result === 'correct') game.correct += 1;
  game.history.push({ club: game.club, guess, result, points, distance: game.distance, walked: game.walked });

  $('#result-verdict').textContent = t(VERDICT_KEY[result]);
  $('#result-verdict').className = `verdict ${result}`;
  $('#result-club').textContent = clubName(game.club);
  $('#result-detail').textContent = reason === 'arrived'
    ? t('detailArrived', { walked: km(game.walked) })
    : t('detailGuess', { club: clubName(guess), km: km(game.distance), walked: km(game.walked) });
  $('#result-points').textContent = `+${num(points)}`;
  $('#result-total').textContent = `${t('ptsTotal', { n: num(game.total) })} · ${t('liveScore', { c: game.correct, r: game.history.length })}`;
  $('#next-btn').textContent = game.round >= ROUNDS ? t('seeFullTime') : t('nextRound');
  renderStadiumInfo(game.club);
  show($('#result'), true);
  drawResultMap();
  showStadiumView();
  updateHud();
}

// ---------- stadium reveal ----------
function stadiumLabel(club) {
  const he = getLang() === 'he' ? STADIUM_INFO[club.stadium]?.he : null;
  return { name: he?.name || club.stadium, city: he?.city || club.city };
}

function renderStadiumInfo(club) {
  const info = STADIUM_INFO[club.stadium];
  const he = getLang() === 'he' ? info?.he : null;
  const { name, city } = stadiumLabel(club);
  $('#stadium-name').textContent = `${name}, ${city}`;
  const chips = [];
  if (info?.opened) chips.push(t('opened', { year: info.opened }));
  if (info?.seats) chips.push(t(info.approx ? 'seatsAbout' : 'seats', { n: num(info.seats) }));
  $('#stadium-chips').innerHTML = chips.map((c) => `<span>${c}</span>`).join('');
  const facts = he?.facts || info?.facts || [];
  $('#stadium-facts').innerHTML = facts.map((f) => `<li>${f}</li>`).join('');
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
  L.circleMarker(start, { radius: 8, color: '#FFFFFF', weight: 3, fillColor: '#111111', fillOpacity: 1 })
    .bindTooltip(t('mapStart'), { permanent: true, direction: 'top' }).addTo(leafletMap);
  L.circleMarker(here, { radius: 9, color: '#FFFFFF', weight: 3, fillColor: '#FF922B', fillOpacity: 1 })
    .bindTooltip(game.history.at(-1).result === 'arrived' ? t('mapArrived') : t('mapGuess'), { permanent: true, direction: 'top' }).addTo(leafletMap);
  L.circleMarker(stadium, { radius: 11, color: '#111111', weight: 3, fillColor: '#7FB069', fillOpacity: 1 })
    .bindTooltip(stadiumLabel(game.club).name, { permanent: true, direction: 'bottom' }).addTo(leafletMap);
  resultBounds = L.latLngBounds([start, here, stadium]).pad(0.25);
  leafletMap.fitBounds(resultBounds);
  setTimeout(refitResultMap, 50);
}

const SUM_KEY = { correct: 'sumCorrect', country: 'sumCountry', arrived: 'sumArrived', wrong: 'sumWrong' };
function showSummary() {
  show($('#result'), false);
  $('#summary-total').textContent = t('points', { n: num(game.total) });
  $('#summary-sub').textContent = t('summarySub', { c: game.correct, n: game.history.length || ROUNDS });
  $('#summary-dots').innerHTML = game.history.map((h) =>
    (h.result === 'correct' ? `<i class="sb-dot ok">${CHECK}</i>` : `<i class="sb-dot miss">${CROSS}</i>`)).join('');
  $('#summary-list').innerHTML = game.history.map((h) => `
    <li><b>${clubName(h.club)}</b><span>${t(SUM_KEY[h.result] || 'sumWrong')} · ${t('kmOut', { km: km(h.distance) })}</span><em>+${num(h.points)}</em></li>`).join('');
  resetSaveForm();
  show($('#summary'), true);
}

// ---------- shared leaderboard ----------
function resetSaveForm() {
  if (!leaderboardOn()) return;
  game.saved = false;
  $('#nick-input').value = savedNickname();
  $('#nick-input').disabled = false;
  $('#save-btn').disabled = false;
  $('#save-status').textContent = '';
  $('#save-status').className = 'save-status';
}

async function saveScore(e) {
  e.preventDefault();
  if (game.saved) return;
  const nickname = cleanNickname($('#nick-input').value);
  const status = $('#save-status');
  if (!nickname) {
    status.textContent = t('nickNeeded');
    status.className = 'save-status error';
    $('#nick-input').focus();
    return;
  }
  $('#save-btn').disabled = true;
  status.textContent = t('saving');
  status.className = 'save-status';
  try {
    await submitScore({
      nickname, points: game.total, correct: game.correct, rounds: game.history.length, league: country,
    });
    game.saved = true;
    $('#nick-input').disabled = true;
    let rank = null;
    try { rank = await rankFor(game.total, 'today'); } catch { rank = null; }
    status.textContent = rank ? t('saved', { rank: num(rank) }) : t('savedNoRank');
    status.className = 'save-status ok';
  } catch {
    $('#save-btn').disabled = false;
    status.textContent = t('saveError');
    status.className = 'save-status error';
  }
}

let boardPeriod = 'today';
async function openBoard(period = boardPeriod) {
  boardPeriod = period;
  openModal('#board');
  document.querySelectorAll('.board-tabs [data-period]').forEach((b) =>
    b.setAttribute('aria-selected', String(b.dataset.period === period)));
  const list = $('#board-list');
  const status = $('#board-status');
  list.innerHTML = '';
  status.textContent = t('boardLoading');
  try {
    const rows = await fetchTop(period, 20);
    if (period !== boardPeriod) return; // another tab was picked meanwhile
    const me = playerId();
    list.innerHTML = rows.map((r, i) => {
      const mine = r.player_id === me;
      const name = String(r.nickname).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
      return `<li class="${mine ? 'mine' : ''}${i < 3 ? ' top' : ''}">
        <span class="b-rank">${i + 1}</span>
        <span class="b-name"><bdi>${name}</bdi>${mine ? ` <small>· ${t('you')}</small>` : ''}</span>
        <span class="b-correct">${t('correctOf', { c: r.correct, n: r.rounds })}</span>
        <span class="b-points">${num(r.points)}</span>
      </li>`;
    }).join('');
    status.textContent = rows.length ? '' : t('boardEmpty');
  } catch {
    status.textContent = t('boardError');
  }
}

async function newGame() {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || localStorage.getItem(KEY_STORE);
  if (!key) return openModal('#keygate');

  show($('#home'), false);
  show($('#game'), true);
  show($('#summary'), false);
  show($('#loading'), true);
  $('#loading-text').textContent = t('loadingPub');
  try {
    google = await loadGoogleMaps(key, getLang());
  } catch (err) {
    show($('#loading'), false);
    toast(err.message);
    return;
  }
  // The whole club list, shuffled: rounds take clubs from the front and skip
  // any club with no walkable Street View 1 km out.
  renderMiniFlags();
  Object.assign(game, { clubs: pickClubs(CLUBS, CLUBS.length), round: 0, total: 0, correct: 0, history: [] });
  lastScore = { correct: 0, total: 0 };
  await startRound();
}

// ---------- events ----------
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-action]')?.dataset.action;
  if (action === 'play') kickOff();
  if (action === 'howto') openModal('#howto');
  if (action === 'leaderboard') openBoard();
  const period = e.target.closest('.board-tabs [data-period]')?.dataset.period;
  if (period) openBoard(period);
  if (e.target.closest('[data-close]')) closeModals();
  const league = e.target.closest('[data-league]')?.dataset.league;
  if (league) renderTeams(league);
  const club = e.target.closest('[data-club]')?.dataset.club;
  if (club) pickTeam(club);
});

$('#lang-btn').addEventListener('click', () => applyLang(getLang() === 'he' ? 'en' : 'he'));
$('#country-select').addEventListener('change', (e) => setCountry(e.target.value));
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
  toast(t('keyRejected'), 12000);
});

$('#save-form').addEventListener('submit', saveScore);
if (!leaderboardOn()) document.querySelectorAll('.lb-only').forEach((el) => el.classList.add('hidden'));

setCountry(savedCountry());
applyLang(initialLang());
renderSegments(1);
