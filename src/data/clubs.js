// Leagues and clubs for Classic mode (2025/26 top flights).
// Update the club lists every summer (promotion / relegation).
//
// lat/lng = the stadium (approximate). The game also asks Google's geocoder
// for "<stadium>, <city>" and uses that result when it is within 3 km of these
// numbers. `check: true` marks coordinates that should be verified by hand.
// `group` = clubs that share a ground (or play next door): any of them counts
// as a correct answer, and the game never picks two of them in one game.

// Leagues the game uses right now. Start with Israel only; add 'en', 'es',
// 'it', 'de', 'fr' back to play the other leagues.
export const ACTIVE_LEAGUES = ['il'];

export const LEAGUES = [
  { id: 'en', country: 'England', name: 'Premier League', flag: 'en' },
  { id: 'es', country: 'Spain', name: 'La Liga', flag: 'es' },
  { id: 'it', country: 'Italy', name: 'Serie A', flag: 'it' },
  { id: 'de', country: 'Germany', name: 'Bundesliga', flag: 'de' },
  { id: 'fr', country: 'France', name: 'Ligue 1', flag: 'fr' },
  { id: 'il', country: 'Israel', name: 'Ligat HaAl', flag: 'il' },
];

const c = (league, id, name, stadium, city, lat, lng, extra = {}) => ({ league, id, name, stadium, city, lat, lng, ...extra });

export const CLUBS = [
  // England
  c('en', 'arsenal', 'Arsenal', 'Emirates Stadium', 'London', 51.5549, -0.1084),
  c('en', 'aston-villa', 'Aston Villa', 'Villa Park', 'Birmingham', 52.5092, -1.8848),
  c('en', 'bournemouth', 'Bournemouth', 'Vitality Stadium', 'Bournemouth', 50.7352, -1.8383),
  c('en', 'brentford', 'Brentford', 'Gtech Community Stadium', 'London', 51.4907, -0.2886),
  c('en', 'brighton', 'Brighton', 'American Express Stadium', 'Brighton', 50.8616, -0.0837),
  c('en', 'burnley', 'Burnley', 'Turf Moor', 'Burnley', 53.7890, -2.2302),
  c('en', 'chelsea', 'Chelsea', 'Stamford Bridge', 'London', 51.4817, -0.1909),
  c('en', 'crystal-palace', 'Crystal Palace', 'Selhurst Park', 'London', 51.3983, -0.0855),
  c('en', 'everton', 'Everton', 'Hill Dickinson Stadium', 'Liverpool', 53.4244, -3.0007),
  c('en', 'fulham', 'Fulham', 'Craven Cottage', 'London', 51.4749, -0.2217),
  c('en', 'leeds', 'Leeds United', 'Elland Road', 'Leeds', 53.7778, -1.5722),
  c('en', 'liverpool', 'Liverpool', 'Anfield', 'Liverpool', 53.4308, -2.9608),
  c('en', 'man-city', 'Man City', 'Etihad Stadium', 'Manchester', 53.4831, -2.2004),
  c('en', 'man-united', 'Man United', 'Old Trafford', 'Manchester', 53.4631, -2.2913),
  c('en', 'newcastle', 'Newcastle', "St James' Park", 'Newcastle upon Tyne', 54.9756, -1.6217),
  c('en', 'forest', 'Nottingham Forest', 'City Ground', 'Nottingham', 52.9400, -1.1328),
  c('en', 'sunderland', 'Sunderland', 'Stadium of Light', 'Sunderland', 54.9146, -1.3884),
  c('en', 'tottenham', 'Tottenham', 'Tottenham Hotspur Stadium', 'London', 51.6043, -0.0664),
  c('en', 'west-ham', 'West Ham', 'London Stadium', 'London', 51.5387, -0.0166),
  c('en', 'wolves', 'Wolves', 'Molineux Stadium', 'Wolverhampton', 52.5902, -2.1304),

  // Spain
  c('es', 'alaves', 'Alavés', 'Mendizorrotza', 'Vitoria-Gasteiz', 42.8370, -2.6880),
  c('es', 'athletic', 'Athletic Club', 'San Mamés', 'Bilbao', 43.2641, -2.9494),
  c('es', 'atletico', 'Atlético Madrid', 'Riyadh Air Metropolitano', 'Madrid', 40.4362, -3.5995),
  c('es', 'barcelona', 'Barcelona', 'Spotify Camp Nou', 'Barcelona', 41.3809, 2.1228),
  c('es', 'celta', 'Celta Vigo', 'Abanca-Balaídos', 'Vigo', 42.2119, -8.7398),
  c('es', 'elche', 'Elche', 'Estadio Manuel Martínez Valero', 'Elche', 38.2671, -0.6634),
  c('es', 'espanyol', 'Espanyol', 'RCDE Stadium', 'Cornellà de Llobregat', 41.3479, 2.0757),
  c('es', 'getafe', 'Getafe', 'Coliseum', 'Getafe', 40.3257, -3.7148),
  c('es', 'girona', 'Girona', 'Estadi Montilivi', 'Girona', 41.9612, 2.8286),
  c('es', 'levante', 'Levante', 'Estadi Ciutat de València', 'Valencia', 39.4947, -0.3644),
  c('es', 'mallorca', 'Mallorca', 'Estadi Mallorca Son Moix', 'Palma', 39.5900, 2.6300),
  c('es', 'osasuna', 'Osasuna', 'El Sadar', 'Pamplona', 42.7966, -1.6370),
  c('es', 'rayo', 'Rayo Vallecano', 'Estadio de Vallecas', 'Madrid', 40.3919, -3.6587),
  c('es', 'betis', 'Real Betis', 'Estadio Benito Villamarín', 'Seville', 37.3565, -5.9817),
  c('es', 'real-madrid', 'Real Madrid', 'Santiago Bernabéu', 'Madrid', 40.4531, -3.6883),
  c('es', 'oviedo', 'Real Oviedo', 'Estadio Carlos Tartiere', 'Oviedo', 43.3609, -5.8701),
  c('es', 'real-sociedad', 'Real Sociedad', 'Reale Arena', 'San Sebastián', 43.3014, -1.9737),
  c('es', 'sevilla', 'Sevilla', 'Ramón Sánchez-Pizjuán', 'Seville', 37.3840, -5.9706),
  c('es', 'valencia', 'Valencia', 'Mestalla', 'Valencia', 39.4746, -0.3583),
  c('es', 'villarreal', 'Villarreal', 'Estadio de la Cerámica', 'Villarreal', 39.9441, -0.1035),

  // Italy
  c('it', 'atalanta', 'Atalanta', 'Gewiss Stadium', 'Bergamo', 45.7089, 9.6808),
  c('it', 'bologna', 'Bologna', "Stadio Renato Dall'Ara", 'Bologna', 44.4925, 11.3097),
  c('it', 'cagliari', 'Cagliari', 'Unipol Domus', 'Cagliari', 39.1999, 9.1376),
  c('it', 'como', 'Como', 'Stadio Giuseppe Sinigaglia', 'Como', 45.8139, 9.0722),
  c('it', 'cremonese', 'Cremonese', 'Stadio Giovanni Zini', 'Cremona', 45.1414, 10.0123, { check: true }),
  c('it', 'fiorentina', 'Fiorentina', 'Stadio Artemio Franchi', 'Florence', 43.7809, 11.2822),
  c('it', 'genoa', 'Genoa', 'Stadio Luigi Ferraris', 'Genoa', 44.4164, 8.9525),
  c('it', 'inter', 'Inter', 'San Siro', 'Milan', 45.4781, 9.1240, { group: 'san-siro' }),
  c('it', 'juventus', 'Juventus', 'Allianz Stadium', 'Turin', 45.1096, 7.6413),
  c('it', 'lazio', 'Lazio', 'Stadio Olimpico', 'Rome', 41.9341, 12.4547, { group: 'olimpico-rome' }),
  c('it', 'lecce', 'Lecce', 'Stadio Via del Mare', 'Lecce', 40.3653, 18.2087),
  c('it', 'milan', 'Milan', 'San Siro', 'Milan', 45.4781, 9.1240, { group: 'san-siro' }),
  c('it', 'napoli', 'Napoli', 'Stadio Diego Armando Maradona', 'Naples', 40.8280, 14.1931),
  c('it', 'parma', 'Parma', 'Stadio Ennio Tardini', 'Parma', 44.7949, 10.3384),
  c('it', 'pisa', 'Pisa', 'Arena Garibaldi', 'Pisa', 43.7192, 10.3994),
  c('it', 'roma', 'Roma', 'Stadio Olimpico', 'Rome', 41.9341, 12.4547, { group: 'olimpico-rome' }),
  c('it', 'sassuolo', 'Sassuolo', 'Mapei Stadium', 'Reggio Emilia', 44.7148, 10.6493),
  c('it', 'torino', 'Torino', 'Stadio Olimpico Grande Torino', 'Turin', 45.0418, 7.6500),
  c('it', 'udinese', 'Udinese', 'Bluenergy Stadium', 'Udine', 46.0816, 13.2003),
  c('it', 'verona', 'Verona', 'Stadio Marcantonio Bentegodi', 'Verona', 45.4354, 10.9686),

  // Germany
  c('de', 'bayern', 'Bayern Munich', 'Allianz Arena', 'Munich', 48.2188, 11.6247),
  c('de', 'leverkusen', 'Leverkusen', 'BayArena', 'Leverkusen', 51.0383, 7.0022),
  c('de', 'frankfurt', 'Eintracht Frankfurt', 'Deutsche Bank Park', 'Frankfurt', 50.0686, 8.6455),
  c('de', 'dortmund', 'Dortmund', 'Signal Iduna Park', 'Dortmund', 51.4926, 7.4519),
  c('de', 'freiburg', 'Freiburg', 'Europa-Park Stadion', 'Freiburg', 48.0216, 7.8297),
  c('de', 'mainz', 'Mainz', 'Mewa Arena', 'Mainz', 49.9839, 8.2244),
  c('de', 'leipzig', 'RB Leipzig', 'Red Bull Arena', 'Leipzig', 51.3458, 12.3483),
  c('de', 'werder', 'Werder Bremen', 'Weserstadion', 'Bremen', 53.0665, 8.8376),
  c('de', 'stuttgart', 'Stuttgart', 'MHPArena', 'Stuttgart', 48.7922, 9.2320),
  c('de', 'gladbach', 'Gladbach', 'Borussia-Park', 'Mönchengladbach', 51.1746, 6.3855),
  c('de', 'wolfsburg', 'Wolfsburg', 'Volkswagen Arena', 'Wolfsburg', 52.4327, 10.8039),
  c('de', 'augsburg', 'Augsburg', 'WWK Arena', 'Augsburg', 48.3233, 10.8862),
  c('de', 'union', 'Union Berlin', 'Stadion An der Alten Försterei', 'Berlin', 52.4573, 13.5680),
  c('de', 'st-pauli', 'St. Pauli', 'Millerntor-Stadion', 'Hamburg', 53.5546, 9.9677),
  c('de', 'hoffenheim', 'Hoffenheim', 'PreZero Arena', 'Sinsheim', 49.2387, 8.8875),
  c('de', 'heidenheim', 'Heidenheim', 'Voith-Arena', 'Heidenheim an der Brenz', 48.6686, 10.1393),
  c('de', 'koln', 'Köln', 'RheinEnergieStadion', 'Cologne', 50.9335, 6.8752),
  c('de', 'hamburg', 'Hamburg', 'Volksparkstadion', 'Hamburg', 53.5872, 9.8986),

  // France
  c('fr', 'psg', 'Paris SG', 'Parc des Princes', 'Paris', 48.8414, 2.2530, { group: 'paris-west' }),
  c('fr', 'paris-fc', 'Paris FC', 'Stade Jean-Bouin', 'Paris', 48.8433, 2.2528, { group: 'paris-west' }),
  c('fr', 'marseille', 'Marseille', 'Orange Vélodrome', 'Marseille', 43.2698, 5.3959),
  c('fr', 'monaco', 'Monaco', 'Stade Louis II', 'Monaco', 43.7277, 7.4156),
  c('fr', 'nice', 'Nice', 'Allianz Riviera', 'Nice', 43.7051, 7.1926),
  c('fr', 'lille', 'Lille', 'Stade Pierre-Mauroy', "Villeneuve-d'Ascq", 50.6119, 3.1305),
  c('fr', 'lyon', 'Lyon', 'Groupama Stadium', 'Décines-Charpieu', 45.7653, 4.9820),
  c('fr', 'strasbourg', 'Strasbourg', 'Stade de la Meinau', 'Strasbourg', 48.5601, 7.7552),
  c('fr', 'lens', 'Lens', 'Stade Bollaert-Delelis', 'Lens', 50.4329, 2.8148),
  c('fr', 'brest', 'Brest', 'Stade Francis-Le Blé', 'Brest', 48.4029, -4.4616),
  c('fr', 'toulouse', 'Toulouse', 'Stadium de Toulouse', 'Toulouse', 43.5833, 1.4340),
  c('fr', 'auxerre', 'Auxerre', "Stade de l'Abbé-Deschamps", 'Auxerre', 47.7867, 3.5885),
  c('fr', 'rennes', 'Rennes', 'Roazhon Park', 'Rennes', 48.1075, -1.7128),
  c('fr', 'nantes', 'Nantes', 'Stade de la Beaujoire', 'Nantes', 47.2560, -1.5248),
  c('fr', 'angers', 'Angers', 'Stade Raymond-Kopa', 'Angers', 47.4605, -0.5306),
  c('fr', 'le-havre', 'Le Havre', 'Stade Océane', 'Le Havre', 49.4988, 0.1697),
  c('fr', 'lorient', 'Lorient', 'Stade du Moustoir', 'Lorient', 47.7489, -3.3693),
  c('fr', 'metz', 'Metz', 'Stade Saint-Symphorien', 'Metz', 49.1098, 6.1594),

  // Israel (stadium coordinates checked against Wikipedia, Nov 2026;
  // Reineh and Tiberias both play at Green Stadium, Nof HaGalil, in 2025/26)
  c('il', 'maccabi-ta', 'Maccabi Tel Aviv', 'Bloomfield Stadium', 'Tel Aviv-Yafo', 32.0527, 34.7614, { group: 'bloomfield' }),
  c('il', 'hapoel-ta', 'Hapoel Tel Aviv', 'Bloomfield Stadium', 'Tel Aviv-Yafo', 32.0527, 34.7614, { group: 'bloomfield' }),
  c('il', 'hapoel-bs', "Hapoel Be'er Sheva", 'Turner Stadium', "Be'er Sheva", 31.2722, 34.7779),
  c('il', 'beitar', 'Beitar Jerusalem', 'Teddy Stadium', 'Jerusalem', 31.7514, 35.1907, { group: 'teddy' }),
  c('il', 'hapoel-jlm', 'Hapoel Jerusalem', 'Teddy Stadium', 'Jerusalem', 31.7514, 35.1907, { group: 'teddy' }),
  c('il', 'maccabi-haifa', 'Maccabi Haifa', 'Sammy Ofer Stadium', 'Haifa', 32.7831, 35.0003, { group: 'sammy-ofer' }),
  c('il', 'hapoel-haifa', 'Hapoel Haifa', 'Sammy Ofer Stadium', 'Haifa', 32.7831, 35.0003, { group: 'sammy-ofer' }),
  c('il', 'netanya', 'Maccabi Netanya', 'Netanya Stadium', 'Netanya', 32.2943, 34.8646),
  c('il', 'sakhnin', 'Bnei Sakhnin', 'Doha Stadium', 'Sakhnin', 32.8667, 35.3109),
  c('il', 'kiryat-shmona', 'Ironi Kiryat Shmona', 'Kiryat Shmona Municipal Stadium', 'Kiryat Shmona', 33.2081, 35.5757),
  c('il', 'reineh', 'Maccabi Bnei Reineh', 'Green Stadium', 'Nof HaGalil', 32.6898, 35.3113, { group: 'green-stadium' }),
  c('il', 'tiberias', 'Ironi Tiberias', 'Green Stadium', 'Nof HaGalil', 32.6898, 35.3113, { group: 'green-stadium' }),
  c('il', 'ashdod', 'MS Ashdod', 'Yud-Alef Stadium', 'Ashdod', 31.8103, 34.6484),
  c('il', 'hapoel-pt', 'Hapoel Petah Tikva', 'HaMoshava Stadium', 'Petah Tikva', 32.1042, 34.8651),
];

// Hand-picked start points. A Street View link is enough: the game reads the
// panorama, heading and pitch from it. Used before random starts for that club.
// Example format (this one is ~550 m from Stamford Bridge, so it is off by default):
export const HANDPICKED = [
  // { club: 'chelsea', url: 'https://www.google.com/maps/place/Stamford+Bridge/@51.4849804,-0.1968389,6a,75y,154.81h,80.74t/data=!3m7!1e1!3m5!1sJny-_x8RKtsJaNKbx4roQw!2e0' },
];
