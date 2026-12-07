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
    { prompt: 'Burial’s debut album came out in 2006 on which London label?', options: ['Hyperdub', 'Tempa', 'Warp', 'XL Recordings'], answer: 0, explain: 'Hyperdub was set up by Kode9, and Burial’s self-titled debut became one of its defining records.' },
    { prompt: 'The dubstep night DMZ was held at Mass in which part of south London?', options: ['Peckham', 'Brixton', 'Croydon', 'Deptford'], answer: 1, explain: 'DMZ, run by Mala, Coki and Loefah, packed out Mass in Brixton from 2005.' },
    { prompt: 'Goldie’s 1995 drum & bass landmark album is called what?', options: ['New Forms', 'Saturnz Return', 'Inner City Life', 'Timeless'], answer: 3, explain: '“Inner City Life” is the single; Timeless is the album.' },
    { prompt: 'Which council revoked fabric’s licence in 2016, before a campaign helped it reopen?', options: ['Camden', 'Islington', 'Hackney', 'Westminster'], answer: 1, explain: 'Islington Council shut the Farringdon club in 2016; it reopened in early 2017 under new licence conditions.' },
    { prompt: 'Heaven, the club that opened in 1979, sits under the arches of which station?', options: ['Waterloo', 'London Bridge', 'Charing Cross', 'Liverpool Street'], answer: 2, explain: 'Heaven has been under the Charing Cross arches since 1979, and is one of London’s best-known LGBTQ+ clubs.' },
    { prompt: 'Ben UFO, Pearson Sound and Pangaea run which label?', options: ['Hyperdub', 'Night Slugs', 'Tectonic', 'Hessle Audio'], answer: 3, explain: 'Hessle Audio, started in 2007, became a byword for adventurous UK bass and techno.' },
    { prompt: 'Night Slugs was co-founded by L-Vis 1990 and which DJ?', options: ['Bok Bok', 'Jackmaster', 'Joy Orbison', 'Skream'], answer: 0, explain: 'Bok Bok and L-Vis 1990 started Night Slugs as a London club night before it became a label.' },
    { prompt: 'Printworks, the vast club in a former newspaper print plant, is in which borough?', options: ['Tower Hamlets', 'Newham', 'Southwark', 'Greenwich'], answer: 2, explain: 'It sat by Canada Water in Southwark, in the plant that printed the Evening Standard and Metro.' },
    { prompt: 'DJ EZ made his name in which genre?', options: ['Drum & bass', 'UK garage', 'Techno', 'Trance'], answer: 1, explain: 'EZ came up on pirate radio and became one of UK garage’s best-known DJs, famous for marathon live sets.' },
    { prompt: 'Notting Hill Carnival happens over which bank holiday weekend?', options: ['Easter', 'Early May', 'Late May', 'August'], answer: 3, explain: 'Carnival fills the streets of west London every August bank holiday, with sound systems on almost every corner.' },
    { prompt: 'Channel One Sound System was founded by Mikey Dread and which brother?', options: ['Jah T', 'Jah Shaka', 'Daddy Freddy', 'Aba Shanti'], answer: 0, explain: 'Mikey Dread and Jah T started Channel One in 1979; it’s been a Carnival fixture for decades.' },
    { prompt: 'XOYO, the club known for its long DJ residencies, is in which area?', options: ['Shoreditch', 'Brixton', 'Camden', 'Peckham'], answer: 0, explain: 'XOYO is on Cowper Street, just off Old Street in Shoreditch.' },
    { prompt: 'Plastic People, the tiny club on Curtain Road, closed in which year?', options: ['2009', '2012', '2015', '2019'], answer: 2, explain: 'It closed at the start of 2015, after nearly two decades as one of London’s most influential small rooms.' },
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
    { prompt: 'The Rolling Stones played their first gig in 1962 at which London club?', options: ['The Marquee', 'The 100 Club', 'The Roundhouse', 'The Troubadour'], answer: 0, explain: 'They played the Marquee Club, then on Oxford Street, in July 1962.' },
    { prompt: 'Madness played some of their earliest gigs at which Camden pub?', options: ['The Hawley Arms', 'The Dublin Castle', 'The Good Mixer', 'The Monarch'], answer: 1, explain: 'The Dublin Castle on Parkway is still one of Camden’s busiest small stages.' },
    { prompt: 'Blur’s album Parklife came out in which year?', options: ['1991', '1997', '1994', '1999'], answer: 2, explain: 'Parklife came out in 1994 and helped set off Britpop.' },
    { prompt: 'Which member of The Clash produced The Libertines’ debut, Up the Bracket?', options: ['Joe Strummer', 'Paul Simonon', 'Topper Headon', 'Mick Jones'], answer: 3, explain: 'Mick Jones produced it in 2002, and their second album too.' },
    { prompt: 'black midi’s 2019 debut album is called what?', options: ['Hellfire', 'Schlagenheim', 'Cavalcade', 'Songs of Praise'], answer: 1, explain: 'Schlagenheim came out on Rough Trade in 2019.' },
    { prompt: 'Shame’s 2018 debut album is called what?', options: ['Songs of Praise', 'Drunk Tank Pink', 'Food for Worms', 'Schlagenheim'], answer: 0, explain: 'The south London band released Songs of Praise in 2018.' },
    { prompt: 'Which band wrote “Waterloo Sunset”?', options: ['The Who', 'The Small Faces', 'The Kinks', 'The Jam'], answer: 2, explain: 'Ray Davies wrote it for The Kinks in 1967.' },
    { prompt: 'The first Rough Trade shop opened in 1976 near which west London neighbourhood?', options: ['Ladbroke Grove', 'Hammersmith', 'Chelsea', 'Shepherd’s Bush'], answer: 0, explain: 'It opened on Kensington Park Road, by Ladbroke Grove, and soon became a label too.' },
    { prompt: 'David Bowie was born in which south London area?', options: ['Bromley', 'Peckham', 'Lewisham', 'Brixton'], answer: 3, explain: 'He was born in Brixton in 1947; a mural of him on Tunstall Road became a memorial in 2016.' },
    { prompt: 'The Electric Ballroom is in which part of London?', options: ['Islington', 'Camden', 'Kentish Town', 'Hackney'], answer: 1, explain: 'It’s on Camden High Street, next to Camden Town station.' },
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
    { prompt: 'Which MC is often called the Godfather of Grime?', options: ['Kano', 'D Double E', 'Wiley', 'JME'], answer: 2, explain: 'Wiley, from Bow, shaped grime’s sound as a producer and MC, and founded Roll Deep.' },
    { prompt: 'Ms. Dynamite won the Mercury Prize in which year?', options: ['1999', '2002', '2005', '2008'], answer: 1, explain: 'Her debut album A Little Deeper won in 2002.' },
    { prompt: 'Giggs is a rapper from which south London area?', options: ['Peckham', 'Brixton', 'Croydon', 'Streatham'], answer: 0, explain: 'Giggs came out of Peckham in the mid-2000s.' },
    { prompt: 'Who founded SBTV, the online channel that launched many UK rap careers?', options: ['Charlie Sloth', 'Tim Westwood', 'Jamal Edwards', 'Ras Kwame'], answer: 2, explain: 'Jamal Edwards started SBTV as a teenager in Acton, filming freestyles on his phone.' },
    { prompt: 'Central Cee comes from which part of west London?', options: ['Ladbroke Grove', 'Acton', 'Hammersmith', 'Shepherd’s Bush'], answer: 3, explain: 'He grew up in Shepherd’s Bush.' },
    { prompt: 'Headie One comes from which Tottenham estate?', options: ['Broadwater Farm', 'Northumberland Park', 'Love Lane', 'Tiverton'], answer: 0, explain: 'Broadwater Farm in Tottenham shaped much of his early music.' },
    { prompt: 'Which artist founded the label and publishing imprint #Merky?', options: ['Dave', 'Stormzy', 'Skepta', 'Little Simz'], answer: 1, explain: 'Stormzy set up #Merky, which grew into books, a festival and a scholarship.' },
    { prompt: 'Krept and Konan are a rap duo from which part of south London?', options: ['Brixton', 'Peckham', 'Gipsy Hill', 'Deptford'], answer: 2, explain: 'The pair came up in Gipsy Hill and West Norwood.' },
    { prompt: 'Who created the grime clash DVDs Lord of the Mics?', options: ['Jammer', 'Wiley', 'Skepta', 'Logan Sama'], answer: 0, explain: 'Jammer filmed MCs going head to head in his basement in Leytonstone.' },
    { prompt: 'Dizzee Rascal’s 2009 No. 1 “Bonkers” was made with which producer?', options: ['Calvin Harris', 'Armand Van Helden', 'Mark Ronson', 'Shy FX'], answer: 1, explain: 'Bonkers was a collaboration with American house producer Armand Van Helden.' },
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
