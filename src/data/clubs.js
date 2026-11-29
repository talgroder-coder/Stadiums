// Leagues and clubs for Classic mode.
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

// Countries offered in the home-page dropdown ("all" = every one of these).
// France stays in the data below but isn't offered right now.
export const PLAYABLE = ['il', 'en', 'es', 'it', 'de', 'ar'];

export const LEAGUES = [
  { id: 'il', country: 'Israel', name: 'Ligat HaAl', flag: 'il' },
  { id: 'en', country: 'England', name: 'Premier League', flag: 'en' },
  { id: 'es', country: 'Spain', name: 'La Liga', flag: 'es' },
  { id: 'it', country: 'Italy', name: 'Serie A', flag: 'it' },
  { id: 'de', country: 'Germany', name: 'Bundesliga', flag: 'de' },
  { id: 'ar', country: 'Argentina', name: 'Liga Profesional', flag: 'ar' },
  { id: 'fr', country: 'France', name: 'Ligue 1', flag: 'fr' },
];

const c = (league, id, name, stadium, city, lat, lng, extra = {}) => ({ league, id, name, stadium, city, lat, lng, ...extra });

// Top flights for the current season: 2026/27 (Europe, Israel), 2026 (Argentina).
export const CLUBS = [
  // England 2026/27
  c('en', 'arsenal', 'Arsenal', 'Emirates Stadium', 'London', 51.5549, -0.1084),
  c('en', 'aston-villa', 'Aston Villa', 'Villa Park', 'Birmingham', 52.5092, -1.8848),
  c('en', 'bournemouth', 'Bournemouth', 'Vitality Stadium', 'Bournemouth', 50.7352, -1.8383),
  c('en', 'brentford', 'Brentford', 'Gtech Community Stadium', 'London', 51.4907, -0.2886),
  c('en', 'brighton', 'Brighton', 'American Express Stadium', 'Brighton', 50.8616, -0.0837),
  c('en', 'chelsea', 'Chelsea', 'Stamford Bridge', 'London', 51.4817, -0.1909),
  c('en', 'coventry', 'Coventry City', 'Coventry Building Society Arena', 'Coventry', 52.4481, -1.4956),
  c('en', 'crystal-palace', 'Crystal Palace', 'Selhurst Park', 'London', 51.3983, -0.0855),
  c('en', 'everton', 'Everton', 'Hill Dickinson Stadium', 'Liverpool', 53.4244, -3.0007),
  c('en', 'fulham', 'Fulham', 'Craven Cottage', 'London', 51.4749, -0.2217),
  c('en', 'hull', 'Hull City', 'MKM Stadium', 'Hull', 53.7462, -0.3678),
  c('en', 'ipswich', 'Ipswich Town', 'Portman Road', 'Ipswich', 52.0550, 1.1447),
  c('en', 'leeds', 'Leeds United', 'Elland Road', 'Leeds', 53.7778, -1.5722),
  c('en', 'liverpool', 'Liverpool', 'Anfield', 'Liverpool', 53.4308, -2.9608),
  c('en', 'man-city', 'Man City', 'Etihad Stadium', 'Manchester', 53.4831, -2.2004),
  c('en', 'man-united', 'Man United', 'Old Trafford', 'Manchester', 53.4631, -2.2913),
  c('en', 'newcastle', 'Newcastle', "St James' Park", 'Newcastle upon Tyne', 54.9756, -1.6217),
  c('en', 'forest', 'Nottingham Forest', 'City Ground', 'Nottingham', 52.9400, -1.1328),
  c('en', 'sunderland', 'Sunderland', 'Stadium of Light', 'Sunderland', 54.9146, -1.3884),
  c('en', 'tottenham', 'Tottenham', 'Tottenham Hotspur Stadium', 'London', 51.6043, -0.0664),

  // Spain 2026/27
  c('es', 'alaves', 'Alavés', 'Mendizorrotza', 'Vitoria-Gasteiz', 42.8370, -2.6880),
  c('es', 'athletic', 'Athletic Club', 'San Mamés', 'Bilbao', 43.2641, -2.9494),
  c('es', 'atletico', 'Atlético Madrid', 'Riyadh Air Metropolitano', 'Madrid', 40.4362, -3.5995),
  c('es', 'barcelona', 'Barcelona', 'Spotify Camp Nou', 'Barcelona', 41.3809, 2.1228),
  c('es', 'celta', 'Celta Vigo', 'Abanca-Balaídos', 'Vigo', 42.2119, -8.7398),
  c('es', 'deportivo', 'Deportivo La Coruña', 'Estadio de Riazor', 'A Coruña', 43.3687, -8.4174),
  c('es', 'elche', 'Elche', 'Estadio Manuel Martínez Valero', 'Elche', 38.2671, -0.6634),
  c('es', 'espanyol', 'Espanyol', 'RCDE Stadium', 'Cornellà de Llobregat', 41.3479, 2.0757),
  c('es', 'getafe', 'Getafe', 'Coliseum', 'Getafe', 40.3257, -3.7148),
  c('es', 'levante', 'Levante', 'Estadi Ciutat de València', 'Valencia', 39.4947, -0.3644),
  c('es', 'malaga', 'Málaga', 'La Rosaleda', 'Málaga', 36.7340, -4.4266),
  c('es', 'osasuna', 'Osasuna', 'El Sadar', 'Pamplona', 42.7966, -1.6370),
  c('es', 'racing', 'Racing Santander', 'El Sardinero', 'Santander', 43.4762, -3.7933),
  c('es', 'rayo', 'Rayo Vallecano', 'Estadio de Vallecas', 'Madrid', 40.3919, -3.6587),
  c('es', 'betis', 'Real Betis', 'Estadio Benito Villamarín', 'Seville', 37.3565, -5.9817),
  c('es', 'real-madrid', 'Real Madrid', 'Santiago Bernabéu', 'Madrid', 40.4531, -3.6883),
  c('es', 'real-sociedad', 'Real Sociedad', 'Reale Arena', 'San Sebastián', 43.3014, -1.9737),
  c('es', 'sevilla', 'Sevilla', 'Ramón Sánchez-Pizjuán', 'Seville', 37.3840, -5.9706),
  c('es', 'valencia', 'Valencia', 'Mestalla', 'Valencia', 39.4746, -0.3583),
  c('es', 'villarreal', 'Villarreal', 'Estadio de la Cerámica', 'Villarreal', 39.9441, -0.1035),

  // Italy 2026/27
  c('it', 'atalanta', 'Atalanta', 'Gewiss Stadium', 'Bergamo', 45.7089, 9.6808),
  c('it', 'bologna', 'Bologna', "Stadio Renato Dall'Ara", 'Bologna', 44.4925, 11.3097),
  c('it', 'cagliari', 'Cagliari', 'Unipol Domus', 'Cagliari', 39.1999, 9.1376),
  c('it', 'como', 'Como', 'Stadio Giuseppe Sinigaglia', 'Como', 45.8139, 9.0722),
  c('it', 'fiorentina', 'Fiorentina', 'Stadio Artemio Franchi', 'Florence', 43.7809, 11.2822),
  c('it', 'frosinone', 'Frosinone', 'Stadio Benito Stirpe', 'Frosinone', 41.6343, 13.3220, { check: true }),
  c('it', 'genoa', 'Genoa', 'Stadio Luigi Ferraris', 'Genoa', 44.4164, 8.9525),
  c('it', 'inter', 'Inter', 'San Siro', 'Milan', 45.4781, 9.1240, { group: 'san-siro' }),
  c('it', 'juventus', 'Juventus', 'Allianz Stadium', 'Turin', 45.1096, 7.6413),
  c('it', 'lazio', 'Lazio', 'Stadio Olimpico', 'Rome', 41.9341, 12.4547, { group: 'olimpico-rome' }),
  c('it', 'lecce', 'Lecce', 'Stadio Via del Mare', 'Lecce', 40.3653, 18.2087),
  c('it', 'milan', 'Milan', 'San Siro', 'Milan', 45.4781, 9.1240, { group: 'san-siro' }),
  c('it', 'monza', 'Monza', 'U-Power Stadium', 'Monza', 45.5826, 9.3082, { check: true }),
  c('it', 'napoli', 'Napoli', 'Stadio Diego Armando Maradona', 'Naples', 40.8280, 14.1931),
  c('it', 'parma', 'Parma', 'Stadio Ennio Tardini', 'Parma', 44.7949, 10.3384),
  c('it', 'roma', 'Roma', 'Stadio Olimpico', 'Rome', 41.9341, 12.4547, { group: 'olimpico-rome' }),
  c('it', 'sassuolo', 'Sassuolo', 'Mapei Stadium', 'Reggio Emilia', 44.7148, 10.6493),
  c('it', 'torino', 'Torino', 'Stadio Olimpico Grande Torino', 'Turin', 45.0418, 7.6500),
  c('it', 'udinese', 'Udinese', 'Bluenergy Stadium', 'Udine', 46.0816, 13.2003),
  c('it', 'venezia', 'Venezia', 'Stadio Pier Luigi Penzo', 'Venice', 45.4277, 12.3637, { check: true }),

  // Germany 2026/27
  c('de', 'bayern', 'Bayern Munich', 'Allianz Arena', 'Munich', 48.2188, 11.6247),
  c('de', 'leverkusen', 'Leverkusen', 'BayArena', 'Leverkusen', 51.0383, 7.0022),
  c('de', 'frankfurt', 'Eintracht Frankfurt', 'Deutsche Bank Park', 'Frankfurt', 50.0686, 8.6455),
  c('de', 'dortmund', 'Dortmund', 'Signal Iduna Park', 'Dortmund', 51.4926, 7.4519),
  c('de', 'elversberg', 'Elversberg', 'Ursapharm-Arena an der Kaiserlinde', 'Spiesen-Elversberg', 49.3168, 7.1236, { check: true }),
  c('de', 'freiburg', 'Freiburg', 'Europa-Park Stadion', 'Freiburg', 48.0216, 7.8297),
  c('de', 'mainz', 'Mainz', 'Mewa Arena', 'Mainz', 49.9839, 8.2244),
  c('de', 'leipzig', 'RB Leipzig', 'Red Bull Arena', 'Leipzig', 51.3458, 12.3483),
  c('de', 'werder', 'Werder Bremen', 'Weserstadion', 'Bremen', 53.0665, 8.8376),
  c('de', 'stuttgart', 'Stuttgart', 'MHPArena', 'Stuttgart', 48.7922, 9.2320),
  c('de', 'gladbach', 'Gladbach', 'Borussia-Park', 'Mönchengladbach', 51.1746, 6.3855),
  c('de', 'augsburg', 'Augsburg', 'WWK Arena', 'Augsburg', 48.3233, 10.8862),
  c('de', 'union', 'Union Berlin', 'Stadion An der Alten Försterei', 'Berlin', 52.4573, 13.5680),
  c('de', 'hoffenheim', 'Hoffenheim', 'PreZero Arena', 'Sinsheim', 49.2387, 8.8875),
  c('de', 'koln', 'Köln', 'RheinEnergieStadion', 'Cologne', 50.9335, 6.8752),
  c('de', 'hamburg', 'Hamburg', 'Volksparkstadion', 'Hamburg', 53.5872, 9.8986),
  c('de', 'paderborn', 'Paderborn', 'Home Deluxe Arena', 'Paderborn', 51.7310, 8.7108, { check: true }),
  c('de', 'schalke', 'Schalke 04', 'Veltins-Arena', 'Gelsenkirchen', 51.5546, 7.0677),

  // Argentina 2026 (Liga Profesional, 30 clubs)
  c('ar', 'aldosivi', 'Aldosivi', 'Estadio José María Minella', 'Mar del Plata', -38.0127, -57.5838, { check: true }),
  c('ar', 'argentinos', 'Argentinos Juniors', 'Estadio Diego Armando Maradona', 'Buenos Aires', -34.6062, -58.4720),
  c('ar', 'atl-tucuman', 'Atlético Tucumán', 'Estadio Monumental José Fierro', 'San Miguel de Tucumán', -26.8167, -65.2024, { check: true }),
  c('ar', 'banfield', 'Banfield', 'Estadio Florencio Sola', 'Banfield', -34.7449, -58.3971),
  c('ar', 'barracas', 'Barracas Central', 'Estadio Claudio Chiqui Tapia', 'Buenos Aires', -34.6482, -58.3755, { check: true }),
  c('ar', 'belgrano', 'Belgrano', 'Estadio Julio César Villagra', 'Córdoba', -31.4103, -64.2061),
  c('ar', 'boca', 'Boca Juniors', 'La Bombonera', 'Buenos Aires', -34.6356, -58.3647),
  c('ar', 'central-cordoba', 'Central Córdoba', 'Estadio Único Madre de Ciudades', 'Santiago del Estero', -27.8041, -64.2445, { check: true }),
  c('ar', 'defensa', 'Defensa y Justicia', 'Estadio Norberto Tomaghello', 'Florencio Varela', -34.8146, -58.2756, { check: true }),
  c('ar', 'riestra', 'Deportivo Riestra', 'Estadio Guillermo Laza', 'Buenos Aires', -34.6526, -58.4207, { check: true }),
  c('ar', 'estudiantes', 'Estudiantes de La Plata', 'Estadio Jorge Luis Hirschi', 'La Plata', -34.9136, -57.9381),
  c('ar', 'estudiantes-rc', 'Estudiantes de Río Cuarto', 'Estadio Antonio Candini', 'Río Cuarto', -33.1300, -64.3330, { check: true }),
  c('ar', 'gimnasia', 'Gimnasia La Plata', 'Estadio Juan Carmelo Zerillo', 'La Plata', -34.9136, -57.9573, { check: true }),
  c('ar', 'gimnasia-mza', 'Gimnasia de Mendoza', 'Estadio Víctor Legrotaglie', 'Mendoza', -32.8946, -68.8605, { check: true }),
  c('ar', 'huracan', 'Huracán', 'Estadio Tomás Adolfo Ducó', 'Buenos Aires', -34.6436, -58.3966),
  c('ar', 'independiente', 'Independiente', 'Estadio Libertadores de América', 'Avellaneda', -34.6703, -58.3711, { group: 'avellaneda' }),
  c('ar', 'ind-rivadavia', 'Independiente Rivadavia', 'Estadio Bautista Gargantini', 'Mendoza', -32.8826, -68.8573, { check: true }),
  c('ar', 'instituto', 'Instituto', 'Estadio Juan Domingo Perón', 'Córdoba', -31.3946, -64.1868, { check: true }),
  c('ar', 'lanus', 'Lanús', 'Estadio Ciudad de Lanús', 'Lanús', -34.7173, -58.3909),
  c('ar', 'newells', "Newell's Old Boys", 'Estadio Marcelo Bielsa', 'Rosario', -32.9557, -60.6612),
  c('ar', 'platense', 'Platense', 'Estadio Ciudad de Vicente López', 'Florida', -34.5248, -58.4927, { check: true }),
  c('ar', 'racing-club', 'Racing Club', 'Estadio Presidente Perón', 'Avellaneda', -34.6678, -58.3685, { group: 'avellaneda' }),
  c('ar', 'river', 'River Plate', 'Estadio Monumental', 'Buenos Aires', -34.5453, -58.4498),
  c('ar', 'rosario-central', 'Rosario Central', 'Estadio Gigante de Arroyito', 'Rosario', -32.9142, -60.6745),
  c('ar', 'san-lorenzo', 'San Lorenzo', 'Estadio Pedro Bidegain', 'Buenos Aires', -34.6522, -58.4404),
  c('ar', 'sarmiento', 'Sarmiento', 'Estadio Eva Perón', 'Junín', -34.5853, -60.9465, { check: true }),
  c('ar', 'talleres', 'Talleres', 'Estadio Mario Alberto Kempes', 'Córdoba', -31.3686, -64.2465),
  c('ar', 'tigre', 'Tigre', 'Estadio José Dellagiovanna', 'Victoria', -34.4508, -58.5636, { check: true }),
  c('ar', 'union-sf', 'Unión', 'Estadio 15 de Abril', 'Santa Fe', -31.6426, -60.7105, { check: true }),
  c('ar', 'velez', 'Vélez Sarsfield', 'Estadio José Amalfitani', 'Buenos Aires', -34.6355, -58.5205),

  // France (not offered right now)
  c('fr', 'psg', 'Paris SG', 'Parc des Princes', 'Paris', 48.8414, 2.2530, { group: 'paris-west' }),
  c('fr', 'paris-fc', 'Paris FC', 'Stade Jean-Bouin', 'Paris', 48.8433, 2.2528, { group: 'paris-west' }),
  c('fr', 'marseille', 'Marseille', 'Orange Vélodrome', 'Marseille', 43.2698, 5.3959),
  c('fr', 'monaco', 'Monaco', 'Stade Louis II', 'Monaco', 43.7277, 7.4156),
  c('fr', 'nice', 'Nice', 'Allianz Riviera', 'Nice', 43.7051, 7.1926),
  c('fr', 'lille', 'Lille', 'Stade Pierre-Mauroy', "Villeneuve-d'Ascq", 50.6119, 3.1305),
  c('fr', 'lyon', 'Lyon', 'Groupama Stadium', 'Décines-Charpieu', 45.7653, 4.9820),
  c('fr', 'strasbourg', 'Strasbourg', 'Stade de la Meinau', 'Strasbourg', 48.5601, 7.7552),
  c('fr', 'lens', 'Lens', 'Stade Bollaert-Delelis', 'Lens', 50.4329, 2.8148),
  c('fr', 'rennes', 'Rennes', 'Roazhon Park', 'Rennes', 48.1075, -1.7128),
  c('fr', 'nantes', 'Nantes', 'Stade de la Beaujoire', 'Nantes', 47.2560, -1.5248),

  // Israel 2026/27 (stadium coordinates checked against Wikipedia)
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
  c('il', 'tiberias', 'Ironi Tiberias', 'Green Stadium', 'Nof HaGalil', 32.6898, 35.3113),
  c('il', 'hapoel-pt', 'Hapoel Petah Tikva', 'HaMoshava Stadium', 'Petah Tikva', 32.1042, 34.8651, { group: 'hamoshava' }),
  c('il', 'maccabi-pt', 'Maccabi Petah Tikva', 'HaMoshava Stadium', 'Petah Tikva', 32.1042, 34.8651, { group: 'hamoshava' }),
  // Hapoel Ramat Gan opened 2026/27 in Rehovot and return to Ramat Gan Stadium during the season.
  c('il', 'hapoel-rg', 'Hapoel Ramat Gan', 'Ramat Gan Stadium', 'Ramat Gan', 32.1003, 34.8242),
];

// Hand-picked start points. A Street View link is enough: the game reads the
// panorama, heading and pitch from it. Used before random starts for that club.
// Example format (this one is ~550 m from Stamford Bridge, so it is off by default):
export const HANDPICKED = [
  // { club: 'chelsea', url: 'https://www.google.com/maps/place/Stamford+Bridge/@51.4849804,-0.1968389,6a,75y,154.81h,80.74t/data=!3m7!1e1!3m5!1sJny-_x8RKtsJaNKbx4roQw!2e0' },
];
