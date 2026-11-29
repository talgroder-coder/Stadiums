// Two languages: English and Hebrew (right to left).
// Static text in index.html uses data-i18n="key" (text) or data-i18n-html="key"
// (text with <b>), data-i18n-aria="key" for aria-label. Dynamic text uses t().

const STORE = 'rtts:lang';

const STRINGS = {
  en: {
    pageTitle: 'Road to the Stadium',
    brand: 'Road to the Stadium',
    howToPlay: 'How to play',
    langSwitch: 'עברית',
    langSwitchAria: 'החלפה לעברית',
    pubEyebrow: 'Matchday · the pub before kick-off',
    pubTitle: 'Ready to go to the match?',
    pubLead: 'Last sip. The ground is about <b>1 km</b> away. Walk there with the fans, read the streets – graffiti, scarves, fan shops – and name the club before you see the stadium.',
    countryLabel: 'Where are you drinking tonight?',
    allCountries: 'All countries',
    kickoff: 'Finish the pint & go',
    tonightOne: 'Tonight: clubs from {country} · {league}',
    tonightMany: 'Tonight: clubs from {countries}',
    pubArt: 'A pint of beer and an orange and white scarf on a pub counter, floodlights glowing through the window',
    chalkAria: 'Tonight’s fixtures',
    chalkTitle: 'Tonight',
    chalk1: '5 matches, 5 grounds',
    chalk2: 'Start 1 km out',
    chalk3: 'Guess early = more points',

    game: 'Game',
    streetView: 'Street View',
    fromStadium: '{km} from the stadium',
    warmer: 'WARMER',
    colder: 'COLDER',
    cold: 'Cold',
    hot: 'Hot',
    hintLabel: 'Hint:',
    hintPrefix: 'the stadium is',
    dirAhead: 'straight ahead',
    dirRight: 'to your right',
    dirBehind: 'behind you',
    dirLeft: 'to your left',
    round: 'Round {n}/{total}',
    pts: '{n} pts',
    guessNow: 'Guess now: {n}',
    readyToGuess: 'Ready to guess?',
    whichLeague: 'Which league is it?',
    pickClub: 'Pick a club',
    selected: 'Selected: {club}',
    backToLeagues: 'Back to leagues',
    minimise: 'Minimise guess panel',
    backToStart: 'Back to start',
    walked: 'Walked {km}',
    lockIn: 'Lock it in',
    km: 'km',

    loadingPub: 'Leaving the pub…',
    loadingFirst: 'Walking out with the fans… finding a street 1 km from the ground',
    loadingMore: 'Still looking for a good street… ({n})',
    noStreetFirst: 'Couldn’t find a walkable street near the stadiums just now. Press the button to try again.',
    noStreetNext: 'Couldn’t find a walkable street for the next round, so the game ends here.',
    keyRejected: 'Google rejected the API key. Check that Maps JavaScript API is enabled, billing is on, and this site is allowed in the key’s website restrictions.',

    resultView: 'Result view',
    tabStadium: 'The stadium',
    tabWalk: 'Your walk',
    stadiumViewAria: 'Street View of the stadium',
    walkMapAria: 'Map of your walk',
    noStadiumView: 'No Street View right at this ground, so here’s the map.',
    verdictCorrect: 'Correct',
    verdictCountry: 'Right country, wrong club',
    verdictWrong: 'Wrong club',
    verdictArrived: 'You reached the ground',
    detailGuess: 'You guessed {club} {km} from the ground, after walking {walked}.',
    detailArrived: 'You walked {walked} and arrived without guessing.',
    ptsTotal: 'pts · total {n}',
    correctChip: '{c}/{n} correct',
    roundsAria: 'Round {r} of {n}: {c} correct so far',
    liveScore: '{c}/{r} correct so far',
    summarySub: 'You named {c} of {n} stadiums correctly',
    opened: 'Opened {year}',
    seats: '{n} seats',
    seatsAbout: 'about {n} seats',
    nextRound: 'Next round',
    seeFullTime: 'See full time',
    mapStart: 'Start · 1 km out',
    mapGuess: 'You guessed here',
    mapArrived: 'You arrived',

    fullTime: 'Full time',
    points: '{n} points',
    sumCorrect: 'Correct',
    sumCountry: 'Right country',
    sumArrived: 'Reached the ground',
    sumWrong: 'Wrong',
    kmOut: '{km} out',
    playAgain: 'Play again',
    home: 'Home',

    rulesTitle: 'How to play',
    rule1: 'Every round starts about <b>1 km</b> from a football stadium. You can’t see it yet.',
    rule2: 'Walk with the arrows on the street, or tap where you want to go.',
    rule3: 'The meter at the top says <b>warmer</b> or <b>colder</b> after every step.',
    rule4: 'Guess any time: press <b>Ready to guess?</b>, pick the club and lock it in.',
    rule5: 'Right club: up to <b>1,000</b> points. The closer you are, the fewer points (at least 100).',
    rule6: 'Reach the stadium without guessing and the round is over with 0 points.',
    rule7: 'Clubs that share a ground (Bloomfield, San Siro, Olimpico…) both count as right.',
    rule9: 'Playing <b>All countries</b>? Right country but wrong club still gets <b>150</b>.',
    rule8: 'Going the wrong way? After 3 colder steps in a row you get a hint arrow pointing to the stadium.',
    gotIt: 'Got it',
    keyTitle: 'Google Maps key needed',
    keyText: 'This copy of the game was built without a key. Paste a Google Maps JavaScript API key to play. It stays in this browser only.',
    keyLabel: 'API key',
    keySave: 'Save and play',
    cancel: 'Cancel',

    leaderboard: 'Leaderboard',
    boardTitle: 'Leaderboard',
    today: 'Today',
    thisWeek: 'This week',
    allTime: 'All time',
    nickLabel: 'Your name for the leaderboard',
    saveScore: 'Save my score',
    saving: 'Saving…',
    saved: 'Saved! You’re #{rank} today.',
    savedNoRank: 'Saved!',
    saveError: 'Couldn’t save right now. Try again.',
    nickNeeded: 'Type a name first.',
    boardLoading: 'Loading…',
    boardEmpty: 'No scores here yet. Be the first!',
    boardError: 'Couldn’t load the leaderboard.',
    you: 'you',
    close: 'Close',
    correctOf: '{c}/{n}',
  },

  he: {
    pageTitle: 'הדרך לאצטדיון',
    brand: 'הדרך לאצטדיון',
    howToPlay: 'איך משחקים',
    langSwitch: 'English',
    langSwitchAria: 'Switch to English',
    pubEyebrow: 'יום משחק · בפאב לפני השריקה',
    pubTitle: 'מוכן ללכת למשחק?',
    countryLabel: 'איפה שותים הערב?',
    allCountries: 'כל המדינות',
    pubLead: 'צ׳ייסר אחרון, והמשחק תכף מתחיל. צא לרחוב – האצטדיון במרחק כ־<b>1 ק״מ</b> – ותגלה לאיזה מגרש אתה הולך היום. תקרא את השכונה: גרפיטי, צעיפים, חנויות אוהדים. חושב שפיצחת? תבחר את הקבוצה שזה הבית שלה. ככל שתנחש מוקדם יותר, תקבל יותר נקודות.',
    kickoff: 'יוצאים למשחק!',
    tonightOne: 'הערב: קבוצות מ{league}',
    tonightMany: 'הערב: קבוצות מ{countries}',
    pubArt: 'כוס בירה וצעיף כתום־לבן על הבר, ואורות אצטדיון דולקים מבעד לחלון',
    chalkAria: 'המשחקים של הערב',
    chalkTitle: 'הערב',
    chalk1: '5 משחקים, 5 אצטדיונים',
    chalk2: 'יוצאים 1 ק״מ מהאצטדיון',
    chalk3: 'ניחוש מוקדם = יותר נקודות',

    game: 'משחק',
    streetView: 'תצוגת רחוב',
    fromStadium: '{km} מהאצטדיון',
    warmer: 'חם יותר',
    colder: 'קר יותר',
    cold: 'קר',
    hot: 'חם',
    hintLabel: 'רמז:',
    hintPrefix: 'האצטדיון',
    dirAhead: 'ממש לפניך',
    dirRight: 'מימינך',
    dirBehind: 'מאחוריך',
    dirLeft: 'משמאלך',
    round: 'סיבוב {n}/{total}',
    pts: '{n} נק׳',
    guessNow: 'ניחוש: {n}',
    readyToGuess: 'מוכן לנחש?',
    whichLeague: 'מאיזו ליגה?',
    pickClub: 'בחר קבוצה',
    selected: 'נבחרה: {club}',
    backToLeagues: 'חזרה לליגות',
    minimise: 'סגירת חלון הניחוש',
    backToStart: 'חזרה לנקודת ההתחלה',
    walked: 'הלכת {km}',
    lockIn: 'זה הניחוש',
    km: 'ק״מ',

    loadingPub: 'יוצאים מהפאב…',
    loadingFirst: 'הולכים עם האוהדים… מחפשים רחוב 1 ק״מ מהאצטדיון',
    loadingMore: 'עדיין מחפשים רחוב טוב… ({n})',
    noStreetFirst: 'לא מצאנו כרגע רחוב להליכה ליד האצטדיונים. לחץ שוב על הכפתור כדי לנסות.',
    noStreetNext: 'לא מצאנו רחוב להליכה לסיבוב הבא, אז המשחק נגמר כאן.',
    keyRejected: 'Google דחה את מפתח ה־API. בדוק ש־Maps JavaScript API מופעל, שהחיוב פעיל ושהאתר מופיע בהגבלות המפתח.',

    resultView: 'תצוגת תוצאה',
    tabStadium: 'האצטדיון',
    tabWalk: 'המסלול שלך',
    stadiumViewAria: 'תצוגת רחוב של האצטדיון',
    walkMapAria: 'מפת המסלול שלך',
    noStadiumView: 'אין תצוגת רחוב ליד האצטדיון הזה, אז הנה המפה.',
    verdictCorrect: 'נכון!',
    verdictCountry: 'המדינה נכונה, הקבוצה לא',
    verdictWrong: 'לא הקבוצה הזאת',
    verdictArrived: 'הגעת לאצטדיון',
    detailGuess: 'ניחשת {club} במרחק {km} מהאצטדיון, אחרי {walked} הליכה.',
    detailArrived: 'הלכת {walked} והגעת בלי לנחש.',
    ptsTotal: 'נק׳ · סה״כ {n}',
    correctChip: '{c}/{n} נכונים',
    roundsAria: 'סיבוב {r} מתוך {n}: {c} נכונים עד עכשיו',
    liveScore: '{c}/{r} נכונים עד עכשיו',
    summarySub: 'זיהית נכון {c} מתוך {n} אצטדיונים',
    opened: 'נפתח ב־{year}',
    seats: '{n} מושבים',
    seatsAbout: 'כ־{n} מושבים',
    nextRound: 'לסיבוב הבא',
    seeFullTime: 'לתוצאה הסופית',
    mapStart: 'התחלה · 1 ק״מ',
    mapGuess: 'כאן ניחשת',
    mapArrived: 'כאן הגעת',

    fullTime: 'שריקת סיום',
    points: '{n} נקודות',
    sumCorrect: 'נכון',
    sumCountry: 'המדינה נכונה',
    sumArrived: 'הגעת לאצטדיון',
    sumWrong: 'לא נכון',
    kmOut: '{km} מהאצטדיון',
    playAgain: 'עוד משחק',
    home: 'חזרה לפאב',

    rulesTitle: 'איך משחקים',
    rule1: 'כל סיבוב מתחיל בערך <b>1 ק״מ</b> מאצטדיון כדורגל. עדיין אי אפשר לראות אותו.',
    rule2: 'הולכים עם החיצים שעל הכביש, או לוחצים על המקום שרוצים להגיע אליו.',
    rule3: 'המד למעלה אומר <b>חם יותר</b> או <b>קר יותר</b> אחרי כל צעד.',
    rule4: 'אפשר לנחש בכל רגע: לוחצים על <b>מוכן לנחש?</b>, בוחרים קבוצה ונועלים.',
    rule5: 'קבוצה נכונה: עד <b>1,000</b> נקודות. ככל שמתקרבים, הניחוש שווה פחות (לפחות 100).',
    rule6: 'מי שמגיע לאצטדיון בלי לנחש מסיים את הסיבוב עם 0 נקודות.',
    rule7: 'קבוצות שחולקות אצטדיון (בלומפילד, סן סירו, האולימפיקו…) – שתיהן נחשבות תשובה נכונה.',
    rule9: 'משחקים ב<b>כל המדינות</b>? מדינה נכונה וקבוצה לא נכונה עדיין שווה <b>150</b>.',
    rule8: 'הולכים לכיוון הלא נכון? אחרי 3 צעדים "קר יותר" ברצף מופיע חץ רמז לכיוון האצטדיון.',
    gotIt: 'הבנתי',
    keyTitle: 'צריך מפתח Google Maps',
    keyText: 'הגרסה הזאת של המשחק נבנתה בלי מפתח. הדבק מפתח Google Maps JavaScript API כדי לשחק. הוא נשמר רק בדפדפן הזה.',
    keyLabel: 'מפתח API',
    keySave: 'לשמור ולשחק',
    cancel: 'ביטול',

    leaderboard: 'טבלת המובילים',
    boardTitle: 'טבלת המובילים',
    today: 'היום',
    thisWeek: 'השבוע',
    allTime: 'כל הזמנים',
    nickLabel: 'השם שלך בטבלה',
    saveScore: 'לשמור את התוצאה',
    saving: 'שומרים…',
    saved: 'נשמר! אתה במקום {rank} היום.',
    savedNoRank: 'נשמר!',
    saveError: 'לא הצלחנו לשמור כרגע. נסה שוב.',
    nickNeeded: 'קודם תכתוב שם.',
    boardLoading: 'טוען…',
    boardEmpty: 'עוד אין כאן תוצאות. תהיה הראשון!',
    boardError: 'לא הצלחנו לטעון את הטבלה.',
    you: 'אתה',
    close: 'סגירה',
    correctOf: '{c}/{n}',
  },
};

// Hebrew names for leagues, countries and clubs (English comes from clubs.js).
const LEAGUE_HE = {
  en: ['אנגליה', 'פרמייר ליג'], es: ['ספרד', 'לה ליגה'], it: ['איטליה', 'סרייה A'],
  de: ['גרמניה', 'בונדסליגה'], fr: ['צרפת', 'ליג 1'], il: ['ישראל', 'ליגת העל'],
  ar: ['ארגנטינה', 'הליגה המקצוענית'],
};
const CLUB_HE = {
  // Israel
  'maccabi-ta': 'מכבי תל אביב', 'hapoel-ta': 'הפועל תל אביב', 'hapoel-bs': 'הפועל באר שבע',
  beitar: 'בית״ר ירושלים', 'hapoel-jlm': 'הפועל ירושלים', 'maccabi-haifa': 'מכבי חיפה',
  'hapoel-haifa': 'הפועל חיפה', netanya: 'מכבי נתניה', sakhnin: 'בני סכנין',
  'kiryat-shmona': 'עירוני קריית שמונה', tiberias: 'עירוני טבריה',
  'hapoel-pt': 'הפועל פתח תקווה', 'maccabi-pt': 'מכבי פתח תקווה', 'hapoel-rg': 'הפועל רמת גן',
  reineh: 'מכבי בני ריינה', ashdod: 'מ.ס. אשדוד',
  // England
  arsenal: 'ארסנל', 'aston-villa': 'אסטון וילה', bournemouth: 'בורנמות׳', brentford: 'ברנטפורד',
  brighton: 'ברייטון', chelsea: 'צ׳לסי', coventry: 'קובנטרי סיטי', 'crystal-palace': 'קריסטל פאלאס',
  everton: 'אברטון', fulham: 'פולהאם', hull: 'האל סיטי', ipswich: 'איפסוויץ׳ טאון', leeds: 'לידס יונייטד',
  liverpool: 'ליברפול', 'man-city': 'מנצ׳סטר סיטי', 'man-united': 'מנצ׳סטר יונייטד', newcastle: 'ניוקאסל',
  forest: 'נוטינגהאם פורסט', sunderland: 'סנדרלנד', tottenham: 'טוטנהאם',
  // Spain
  alaves: 'אלאבס', athletic: 'אתלטיק בילבאו', atletico: 'אתלטיקו מדריד', barcelona: 'ברצלונה',
  celta: 'סלטה ויגו', deportivo: 'דפורטיבו לה קורוניה', elche: 'אלצ׳ה', espanyol: 'אספניול', getafe: 'חטאפה',
  levante: 'לבאנטה', malaga: 'מלאגה', osasuna: 'אוסאסונה', racing: 'ראסינג סנטנדר', rayo: 'ראיו ויאקאנו',
  betis: 'בטיס', 'real-madrid': 'ריאל מדריד', 'real-sociedad': 'ריאל סוסיאדד', sevilla: 'סביליה',
  valencia: 'ולנסיה', villarreal: 'ויאריאל',
  // Italy
  atalanta: 'אטאלנטה', bologna: 'בולוניה', cagliari: 'קליארי', como: 'קומו', fiorentina: 'פיורנטינה',
  frosinone: 'פרוזינונה', genoa: 'ג׳נואה', inter: 'אינטר', juventus: 'יובנטוס', lazio: 'לאציו', lecce: 'לצ׳ה',
  milan: 'מילאן', monza: 'מונצה', napoli: 'נאפולי', parma: 'פארמה', roma: 'רומא', sassuolo: 'סאסואולו',
  torino: 'טורינו', udinese: 'אודינזה', venezia: 'ונציה',
  // Germany
  bayern: 'באיירן מינכן', leverkusen: 'באייר לברקוזן', frankfurt: 'איינטרכט פרנקפורט', dortmund: 'בורוסיה דורטמונד',
  elversberg: 'אלברסברג', freiburg: 'פרייבורג', mainz: 'מיינץ', leipzig: 'לייפציג', werder: 'ורדר ברמן',
  stuttgart: 'שטוטגרט', gladbach: 'מנשנגלדבאך', augsburg: 'אאוגסבורג', union: 'אוניון ברלין',
  hoffenheim: 'הופנהיים', koln: 'קלן', hamburg: 'המבורג', paderborn: 'פאדרבורן', schalke: 'שאלקה 04',
  // Argentina
  aldosivi: 'אלדוסיבי', argentinos: 'ארחנטינוס ג׳וניורס', 'atl-tucuman': 'אתלטיקו טוקומן', banfield: 'באנפילד',
  barracas: 'בארקאס סנטרל', belgrano: 'בלגרנו', boca: 'בוקה ג׳וניורס', 'central-cordoba': 'סנטרל קורדובה',
  defensa: 'דפנסה אי חוסטיסיה', riestra: 'דפורטיבו ריאסטרה', estudiantes: 'אסטודיאנטס דה לה פלטה',
  'estudiantes-rc': 'אסטודיאנטס דה ריו קוארטו', gimnasia: 'חימנסיה לה פלטה', 'gimnasia-mza': 'חימנסיה מנדוסה',
  huracan: 'אורקן', independiente: 'אינדפנדיינטה', 'ind-rivadavia': 'אינדפנדיינטה ריבדאביה', instituto: 'אינסטיטוטו',
  lanus: 'לאנוס', newells: 'ניואלס אולד בויז', platense: 'פלטנסה', 'racing-club': 'ראסינג קלוב',
  river: 'ריבר פלייט', 'rosario-central': 'רוסאריו סנטרל', 'san-lorenzo': 'סן לורנסו', sarmiento: 'סרמיינטו',
  talleres: 'טאז׳רס', tigre: 'טיגרה', 'union-sf': 'אוניון סנטה פה', velez: 'ולס סרספילד',
  // France
  psg: 'פריז סן ז׳רמן', 'paris-fc': 'פריז FC', marseille: 'מרסיי', monaco: 'מונאקו', nice: 'ניס', lille: 'ליל',
  lyon: 'ליון', strasbourg: 'שטרסבורג', lens: 'לאנס', rennes: 'רן', nantes: 'נאנט',
};

let lang = 'en';

export function getLang() { return lang; }

export function t(key, vars = {}) {
  const s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}

export const num = (n) => n.toLocaleString(lang === 'he' ? 'he-IL' : 'en-US');
export const km = (m) => `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} ${t('km')}`;
export const clubName = (c) => (lang === 'he' && CLUB_HE[c.id]) || c.name;
export const countryName = (l) => (lang === 'he' && LEAGUE_HE[l.id]?.[0]) || l.country;
export const leagueName = (l) => (lang === 'he' && LEAGUE_HE[l.id]?.[1]) || l.name;

/** Pick the starting language: saved choice, else the browser's language. */
export function initialLang() {
  try {
    const saved = localStorage.getItem(STORE);
    if (saved === 'he' || saved === 'en') return saved;
  } catch { /* private mode */ }
  return (navigator.language || '').toLowerCase().startsWith('he') ? 'he' : 'en';
}

/** Switch language: direction, page title and every data-i18n element. */
export function setLang(next) {
  lang = next === 'he' ? 'he' : 'en';
  try { localStorage.setItem(STORE, lang); } catch { /* private mode */ }
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.title = t('pageTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
}

export const _test = { STRINGS, CLUB_HE, LEAGUE_HE };
