# matchdaywalk.com

Play at https://matchdaywalk.com

A football geo-guessing game. Every round starts about **1 km from a stadium**, on foot, in Google Street View. Walk toward the ground, read the graffiti, fan shops and scarves, and name the club before you get there. The earlier you guess, the more points.

**Classic mode only** for now: 5 stadiums per game – rounds 1–3 from the top flight starting 1 km out, rounds 4–5 from the second division starting 500 m out. Players pick one or more countries on the home page: Israel, England, Spain, Italy, Germany, France, Argentina (top flights for 2026/27; Argentina's 2026 season). The list is `PLAYABLE` in `src/data/clubs.js`. Every stadium has facts in English and Hebrew (`src/data/stadiums.js` and `src/data/facts/`). Stadium locations were checked against OpenStreetMap.

## Languages

English and Hebrew (right to left). The small button on the home page switches language; the choice is remembered in the browser, and Hebrew browsers start in Hebrew. All text lives in `src/i18n.js`; Hebrew club names are there too, and Hebrew stadium names and facts are in `src/data/stadiums.js`.

## Rules

- Right club: `1,000 × (distance left ÷ 1 km)`, at least 100, at most 1,000.
- Right country, wrong club: 150 (only when playing All countries).
- After 3 colder steps in a row, a hint arrow shows which way the stadium is, relative to where you're looking. It disappears once you're getting warmer again.
- Wrong country: 0. Reaching the stadium (within 200 m) without guessing: 0.
- Clubs that share a ground (San Siro, Olimpico, Bloomfield, Teddy, Sammy Ofer, Green Stadium) and PSG / Paris FC next door both count as right.

## How it works

- `src/data/clubs.js` – leagues, clubs, stadium coordinates. Edit this every summer.
- `src/logic.js` – scoring and rules (tested in `tests/`).
- `src/maps.js` – loads Google Maps, checks each stadium with the geocoder, and finds a Street View spot 0.8–1.2 km out on a random bearing.
- `src/main.js` – screens: home, game, result map (Leaflet + OpenStreetMap), full time.
- Street names and the address box are switched off in Street View so they don’t give the answer away. The Google logo and terms stay, as Google requires.

### Hand-picked start points

Add a Street View link to `HANDPICKED` in `src/data/clubs.js`:

```js
{ club: 'chelsea', url: 'https://www.google.com/maps/place/…/@51.48,-0.19,3a,75y,154.81h,80.74t/data=!3m7!1e1!3m5!1s<PANO_ID>!2e0…' }
```

The game reads the panorama ID, heading and pitch from the link.

## Run it

### On GitHub Pages (automatic)

1. Repo **Settings → Secrets and variables → Actions → New repository secret**: `GOOGLE_MAPS_API_KEY` = your key.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`. The **Actions** tab builds and deploys to `https://talgroder-coder.github.io/Stadiums/`.

### On your computer

```bash
npm install
cp .env.example .env.local   # then put your key in it
npm run dev                  # http://localhost:5173
npm test
```

If the site is built without a key, it asks for one on first play and keeps it in that browser only.

## Shared leaderboard (optional)

After Full Time, players type a name and save their score; everyone sees the
table (Today / This week / All time). It runs on a free Supabase project and
stays hidden until it's set up:

1. Create a project at supabase.com.
2. SQL Editor → New query → paste `supabase/schema.sql` → Run.
3. Project Settings → API: copy the Project URL and the public **anon** (or
   **publishable**) key.
4. Put them in `src/config.js` (or as repository secrets `SUPABASE_URL` and
   `SUPABASE_KEY`, which override the file), then push.

The table rejects impossible scores (more points than the right guesses allow)
and nobody can edit or delete scores with the public key. It's a casual
leaderboard: a determined player could still fake a believable score.

## Google Maps key

Enable **Maps JavaScript API** (and optionally **Geocoding API**) in Google Cloud, with billing on. Restrict the key to websites `https://talgroder-coder.github.io/*` and `http://localhost:5173/*`, and to those two APIs. Set a budget alert. A browser key is always visible in the page, so the website restriction is what protects it.

Street View costs: 5,000 free panorama loads a month, then about $14 per 1,000 (Google Maps Platform pricing, Dynamic Street View).

## Known limits

- Start points are found automatically, so sometimes the stadium or a club-named street is visible. Hand-picked starts fix this.
- Coordinates marked `check: true` in `clubs.js` should be verified.
