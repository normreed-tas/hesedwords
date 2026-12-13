/* ================================================================
   STAMP SHARE TAGS onto every reading page.

   Run from the repo root (build-site-index.js runs it for you):
     node tools/stamp-share.js

   For each page in reflections/, articles/, word-studies/ and books/
   it writes one marked block just before </head>:

     <!-- share:start ... -->
     canonical link, Open Graph tags, twitter:card,
     <script src="/js/share.js" defer></script>
     <!-- share:end -->

   The block is REPLACED on every run, so it is safe to run again and a
   change of title or description flows through. Nothing else in the
   page is touched; line endings are kept.

   Why a tool and not hand-written tags: link previews (WhatsApp,
   Facebook) are read by crawlers that do not run JavaScript, so the
   tags must be in the HTML itself; and 200 pages must agree.

   Where each value comes from:
     title        the page's <title>, without " — HesedWords"
     description  the page's own <meta name="description"> (the short
                  line the RSS feed uses); if a page has none, the
                  manifest summary, cut to about 200 characters
     url          https://hesedwords.com/<path>
     image        books: /images/books/<slug>-cover.jpg when it exists;
                  everything else: /images/feed-banner.png (1200x630)

   Listing pages (index, reflections.html, articles.html …) are not
   reading pages and are left alone. *-PREVIEW and *-PRINT files, and
   any file with "template" or "snippet" in its name, are skipped.
   ================================================================ */
const fs = require('fs');
const path = require('path');

const repo = path.resolve(__dirname, '..');
const SITE = 'https://hesedwords.com';
const DIRS = ['reflections', 'articles', 'word-studies', 'books'];
const BANNER = SITE + '/images/feed-banner.png';
const START = '<!-- share:start (written by tools/stamp-share.js; do not edit by hand) -->';
const END = '<!-- share:end -->';

function loadManifest(file, binding) {
  try {
    const src = fs.readFileSync(path.join(repo, 'js', file), 'utf8');
    return new Function(src + '\nreturn ' + binding + ';')();
  } catch (e) { return []; }
}
const summaries = new Map();
[['reflections-data.js', 'ARTICLES'], ['articles-data.js', 'ARTICLES_META'],
 ['word-studies-data.js', 'STUDIES'], ['books-data.js', 'BOOKS_META']]
  .forEach(([f, b]) => loadManifest(f, b).forEach(e => { if (e && e.url) summaries.set(e.url, e.summary || ''); }));

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’')
  .replace(/&lsquo;/g, '‘').replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”')
  .replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…').replace(/&nbsp;/g, ' ')
  .replace(/&middot;/g, '·').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n));
// Older pages end their <title> " | Hesed Words", " · HesedWords" and so on.
const SITE_SUFFIX = /\s*[—–\-|·]\s*Hesed\s?Words\s*$/i;
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function cut(s, n) {
  s = s.replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const t = s.slice(0, n);
  const stop = Math.max(t.lastIndexOf('. '), t.lastIndexOf('? '), t.lastIndexOf('! '));
  return stop > 80 ? t.slice(0, stop + 1) : t.slice(0, t.lastIndexOf(' ')) + '…';
}

let changed = 0, same = 0;
const problems = [];

for (const dir of DIRS) {
  const abs = path.join(repo, dir);
  if (!fs.existsSync(abs)) continue;
  for (const name of fs.readdirSync(abs)) {
    if (!/\.html$/i.test(name) || /-(PREVIEW|PRINT|COMBINED)\.html$/i.test(name)) continue;
    // Templates and paste-in snippets live beside the pages but are not pages.
    if (/template|snippet/i.test(name)) continue;
    const file = path.join(abs, name);
    const raw = fs.readFileSync(file, 'utf8');
    const nl = raw.includes('\r\n') ? '\r\n' : '\n';
    let s = raw.replace(/\r\n/g, '\n');
    if (!/<\/head>/i.test(s)) { problems.push(dir + '/' + name + ': no </head>'); continue; }

    const urlPath = '/' + dir + '/' + name;
    const tm = s.match(/<title>([\s\S]*?)<\/title>/i);
    const title = tm ? decode(tm[1]).replace(SITE_SUFFIX, '').replace(/\s+/g, ' ').trim() : '';
    if (!title) { problems.push(urlPath + ': no <title>'); continue; }

    const dm = s.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    let desc = dm ? decode(dm[1]).trim() : '';
    if (!desc) desc = cut(summaries.get(urlPath) || '', 200);
    if (!desc) desc = title;

    let image = BANNER;
    if (dir === 'books') {
      const cover = 'images/books/' + name.replace(/\.html$/i, '') + '-cover.jpg';
      if (fs.existsSync(path.join(repo, cover))) image = SITE + '/' + cover;
    }

    const block = [
      START,
      '<link rel="canonical" href="' + SITE + urlPath + '" />',
      '<meta property="og:type" content="article" />',
      '<meta property="og:site_name" content="HesedWords" />',
      '<meta property="og:title" content="' + attr(title) + '" />',
      '<meta property="og:description" content="' + attr(desc) + '" />',
      '<meta property="og:url" content="' + SITE + urlPath + '" />',
      '<meta property="og:image" content="' + image + '" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      '<script src="/js/share.js" defer></script>',
      END
    ].join('\n');

    const existing = s.indexOf(START);
    let next;
    if (existing >= 0) {
      const e = s.indexOf(END, existing);
      if (e < 0) { problems.push(urlPath + ': share:start without share:end'); continue; }
      next = s.slice(0, existing) + block + s.slice(e + END.length);
    } else {
      next = s.replace(/<\/head>/i, block + '\n</head>');
    }
    if (next === s) { same++; continue; }
    fs.writeFileSync(file, next.replace(/\n/g, nl));
    changed++;
  }
}

console.log('Share tags — ' + changed + ' page(s) written, ' + same + ' already current.');
if (problems.length) {
  console.log('Share tags — PROBLEMS:');
  problems.forEach(p => console.log('  - ' + p));
  process.exitCode = 1;
}
