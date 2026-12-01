// The Wire: headlines from other outlets, filtered to London's alternative scene.
// Each build fetches these feeds and skips any that fail. The build log prints a
// report of which feeds worked and how many stories passed the filters.
//
// Only headlines, dates and short excerpts are shown, always linking back to the source.

// Listed in priority order: when two outlets cover the same story, the one higher up wins.
export const feeds = [
  { name: 'The Quietus', badge: 'TQ', url: 'https://thequietus.com/feed/' },
  { name: 'Crack Magazine', badge: 'CR', url: 'https://crackmagazine.net/feed/' },
  { name: 'Resident Advisor', badge: 'RA', url: 'https://ra.co/xml/news.xml' },
  { name: 'Pitchfork', badge: 'PF', url: 'https://pitchfork.com/feed/feed-news/rss' },
  { name: 'Guardian Music', badge: 'GU', url: 'https://www.theguardian.com/music/rss' },
  // NME: British music stories only (see `britishOnly`).
  { name: 'NME', badge: 'NME', url: 'https://www.nme.com/news/music/feed', britishOnly: true },
  // Other tier-one outlets covering alternative music.
  { name: 'Loud and Quiet', badge: 'LQ', url: 'https://www.loudandquiet.com/feed/' },
  { name: 'Clash', badge: 'CL', url: 'https://www.clashmusic.com/feed/' },
  { name: 'DIY', badge: 'DIY', url: 'https://diymag.com/feed' },
  { name: 'Mixmag', badge: 'MX', url: 'https://mixmag.net/rss.xml' },
  { name: 'DJ Mag', badge: 'DJ', url: 'https://djmag.com/feeds/news' },
  // DICE is a ticketing app with no public news feed, so it's used for gig map listings instead.
];

// How many items to read per outlet before filtering, and how many to keep in total.
export const PER_FEED = 60;
export const MAX_ITEMS = 60;

// A story is kept only if it mentions London or one of these London places, venues,
// festivals or nightlife topics. Whole words only; names with capitals must match exactly
// (so 'Camden' won't match 'camden' inside a link), lower-case terms ignore case.
// Avoid ordinary words that would match unrelated stories. Add freely.
export const londonTerms = [
  'London', 'Londoner', 'Londoners',
  // Areas
  'Camden', 'Hackney', 'Dalston', 'Shoreditch', 'Brixton', 'Peckham', 'Deptford', 'New Cross', 'Tottenham',
  'Walthamstow', 'Islington', 'Kentish Town', 'Bethnal Green', 'Hoxton', 'Elephant and Castle', 'Croydon',
  'Lewisham', 'Stratford', 'Hackney Wick', 'Soho', 'Notting Hill', 'Ladbroke Grove', 'Bermondsey', 'Clapham',
  // Venues and clubs
  'Roundhouse', 'Electric Ballroom', 'KOKO', 'Corsica Studios', 'Village Underground', 'The Windmill',
  'The Lexington', 'Scala', 'Islington Assembly Hall', 'Forum Kentish Town', 'O2 Forum', 'EartH', 'MOTH Club',
  'Oslo Hackney', 'Dublin Castle', 'Dingwalls', 'Troubadour', 'Jazz Cafe', 'Union Chapel',
  'Barbican', 'Southbank Centre', 'Royal Festival Hall', 'Brixton Academy', 'Electric Brixton', 'Venue MOT',
  'FOLD', 'Printworks', 'Colour Factory', 'Phonox', 'XOYO', 'Ministry of Sound', 'Hootananny',
  'The Shacklewell Arms', 'Old Blue Last', 'George Tavern', 'Omeara',   '100 Club', 'Bush Hall', 'Hackney Church', 'Paper Dress', 'The Jago', 'Meridian Water', 'Albany Deptford', 'The Albany',
  // Festivals, stations and nightlife
  'Field Day', 'All Points East', 'Wide Awake', 'Mighty Hoopla', 'Meltdown', 'Lovebox', 'Junction 2',
  'Gala Festival', 'Cross The Tracks', 'Notting Hill Carnival', 'Rinse FM', 'NTS Radio', 'Boiler Room London',
  'Night Czar', 'night-time economy', 'nighttime economy', 'Night Tube', 'Music Venue Trust',
];

// Stories about mainstream TV shows and mainstream pop are dropped. Add freely.
export const excludeTerms = [
  'X Factor', "Britain's Got Talent", 'The Voice', 'Strictly Come Dancing', 'Love Island', 'American Idol', 'Pop Idol',
  'Masked Singer', "I'm A Celebrity", 'Big Brother', 'Dancing On Ice', 'Eurovision', 'Glee', 'Saturday Night Live',
  'Taylor Swift', 'Ed Sheeran', 'Coldplay', 'Adele', 'Harry Styles', 'One Direction', 'Little Mix', 'Olly Murs',
  'Robbie Williams', 'Lewis Capaldi', 'Sam Smith', 'Dua Lipa', 'Beyoncé', 'Beyonce', 'Justin Bieber', 'Drake',
  'Ariana Grande', 'Sabrina Carpenter', 'Lady Gaga', 'Kylie', 'Rita Ora', 'Calvin Harris', 'Westlife', 'Take That',
  'Spice Girls', 'Oasis reunion', 'Royal Variety', 'BRIT Awards', 'Brit Awards', 'Grammy', 'Grammys',
];

// For NME (`britishOnly`), a story must also look British.
export const britishTerms = [
  'UK', 'British', 'Britain', 'England', 'English', 'Scotland', 'Scottish', 'Wales', 'Welsh', 'Northern Ireland',
  'Manchester', 'Glasgow', 'Bristol', 'Leeds', 'Liverpool', 'Birmingham', 'Sheffield', 'Brighton', 'Newcastle',
  'Glastonbury', 'Leeds Festival',
];

// Shown only if every live feed fails (e.g. building offline). Left empty on purpose:
// saved headlines go stale and may not meet the rules above.
export const fallbackItems = [];
