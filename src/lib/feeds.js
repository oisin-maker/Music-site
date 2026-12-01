import Parser from 'rss-parser';
import { feeds, fallbackItems, PER_FEED, MAX_ITEMS, londonTerms, excludeTerms, britishTerms } from '../data/feeds.js';

const parser = new Parser({
  timeout: 10000,
  headers: { 'User-Agent': 'SmallRoomsBot/1.0 (+https://example.com)' },
});

const stripHtml = (s = '') => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8217;|&rsquo;/g, '’').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const clip = (s, n = 160) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);

// Whole-word matcher. Terms with capitals match exactly; lower-case terms ignore case.
const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const matcher = (terms) => {
  const exact = terms.filter((t) => t !== t.toLowerCase()).map(escape);
  const loose = terms.filter((t) => t === t.toLowerCase()).map(escape);
  const re = [exact.length && new RegExp(`(?<![\\w'’])(?:${exact.join('|')})(?![\\w])`),
              loose.length && new RegExp(`(?<![\\w'’])(?:${loose.join('|')})(?![\\w])`, 'i')].filter(Boolean);
  return (text) => re.some((r) => r.test(text));
};
const isLondon = matcher(londonTerms);
const isExcluded = matcher(excludeTerms);
const isBritish = matcher([...britishTerms, ...londonTerms]);

// Duplicate detection: two headlines are the same story if they share most of their key words.
const STOP = new Set('a an and are as at be by for from has have he her his in into is it its new of on or our over says she that the their them they this to up was we were what when who will with you your after about out more than just first how why'.split(' '));
const keywords = (title) => new Set(title.toLowerCase().replace(/['’]s\b/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
const sameStory = (a, b) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared >= 3 && shared / Math.min(a.size, b.size) >= 0.5;
};

let cache;

/** Fetch every feed once per build, keep London alternative stories, drop duplicates. */
export async function getWireItems() {
  if (cache) return cache;
  const report = [];
  const results = await Promise.all(
    feeds.map(async (f, rank) => {
      try {
        const data = await parser.parseURL(f.url);
        const all = (data.items || []).slice(0, PER_FEED).map((it) => ({
          source: f.name,
          badge: f.badge,
          rank,
          title: stripHtml(it.title || 'Untitled'),
          url: it.link,
          date: it.isoDate || it.pubDate || null,
          excerpt: clip(stripHtml(it.contentSnippet || it.summary || '')),
          text: stripHtml(`${it.title || ''} ${it.contentSnippet || it.summary || ''} ${(it.categories || []).join(' ')}`),
        })).filter((it) => it.url);
        const kept = all.filter((it) => isLondon(it.text) && !isExcluded(it.text) && (!f.britishOnly || isBritish(it.text)));
        report.push(`✓ ${f.name}: ${all.length} read, ${kept.length} about London`);
        return kept;
      } catch (err) {
        report.push(`✗ ${f.name}: ${err.message}`);
        return null;
      }
    })
  );

  const live = results.some((r) => r !== null);
  let items = results.filter(Boolean).flat();
  if (!live) items = fallbackItems.map((i) => ({ ...i, excerpt: i.excerpt || '' }));

  // Same story from several outlets: keep the one from the higher-priority outlet (then the earliest).
  items.sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || new Date(a.date || 0) - new Date(b.date || 0));
  const unique = [];
  let dupes = 0;
  for (const it of items) {
    const k = keywords(it.title);
    if (unique.some((u) => sameStory(u.k, k))) { dupes++; continue; }
    unique.push({ ...it, k });
  }
  items = unique.map(({ k, text, rank, ...rest }) => rest);

  items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  items = items.slice(0, MAX_ITEMS);

  console.log('\n[The Wire] feed report\n  ' + report.join('\n  ') + `\n  → ${items.length} stories after filtering (${dupes} duplicates removed)` + (live ? '' : '\n  → no live feeds') + '\n');
  cache = { items, live, report };
  return cache;
}

export const formatDate = (d) => {
  if (!d) return '';
  const date = new Date(d);
  if (isNaN(date)) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
export const _test = { isLondon, isExcluded, isBritish, sameStory, keywords };
