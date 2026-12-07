// Homepage content that isn't an article yet. Edit freely.

// Gig map: real London listings for the week, curated to our three scenes.
// Each pick has a lat/lng; the map converts it to a position (see toMap below).
// Sources checked 7 Dec 2026: Songkick event pages (date, time, line-up and lowest price as listed). Earlier weeks: Songkick, DICE/RA event pages via listings sites, Skiddle, WeGotTickets, Ents24.
// Re-check before publishing: line-ups and prices change.
import { venueAccess } from './venueAccess.js';
export const gigWeek = 'Mon 7 – Sun 13 December';
// The last day of this week's picks (YYYY-MM-DD). After it, the map hides the picks and says new ones are coming.
export const gigWeekEnds = '2026-12-13';
// Tall frame (about 4:5) centred on the Thames, so the map can run the length of the list.
export const BOUNDS = { west: -0.215, east: 0.03, north: 51.596, south: 51.405 };
export const toMap = (lat, lng) => ({
  x: Math.round(((lng - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * 1000) / 10,
  y: Math.round(((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * 1000) / 10,
});
// `nudge` [dx, dy] in % separates pins for venues that sit very close together.
const g = (o) => { const p = toMap(o.lat, o.lng); const [dx, dy] = o.nudge || [0, 0]; return { ...o, x: p.x + dx, y: p.y + dy, access: venueAccess[o.venue] || { level: 'unknown', summary: 'We haven’t checked access for this venue yet.', extras: [], source: null } }; };
export const gigs = [
  g({ scene: 'bands', day: 'Mon 7', time: '19:30', act: 'Downtown Boys, Vaiapraia', venue: 'MOTH Club', area: 'Hackney', price: 'From £20', note: 'Providence punk band whose songs switch between English and Spanish.', tags: ['Punk', 'Political'], lat: 51.54522, lng: -0.05462, url: 'https://www.songkick.com/concerts/43295228-downtown-boys-at-moth-club' }),
  g({ scene: 'bands', day: 'Tue 8', time: '19:00', act: 'Honeyglaze', venue: 'George Tavern', area: 'Stepney', price: 'From £11', note: 'South London trio: dry wit and slow-building indie in an old East End pub.', tags: ['Indie', 'Guitar'], lat: 51.51433, lng: -0.05302, url: 'https://www.songkick.com/concerts/43524863-honeyglaze-at-george-tavern' }),
  g({ scene: 'bands', day: 'Wed 9', time: '19:00', act: 'The Bug Club', venue: 'The Garage', area: 'Highbury', price: 'From £22.50', note: 'Welsh garage-pop with very funny, very sharp lyrics.', tags: ['Garage rock', 'Indie'], lat: 51.5468, lng: -0.10385, url: 'https://www.songkick.com/concerts/43440081-bug-club-at-garage' }),
  g({ scene: 'bands', day: 'Thu 10', time: '19:30', act: 'bar italia', venue: 'The 100 Club', area: 'Oxford Street', price: 'From £26', note: 'The London trio’s murky, tangled indie rock in the famous basement.', tags: ['Indie', 'Post-punk'], lat: 51.51614, lng: -0.13528, url: 'https://www.songkick.com/concerts/43380770-bar-italia-at-100-club' }),
  g({ scene: 'bands', day: 'Thu 10', time: '19:30', act: 'Sun God, Phoebe Massey, Ashnymph', venue: 'The Windmill', area: 'Brixton', price: '£6', note: 'Three acts for six quid at the Brixton pub where new bands cut their teeth.', tags: ['New bands', 'Live'], lat: 51.45407, lng: -0.12234, url: 'https://www.songkick.com/concerts/43527262-sun-god-at-windmill-brixton' }),
  g({ scene: 'dance', day: 'Thu 10', time: '20:30', act: 'Simo Lagnawi', venue: 'The Jago', area: 'Dalston', price: 'See listing', note: 'Moroccan Gnawa: guembri bass, clattering qraqeb and trance-like grooves.', tags: ['Gnawa', 'Trance'], lat: 51.54232, lng: -0.07558, url: 'https://www.songkick.com/concerts/43541310-simo-lagnawi-at-jago-dalston' }),
  g({ scene: 'dance', day: 'Fri 11', time: '18:00', act: 'Prince Fatty, Liam Bailey, Mr. Williamz', venue: 'Fox & Firkin', area: 'Lewisham', price: 'From £13.63', note: 'Dub producer Prince Fatty with singers Liam Bailey and Mr. Williamz, in a Lewisham pub.', tags: ['Dub', 'Reggae'], lat: 51.4569, lng: -0.01429, url: 'https://www.songkick.com/concerts/43434683-prince-fatty-at-fox-and-firkin' }),
  g({ scene: 'dance', day: 'Fri 11', time: '23:00', act: 'Bambii', venue: 'The Lower Third', area: 'Soho', price: 'From £13.50', note: 'Toronto DJ mixing jungle, dancehall and club music, late on Denmark Street.', tags: ['Jungle', 'Dancehall'], lat: 51.51549, lng: -0.12915, url: 'https://www.songkick.com/concerts/43540822-bambii-at-lower-third' }),
  g({ scene: 'dance', day: 'Sat 12', time: '22:00', act: 'Greg Wilson, Terry Farley, Karis', venue: 'Fox & Firkin', area: 'Lewisham', price: 'From £9.27', note: 'Electro-funk and disco veteran Greg Wilson with Terry Farley, for under a tenner.', tags: ['Disco', 'House'], lat: 51.4569, lng: -0.01429, url: 'https://www.songkick.com/concerts/43507062-greg-wilson-at-fox-and-firkin' }),
  g({ scene: 'bands', day: 'Sun 13', time: '19:30', act: 'Kapil Seshasayee, Floralis, Mdx', venue: 'The Old Blue Last', area: 'Shoreditch', price: 'See listing', note: 'Glasgow artist fusing Indian classical sounds with experimental pop and noise.', tags: ['Experimental', 'Art pop'], lat: 51.52325, lng: -0.07822, url: 'https://www.songkick.com/concerts/43468836-kapil-seshasayee-at-old-blue-last-shoreditch' }),
];
// Day order for sorting the list.
const DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
gigs.sort((a, b) => DAY.indexOf(a.day.slice(0, 3)) - DAY.indexOf(b.day.slice(0, 3)) || a.time.localeCompare(b.time));
// The Thames through the map area, as lat/lng points (west to east).
export const thames = [
  [51.4845, -0.19], [51.4823, -0.17], [51.4835, -0.15], [51.4862, -0.13], [51.4905, -0.1235], [51.5005, -0.1225],
  [51.5075, -0.1185], [51.5095, -0.104], [51.5078, -0.0875], [51.5052, -0.0753], [51.5038, -0.0595], [51.5072, -0.039],
  [51.5085, -0.028], [51.5003, -0.0245], [51.4885, -0.0135], [51.4855, -0.0035], [51.4915, 0.0045], [51.5035, 0.0065],
  [51.5085, 0.0115], [51.5055, 0.023], [51.5005, 0.035],
];
export const sceneLabels = { dance: 'Dance', bands: 'Guitar', rap: 'Rap' };

// Daily quiz: London music across our three scenes. Each day the page asks
// one question from each scene, rotating through these pools by date.
// `answer` is the index of the right option. Add questions to any pool freely.
export const quizPools = {
  dance: [
    { prompt: 'Which London pirate station, started in 1994, became home to garage, grime and dubstep?', options: ['Kiss FM', 'Rinse FM', 'Flex FM', 'Deja Vu FM'], answer: 1, explain: 'Rinse began as an east London pirate before going legal.' },
    { prompt: 'The dubstep night FWD>> made its name at which Shoreditch club?', options: ['Plastic People', 'Cargo', 'The End', 'Corsica Studios'], answer: 0, explain: 'FWD>> at Plastic People, on Curtain Road, was where much of early dubstep was first heard loud.' },
    { prompt: 'Goldie’s label Metalheadz ran its famous Sunday sessions at which Hoxton club in the mid-90s?', options: ['Turnmills', 'The Blue Note', 'Heaven', 'The Fridge'], answer: 1, explain: 'The Metalheadz Sunday sessions at the Blue Note in Hoxton Square became a jungle and drum & bass institution.' },
    { prompt: 'UK garage crew So Solid Crew, who hit No. 1 with “21 Seconds” in 2001, came from which part of London?', options: ['Battersea', 'Croydon', 'Hackney', 'Tottenham'], answer: 0, explain: 'So Solid came out of Battersea in south-west London.' },
    { prompt: 'In what year did fabric open in Farringdon?', options: ['1989', '1994', '1999', '2004'], answer: 2, explain: 'The club opened in 1999 in a former cold store by Smithfield Market.' },
    { prompt: 'Ministry of Sound opened in 1991 in which part of London?', options: ['Vauxhall', 'Elephant and Castle', 'King’s Cross', 'Shoreditch'], answer: 1, explain: 'The club opened in a former bus garage on Gaunt Street, Elephant and Castle, in 1991.' },
    { prompt: 'Danny Rampling’s acid house night Shoom started in 1987 in what kind of venue?', options: ['A railway arch', 'A church hall', 'A pub basement', 'A fitness centre'], answer: 3, explain: 'Shoom began in a gym in Southwark, a tiny smoke-filled room that helped launch acid house in London.' },
    { prompt: 'Rinse FM was co-founded in 1994 by Geeneus and which DJ?', options: ['Wiley', 'Skream', 'Slimzee', 'Logan Sama'], answer: 2, explain: 'Geeneus and Slimzee started Rinse as a pirate station in east London.' },
    { prompt: 'Burial’s debut album came out in 2006 on which London label?', options: ['Hyperdub', 'Tempa', 'Warp', 'XL Recordings'], answer: 0, explain: 'Hyperdub was set up by Kode9, and Burial’s self-titled debut became one of its defining records.' },
    { prompt: 'The dubstep night DMZ was held at Mass in which part of south London?', options: ['Peckham', 'Brixton', 'Croydon', 'Deptford'], answer: 1, explain: 'DMZ, run by Mala, Coki and Loefah, packed out Mass in Brixton from 2005.' },
    { prompt: 'Goldie’s 1995 drum & bass landmark album is called what?', options: ['New Forms', 'Saturnz Return', 'Inner City Life', 'Timeless'], answer: 3, explain: '“Inner City Life” is the single; Timeless is the album.' },
  ],
  bands: [
    { prompt: 'Which south London pub became home to the post-punk scene behind black midi and Shame?', options: ['The Windmill, Brixton', 'The Lexington, Angel', 'The Shacklewell Arms, Dalston', 'The George Tavern, Stepney'], answer: 0, explain: 'The Windmill in Brixton gave both bands their early gigs.' },
    { prompt: 'The Libertines played secret gigs at the Albion Rooms. What was it?', options: ['A pub cellar in Camden', 'Their flat in Bethnal Green', 'A railway arch in Hackney', 'A squat in Kentish Town'], answer: 1, explain: 'The Albion Rooms was the name Pete Doherty and Carl Barât gave their Bethnal Green flat.' },
    { prompt: 'Bob Dylan played the Troubadour folk club in 1962. Which part of London is it in?', options: ['Soho', 'Earls Court', 'Camden', 'Greenwich'], answer: 1, explain: 'The Troubadour on Old Brompton Road in Earls Court has hosted folk nights since the 1950s.' },
    { prompt: 'The Sex Pistols played their first gig in 1975 at which London art school?', options: ['Goldsmiths', 'Chelsea College of Art', 'Saint Martin’s School of Art', 'The Slade'], answer: 2, explain: 'They supported a band called Bazooka Joe at Saint Martin’s and had the plug pulled after a few songs.' },
    { prompt: 'Which Oxford Street venue hosted a famous two-night punk festival in September 1976?', options: ['The 100 Club', 'The Marquee', 'The Roxy', 'The Astoria'], answer: 0, explain: 'The 100 Club Punk Special featured the Sex Pistols, The Clash, Siouxsie and the Banshees and more.' },
    { prompt: 'The Roundhouse in Camden was built in the 1840s as what?', options: ['A gin warehouse', 'A railway engine shed', 'A market hall', 'A music hall'], answer: 1, explain: 'It was built to turn steam engines around, and became an arts venue in the 1960s.' },
    { prompt: 'Brixton Academy started life in 1929 as what?', options: ['A dance hall', 'A theatre school', 'A bus depot', 'A cinema'], answer: 3, explain: 'It opened as the Astoria cinema and became a music venue in the 1980s.' },
    { prompt: 'A statue of Amy Winehouse stands in which London neighbourhood?', options: ['Soho', 'Hackney', 'Camden', 'Islington'], answer: 2, explain: 'It was unveiled at Stables Market in Camden, close to the pubs and venues she loved.' },
  ],
  rap: [
    { prompt: 'Dizzee Rascal won the Mercury Prize in 2003 with which debut album?', options: ['Maths + English', 'Boy in da Corner', 'Showtime', 'Treddin’ on Thin Ice'], answer: 1, explain: 'Boy in da Corner made grime front-page news. Dizzee was 18.' },
    { prompt: 'Wiley and Dizzee Rascal both came up in which east London area, a cradle of grime?', options: ['Bow', 'Stratford', 'Walthamstow', 'Ilford'], answer: 0, explain: 'Bow, in Tower Hamlets, was home to Roll Deep and pirate stations like Rinse in its early years.' },
    { prompt: 'UK drill took shape in south London in the early 2010s. Pioneering group 67 came from where?', options: ['Brixton Hill', 'Peckham', 'Croydon', 'Lewisham'], answer: 0, explain: '67 came out of Brixton Hill and helped give UK drill its own sound.' },
    { prompt: 'Skepta won the Mercury Prize in 2016 with which album?', options: ['Konnichiwa', 'Ignorance Is Bliss', 'Microphone Champion', 'Blacklisted'], answer: 0, explain: 'Konnichiwa beat albums by David Bowie and Radiohead to the prize.' },
    { prompt: 'Dave won the Mercury Prize in 2019 with which album?', options: ['We’re All Alone in This Together', 'Psychodrama', 'Six Paths', 'Game Over'], answer: 1, explain: 'The Streatham rapper’s debut album was built around a series of therapy sessions.' },
    { prompt: 'In which year did Stormzy headline Glastonbury’s Pyramid Stage?', options: ['2017', '2021', '2015', '2019'], answer: 3, explain: 'The Croydon MC wore a Banksy-designed stab vest for the set.' },
    { prompt: 'Stormzy’s debut album, released in 2017, is called what?', options: ['Heavy Is the Head', 'This Is What I Mean', 'Gang Signs & Prayer', 'Wicked Skengman'], answer: 2, explain: 'It went to number one in the UK, a first for a grime album.' },
    { prompt: 'Little Simz won the Mercury Prize in 2022 with which album?', options: ['Sometimes I Might Be Introvert', 'Grey Area', 'No Thank You', 'Drop 7'], answer: 0, explain: 'The Islington rapper’s fourth album took the prize in 2022.' },
    { prompt: 'Boy Better Know was founded by Skepta and which other MC, his brother?', options: ['Wiley', 'JME', 'Kano', 'D Double E'], answer: 1, explain: 'The Tottenham brothers built BBK into one of grime’s best-known crews and labels.' },
  ],
};
// Order the scenes appear in each day.
export const quizScenes = [['dance', 'Dance & electronic'], ['bands', 'Guitar & bands'], ['rap', 'Rap, grime & drill']];

// Playlist: paste a Spotify/Apple Music embed URL here when ready.
export const playlist = {
  title: 'Small Rooms 50',
  // Spotify playlist ID: the part after /playlist/ in the share link.
  spotifyId: '3QFliOzJTVuCAJKKAnc6jA',
};
