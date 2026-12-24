# Hesed Words — Page Conventions (Direction A)

> **AUTHORITATIVE AND COMPLETE.** This is the full conventions file, not an extract.
> It serves publicly at https://hesedwords.com/CONVENTIONS.md and the repo copy at
> the root is the same file. Full text current as of 16 September 2026 — if you are
> holding a paste older than that, check the live file for changes since.
>
> **Fetch this as raw text rather than relying on a paste:**
> `https://raw.githubusercontent.com/normreed-tas/hesedwords/main/CONVENTIONS.md`
> Always current, and reachable from sandboxes that whitelist GitHub but not arbitrary
> hosts. `CONTEXT.md` carries the full set of URLs and the working protocol — give a new
> project that one file and nothing else.
>
> **This file ends with a READ-TOKEN line**, a hash of its own content. If you cannot
> quote it, you have not read to the end: say so rather than reporting any spec as
> absent. Two sessions quoting different tokens are holding different files.
>
> **A fetched summary is not a substitute for this file.** Some tools return a
> paraphrase of a fetched page rather than its text. Nearly everything here only works
> verbatim: the nav and footer markup, the three finished disclaimer variants, the
> footnote id placement, the glossary slug list, the PDF-download block. A summary of
> any of those will produce plausible, wrong HTML with nothing to signal the error. If
> what you are holding describes this file rather than reproducing it, you do not have
> it. Obtain the full text before building.
>
> Targeted questions against the live URL are reliable where a whole-file fetch may not
> be — asking for one markup block or one list returns it accurately. Use that to check
> whether a specific spec has moved; do not use it to load the file.
>
> *Maintainer: bump the date above on every substantive edit. An unbumped date is a
> confident false signal, worse than no date. `node tools/check-doc-dates.js` checks it.*

Give this file (or the fenced block below) to any assistant generating a page for
the site, so new pages arrive matching the live site and need no nav/footer fixes.

This describes the **current** design system ("Direction A" — cool bone paper, dark
slate hero/footer, oxblood accent, brass reserved for Hebrew + numerals, Newsreader/IBM
Plex Mono/Frank Ruhl Libre). The site was fully redesigned into this system in August
2026; the previous Cinzel/parchment design is preserved read-only at `/old/` (see
"The old design" below) — do not build new pages in that style.

---

## Paste-in block

````
SITE CONVENTIONS — match these exactly.

BYLINE: always "Norm Reed" (never "Norman Reed").

SHARED STYLESHEET: every page links the shared tokens file — do not inline a
reimplementation of nav/footer/article CSS. Include in <head>:
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..700;1,6..72,200..700&family=IBM+Plex+Mono:wght@400;500&family=Frank+Ruhl+Libre:wght@300..700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/css/tokens.css" />
<body class="hw"> — the "hw" class is required; tokens.css scopes almost everything under it.

Page-specific styling (drop caps, callouts, one-off boxes) goes in a <style> block in
the page's own <head>, built from the shared CSS custom properties (--paper, --paper-hover,
--ground, --ink, --muted, --hairline, --oxblood, --oxblood-dark, --brass, --font-serif,
--font-mono, --font-heb) — never hardcode a hex value that already has a token.

NAV — use this exact markup near the top of <body>. Add class="current" to the one
link matching this page's section (Reflections / Articles / Word Studies / Books /
Glossary / Resources). Do NOT include a "Contact" or "Home" item — the wordmark is the
home link.

<header class="hw-nav">
  <div class="hw-nav-inner">
    <a href="/index.html" class="hw-wordmark">
      <span class="name">HesedWords</span>
      <span class="heb">חֶסֶד</span>
    </a>
    <nav>
      <a class="current" href="/reflections.html">Reflections</a>
      <a href="/articles.html">Articles</a>
      <a href="/word-studies.html">Word Studies</a>
      <a href="/books.html">Books</a>
      <a href="/glossary.html">Glossary</a>
      <a href="/resources.html">Resources</a>
    </nav>
  </div>
</header>

FOOTER — every page, last thing before </body>. Reuse verbatim (including the
"Previous design" link, which points at the old-design snapshot):

<footer class="hw-foot">
  <div class="hw-foot-inner">
    <div>
      <div class="hw-foot-word">HesedWords</div>
      <div class="hw-foot-tag">Hesed words. Written for the road.</div>
    </div>
    <div><a href="/about.html">About</a><br><a href="/contact.html">Contact</a><br><a href="/follow.html">Follow</a><br><a href="/old/index.html">Previous design</a></div>
    <div>Onesimus Foundation<br>Hobart, Tasmania<br>© Norm Reed</div>
  </div>
</footer>

READING PAGES (reflection / article / word study / book chapter) — standard skeleton:

<article class="hw-article">
  <div class="hw-article-grid">
    <div class="hw-article-meta">
      <div class="kind">Reflection</div>       <!-- or Article / Word Study / Book -->
      <div>Psalm 62</div>                       <!-- scripture reference -->
      <div>9 Aug 2026</div>                     <!-- date, "D Mon YYYY" -->
      <div class="byline">Norm Reed</div>
    </div>
    <div>
      <h1>Page Title</h1>
      <div class="hw-article-body">
        <!-- prose: <p>, <p class="verse"> for scripture quotes, <p class="pull"> for
             pull-quotes, <blockquote> for longer quoted passages, .hw-selah block,
             a.gloss links -->
      </div>
    </div>
  </div>
</article>

GLOSSARY LINKS (standing practice) — whenever the piece uses a Hebrew OR Greek word
that has a glossary entry, make its FIRST mention a link to the glossary; leave every
later mention as plain <em>. Only link words that actually exist in the glossary.
Deep-link form (class="gloss" is already styled by tokens.css, no extra CSS needed):
  <a class="gloss" href="/glossary.html#hesed"><em>hesed</em></a>
The href fragment is the word's transliteration, letters only; the glossary's
hash-matcher resolves it against the term id (seed_<slug>) or transliteration, so
#mishpat opens seed_mishpat. Confirmed slugs include:
hesed, emunah, mishpat, tzedakah (NOTE: spelled with a k, not q), rahamim, tuv,
shem, derek, torah, lev, chanan, shalom, shuvah, zakar, sod, selichah, shamar,
selah, hevel (note: some pieces spell hevel "hebel" — the glossary slug is #hevel),
yada, da'at (TWO separate entries, not one paired one: #yada and #da'at both resolve —
see the note below), emet, paga, argos, ta'am, nashaq, sava, sakal,
chokmah, anavah, gibbor, rachash, mashak, eleos, charis, aletheia, agape, rasha, tzaddiq,
hagioi (paired entry with hagios, filed under the plural since that's the form articles use),
batach, menuha, yachad, nachalah, qavah, qeren, barak, shub (slug for the phrase "shub shebut"),
mizmor, shir, maskil, miktam, tephillah, tehillah (the six psalm-heading labels),
yirat (slug for the phrase "yirat Adonai"), neder, gur, kavod, ruth (a proper name, not a
transliterated word — scope exception since the whole point of its companion article is
that "Ruth" is the standing picture of hesed).
Added 12 Dec 2026, Greek words from Hebrews: prosphatos, aklines, sabbatismos, nothros, ogkos, euperistatos, teleiotes, agon.
Added 13 Dec 2026, from John: zoe, aionios (two separate entries).
NOTE: this list has previously fallen out of sync with the actual glossary — if a word looks
plausible but isn't listed here, grep glossary.html for its slug before assuming it needs
seeding.
If unsure of a slug, still use the natural transliteration — the glossary matches
on the transliteration, so close spellings resolve.
DA'AT / YADA — this line previously said "paired entry, slug #yada", which was wrong and
caused a working link to be reported as broken. There are two entries: seed_daat
(transliteration "da'at") and seed_yada (transliteration "yada / da'at"). Both resolve, so
#da'at and #yada are each safe to link. They do overlap, and whether they should merge is
an open question for the maintainer — until it is settled, link whichever word the piece
actually uses and do not "correct" one to the other.

AI DISCLAIMER — articles, word studies, and books carry this block near the end of
the .hw-article-body (reflections usually do not). Three finished variants. There is
nothing to edit: pick the one matching the page's kind and paste it verbatim inside a
<div class="hw-disclaimer">.

  Articles AND word studies — a word study takes "This article"; do not invent a
  fourth variant for it:
<p>This article did not begin with artificial intelligence. It began with years of ministry, reading, prayer, suffering, and conversation.</p>
<p>During its development, AI became a conversation partner. It challenged assumptions, tested arguments, suggested structures, and helped refine expression. Many of the words here emerged through that dialogue.</p>
<p>The experiences, convictions, interpretations, and conclusions remain my own.</p>

  Books:
<p>This book did not begin with artificial intelligence. It began with years of ministry, reading, prayer, suffering, and conversation.</p>
<p>During its development, AI became a conversation partner. It challenged assumptions, tested arguments, suggested structures, and helped refine expression. Many of the words here emerged through that dialogue.</p>
<p>The experiences, convictions, interpretations, and conclusions remain my own.</p>

  Reflections — rare, since reflections usually carry no disclaimer at all:
<p>This reflection did not begin with artificial intelligence. It began with years of ministry, reading, prayer, suffering, and conversation.</p>
<p>During its development, AI became a conversation partner. It challenged assumptions, tested arguments, suggested structures, and helped refine expression. Many of the words here emerged through that dialogue.</p>
<p>The experiences, convictions, interpretations, and conclusions remain my own.</p>

DRIFT NOTE. This replaces an earlier form: one block opening "These reflections did
not begin…", plus an instruction to adjust the wording where the piece called for it.
The instruction was not wrong, and it was not ignored through carelessness — but a
template plus "edit this" reliably produces the template unedited, and the plural
opening reached six non-reflection pages before it was caught. Finished variants
remove the chance to get it wrong, so do not reintroduce a single block with an
adjust-as-needed note.
Two wording changes carried through every variant, beyond the opening line:
"the development of this manuscript" became "its development", because no single page
is a manuscript; and "the words that follow" became "the words here", because the
block sits at the foot with nothing following it.
One documented exception: books/who-would-have-thought.html opens "This story",
which is deliberate and accurate for a narrative written for younger readers. It
carries the two wording changes above like everything else. Leave it as it is.
books/when-mercy-and-truth-met.html carries an entirely separate single-paragraph
acknowledgement naming the Onesimus Foundation — not this block at all, and not to be
replaced with it.

COPYRIGHT — before hosting or quoting any third-party text (not Norm's own writing),
check whether the author is public domain. Confirmed public domain sources already on
the site: James Hudson Taylor (d. 1905), Bernard of Clairvaux (12th c.), C.H. Spurgeon
(d. 1892). Authors who died after 1955 or so are very likely still in copyright — do
NOT host their full text. Instead: a resource-card description, one short attributed
quote (a sentence, not a paragraph), and a link out to a legitimate third-party page
about the work (never a URL you can't verify — ask the maintainer for one, don't invent
it). See resources.html's "The Weight of Glory" (C.S. Lewis) card for the pattern.
Where a piece is substantively ABOUT a copyrighted work — criticism or review, which is
stronger ground than illustration — two or three short attributed quotes across the
article is the ceiling. Choose them deliberately; don't let favourites accumulate.

DELIVER ONE FILE — the deploy page, linking /css/tokens.css exactly as above.
Opened on its own, outside the site, it renders as unstyled black-on-white text,
because the stylesheet lives on the server. That is correct and expected — do not
"fix" it by inlining, and do not send a second inlined copy.

(This replaces an earlier two-file rule that asked for a -PREVIEW copy with tokens.css
pasted in, fetched from hesedwords.com. Drop it: a drafting session generally cannot
reach the site, and a stylesheet fetched from the deployed site is wrong anyway
whenever tokens.css has local changes that have not been pushed.)

Previews are built repo-side instead, from the working-tree stylesheet:
  node tools/build-preview.js reflections/some-piece.html
which writes some-piece-PREVIEW.html beside it. *-PREVIEW.html is gitignored and must
never be committed — it goes stale the moment tokens.css changes, and it defeats the
shared-stylesheet rule.

DO NOT create a card or landing-page/manifest entry yourself — just build the page.
The card copy and manifest entry are added separately by the maintainer.
````

---

## Maintainer notes (not for the generating prompt)

- **Deploy:** GitHub Pages, auto-deploys on push to `main`. (Not Cloudflare — Cloudflare
  only handles DNS.) If a deploy fails with "Deployment failed, try again later," it's a
  transient Pages issue — push an empty commit to re-trigger:
  `git commit --allow-empty -m "Trigger Pages redeploy"; git push`
  If it stalls in "Queued" for many minutes, cancel and push an empty commit.
- **Branches:** `main` is the live Direction A site. `old-site` is a frozen snapshot of
  the previous design, kept as a full backup — do not develop on it. A static copy of
  that same old design also lives at `/old/` inside `main` (its internal links are
  rewritten to stay under `/old/`), purely so a human can browse the previous design
  live at hesedwords.com/old/ for comparison. Don't add new content to `/old/` — it's a
  frozen comparison copy, not a second live site.
- **Preview files:** the `-PREVIEW` copies are throwaway and built repo-side with
  `node tools/build-preview.js <path/to/page.html>`, which inlines the working-tree
  `css/tokens.css`. Don't commit them; they exist only to be looked at before the real
  page ships. `.gitignore` carries `*-PREVIEW.html` so a stray one can't be published by
  accident. The drafting session does not supply previews — it sends the deploy page only.
- **Home page panels:** `index.html`'s "Current reading" ledger (`#current-reading`,
  built from `.hw-row` blocks) should have its newest entry updated whenever a new
  **reflection OR article** is published. It holds **exactly two rows, sorted by the
  piece's own date, newest first** — add the new row and drop the older of the two.
  (Until 3 Sep 2026 this panel carried reflections only, and this entry said so. It now
  takes whichever two reading pieces are most recent regardless of kind — `Still Counting`
  was the first article in it. A new article can therefore push out a reflection published
  the day before, which is intended.)
  The `.kind` line in each row is the **book**, not the piece type — "Matthew", "Psalms",
  "Chronicles" — so an article row looks no different from a reflection row.
  Order by the DATE IN THE META BLOCK, not by arrival: pieces are sometimes finished out
  of sequence and land with a date older than the row already sitting there, in which case
  the new one goes *second*. The same applies to the article cards in `articles.html` and
  every `-data.js` manifest.
  **`node tools/build-site-index.js` now checks this and exits non-zero if the panel is
  out of order or does not hold exactly two rows.** It was made a check on 12 Sep 2026
  after the same mistake twice in two days. Both directions have occurred — putting the
  newcomer on top when its date is older, and (more often) dropping it into whichever slot
  the removed row vacated. The common cause is editing by POSITION instead of by date, so
  a prose warning was never going to catch it. The check lives in the index build because
  that is already the mandatory last step of any commit adding a piece, so it cannot be
  skipped separately.
- **Bump the header date when you edit this file or `COLLABORATION.md`.** Both carry
  "Full text current as of <date>". Since 16 Sep 2026 drafting projects fetch these files
  rather than holding a paste, so the date is no longer a staleness signal — the
  READ-TOKEN at the foot is what proves which version a session holds. The date remains a
  human-readable record of when the content last moved, and an unbumped one is still a
  confident false signal. `node tools/check-doc-dates.js` compares each header against
  that file's own last commit and exits non-zero when they disagree; run it before
  committing a change to either. It also verifies the read-token stamps.
- **`SITE-INDEX.md` is generated — never hand-edit it.** Rebuild with
  `node tools/build-site-index.js` from the repo root as the LAST step of any commit
  that adds or retitles a piece, so it never drifts from the manifests it is built
  from. It lists every piece with date, scripture, themes and summary, and ends with
  a theme index mapping each theme to everything carrying it.
  Its purpose is the drafting session, which cannot hold a 140-piece site in mind:
  before writing, check whether the subject already exists, and check the theme index
  for a companion. *Blue Blazers* shipped with no companion line because nothing looked
  like a pair — `reflections/pride.html` was squarely the same subject and already had an
  article of its own. The theme index would have shown it at once.
  **`SITE-INDEX-BRIEF.md` is generated alongside it** — the same inventory at a tenth the
  size, one line per piece, small enough to read whole. Use the brief for "does this
  already exist?" and the full index for themes and companions. Both are fetched from
  `raw.githubusercontent.com`; see `CONTEXT.md`.
- **Reflections listing** is generated from the `ARTICLES` manifest in
  `js/reflections-data.js` (loaded via `<script src>` by `reflections.html`) — NOT
  inline in the page. Edit that file when adding a reflection, newest first.
- **Word Studies listing** is generated from the `STUDIES` manifest in
  `js/word-studies-data.js` (loaded via `<script src>` by `word-studies.html`). Each
  study: one object (id `ws-slug`, `lang` "hebrew"/"greek", plus `date`, `scripture[]`,
  `themes[]` — used by the combined home-page index).
- **Combined home-page index** (site-wide "Browse everything" grid on `index.html`,
  powered by `js/browse.js`) reads from FOUR files in `js/`: `reflections-data.js`,
  `word-studies-data.js`, `articles-data.js`, `books-data.js`. The first two are the
  single source of truth for their own listing pages (see above). The last two are
  metadata MIRRORS — `articles.html` and `books.html` remain hand-written HTML cards.
  **Whenever you add a new article or book card by hand, also add a matching entry to
  the corresponding `-data.js` file** (title, url, date, scripture[], themes[], summary)
  or it won't appear in the combined index. Do not rename the class names `browse-*`
  used in `css/tokens.css` — `js/browse.js` injects markup against those exact selectors.
- **RSS:** `feed.xml` at the repo root is the reflections feed (linked from the home
  page via `follow.html`). When adding a new reflection, add one `<item>` at the TOP:
  title, absolute link + guid (same URL), pubDate in RFC-822 form (e.g.
  `Sun, 09 Aug 2026 06:00:00 +1000`), an `<enclosure>` + `<media:thumbnail>` pair
  pointing at `https://hesedwords.com/images/feed-banner.png`, and a one-sentence
  description (reuse the manifest summary, shortened). Keep roughly the 15–16 most
  recent items; drop the oldest when adding.
- **Feed images:** `images/feed-banner.png` (1200×630) and `images/feed-icon.png`
  (512×512) are reused site-wide in `feed.xml` — don't regenerate per upload.
- **In-page PDF link.** Any article with a companion PDF needs a download link on the
  page itself, not just on the listing card. It is now fully styled in `tokens.css`, so
  **add no page-local CSS for it** — this exact markup and nothing else:
  ```html
  <div class="pdf-download">
    <a href="/articles/pdf/<slug>.pdf" target="_blank" rel="noopener">Download as PDF</a>
  </div>
  ```
  **Placement:** last of the closing blocks, so the foot of an article runs
  `.hw-notes` → `.hw-disclaimer` → `.pdf-download`, with a foot-placed `.hw-companion`
  line after it. This describes the FOOT only — it is not an instruction about where a
  companion line lives. Plenty of pieces carry theirs at the top instead (see below); on
  those the chain simply ends at `.pdf-download` and nothing needs moving.
  It renders as a small centred mono link, deliberately understated. Do NOT build a
  bordered or tinted box for it — a `.pdf-box` / `.hw-pdf` panel placed above the notes
  has arrived twice and been normalised twice. Articles predating the shared rule still
  carry an identical copy of the CSS in their own `<style>`; that is duplication being
  cleared, not a pattern to copy.
- **Resource pages** (`resources/*.html`) intentionally keep the OLD Cinzel/parchment
  styling, not Direction A — they're public-domain classical texts, and the older look
  suits reprinted historical material. `resources.html` itself (the index/listing page)
  IS Direction A, using `.resource-card`. Do not convert the individual resource reading
  pages to Direction A unless specifically asked.
- **Pages that legitimately do NOT link `/css/tokens.css`.** The shared-stylesheet rule
  has a small set of deliberate exceptions. An audit that flags one of these as a stray
  `-PREVIEW` copy or a broken page is wrong — leave them alone unless asked to convert:
  - `/old/**` — the frozen previous-design snapshot.
  - `resources/*.html` — the reprinted classical texts described above.
  - `books/the-oldest-loneliness.html` — deliberately in **Onesimus Foundation house
    style** (navy/teal/Arial, not Direction A). It is a pastoral book written for people
    in prison, presented as Onesimus material rather than as a Hesed Words reading page.
  - `books/who-would-have-thought-illustrated.html` — a **self-contained illustrated
    edition** with its own honey/sky/rose palette and five base64-embedded fonts (which
    is why the file runs to several MB). It is built to survive being printed or passed
    around offline, so it embeds everything and styles its own `.hw-nav`/`.hw-foot`
    instead of relying on the server's stylesheet.
  - `reflections/jonah-2-8-poster.html` — a standalone A4 printable poster, with no site
    nav or footer at all.
  - `articles/hesedwords-article-template.html` and `articles/article-card-snippet.html`
    — not pages; a template (still carrying `{{PLACEHOLDER}}` tokens) and a markup
    snippet kept for reference.

- **Share block and link previews (added 14 Dec 2026). Do not hand-build either.**
  Every reading page (reflection, article, word study, book) ends its closing sequence
  with a share block: `.hw-notes` → `.hw-disclaimer` → `.pdf-download` →
  **`.hw-share`**, with a foot-placed `.hw-companion` still after it. The block reads
  "Know someone who'd value this?" followed by Share… (phones only), Email, WhatsApp,
  Facebook and Copy link. There is no Instagram button, because no web link shares
  into Instagram: on a phone Share… reaches it, on a computer Copy link does.
  - **The block is built by `js/share.js`** when the page loads. A drafted page must
    NOT contain `.hw-share` markup. Wording and links are changed in that one file.
  - **The `<head>` tags are written by `tools/stamp-share.js`**, between the comments
    `<!-- share:start … -->` and `<!-- share:end -->`: the canonical link, the Open
    Graph tags (`og:title`, `og:description`, `og:url`, `og:image`, `og:type`),
    `twitter:card`, and the `<script src="/js/share.js" defer>` tag. A drafted page
    must NOT carry these either; leave them out and they are added at publication.
    `tools/build-site-index.js` runs the stamp every time, so a new page gets its
    block when the index is rebuilt. Running it again is safe: the block is replaced.
  - **What the preview shows:** the page's `<title>` (without " — HesedWords") and its
    own `<meta name="description">`. So write that description as the one sentence you
    would want under the link in WhatsApp. The image is `images/feed-banner.png`, or
    for a book its cover (`images/books/<slug>-cover.jpg`) when there is one.
  - **Listing pages get neither** (home, reflections.html, articles.html and so on).
  - **Books:** one page per book, so the block appears once, at the end of the book.
  - **Styling** is in `css/tokens.css` (`.hw-share`): a small centred mono line like
    the PDF link. No box, no logos, no third-party scripts.
  - **In the PDF** the buttons are replaced by one line, added by
    `tools/render-pdf.js`: "Read and share online: hesedwords.com/<path>". No page
    carries that line by hand.

## Established patterns for long-form / paired pieces

- **Selah block**: `<div class="hw-selah">` with `.rule` / `.word` / `.rule` children —
  already fully styled by tokens.css, no per-page CSS needed. Use for a personal,
  reflective pause in a reflection. The block is the ornamental divider; the reflective
  text follows it as ordinary `<p>`.
- **Pull-quotes**: `<p class="pull">` — already styled (large italic, dark ink). Rules
  of use: maximum two or three per piece; never lifted from a Selah block; never placed
  on the same screen as its own occurrence in the prose — set it further down (or ahead,
  if it foreshadows) so the repetition reads as a bridge, not an echo. Reserve for
  sentences carrying the piece's actual argument, not for decoration. In a piece under
  roughly 900 words there is nowhere to put one legitimately — leave them out.
  At least one pull-quote in any piece should be Norm's own sentence rather than a
  quoted author's, or the page reads as though it quotes its way to its conclusion.
- **Scripture quotes**: `<p class="verse">` for a short quoted line inline in prose
  (oxblood left border, italic); `<blockquote>` (page-local CSS, border-left +
  italic + muted color) for a longer quoted passage set off from the text — see
  `reflections/kept-anyway.html` for a worked example of both used together (epigraph
  as blockquote, single citation line as `.verse`). Reserve `.verse` for text the piece
  is presenting AS scripture at that moment: if a phrase is quoted before the piece
  reveals it is scripture, the oxblood border gives the reveal away — set it as plain
  italic until the citation arrives.
- **Footnotes.** Numbered per-article from 1, `.hw-notes` sitting above the AI
  disclaimer. Both ends are already styled — add no page-local CSS. Use this exact
  markup, because the id placement is what makes the round trip work:
  ```html
  <!-- marker, immediately after the punctuation -->
  <sup class="fn" id="fnref1"><a href="#fn1">1</a></sup>

  <!-- note, inside <div class="hw-notes"> -->
  <p class="n"><span class="num">1</span> Note text. <a class="back" href="#fnref1" id="fn1">&#8617;</a></p>
  ```
  The marker's `id` goes on the `<sup>`, not the inner `<a>`; the note's `id` goes on the
  back-arrow. Both have been got wrong: an `<ol><li>` note list loses the `.n`/`.num`
  styling, and a note with no `id` at all leaves the back-arrow pointing at nothing.
  Check both directions resolve before shipping.
- **Cross-links between companion pieces**: `.hw-companion` (already styled, italic
  muted line with an oxblood link) for a single inline sentence pointing to a paired
  article/reflection. One line may carry two links where a piece has two companions.
  Mark it up as `<p class="hw-companion">` **inside** `.hw-article-body` — as a `<div>`
  outside the body it escapes the body's 64ch measure and, at the top of a page, lands
  above the body's top rule, so it runs wider than the prose and reads as part of the
  header rather than the piece.
  **Placement is a judgement call, not a rule — top and foot are both correct.**
  Put it at the FOOT by default: it reads as "where to go next".
  Put it at the TOP, directly under the `<h1>`, when the piece ends on something a
  pointer would blunt — a closing `.verse`, or a deliberate final landing. *Love Your
  Enemies* requires it at the top for exactly this reason: its last line is a `.verse`
  with nothing after it. Where a set of pieces is published together and none is
  obviously primary, the top also works as orientation, saying *this is one of three*
  before the reader starts.
  Do not move an existing companion line without a reason of this kind — the placement
  is usually deliberate.
- **Books / long-form works** — establish a page-local `<style>` for structural
  components as needed (`.toc`, `.chapter-heading`, `.part-divider`, `.callout`,
  `.definition-box`, etc.), built from the shared CSS variables. There is no single
  fixed "book template" — each book's one-off components should still key off
  `--brass`/`--oxblood`/`--hairline`/`--font-mono` so they read as the same site. See
  `books/he-has-told-you.html` for the fullest example of this pattern, and
  `books/who-would-have-thought.html` for an example of deliberately deviating from the
  site's default type size (larger body text, ragged-right) for a younger readership —
  a legitimate page-local override when the audience calls for it.

## PDF companions

**Companion PDFs are rendered repo-side, by Claude Code, from the built article** — not
supplied ready-made by the drafting session. (This reverses the earlier arrangement, where
they arrived as finished files from a separate Claude session working off the manuscript.)
The reason is drift: a PDF rendered from the manuscript is a second, independent rendering
path, so any later edit to the article silently leaves the two saying different things. A
PDF rendered from `articles/<slug>.html` and the live `css/tokens.css` cannot drift, and can
be regenerated at any time by re-running the render. It also lets the file and both of its
links — the in-page block and the card's Download PDF — land in one commit, with no window
where one exists without the other.

So the drafting session does not need to produce a PDF. Prose final is enough; the render
happens at build.

**Use `tools/render-pdf.js`. Do not hand-roll the render.**

```
PW=$(for d in "$LOCALAPPDATA"/npm-cache/_npx/*/node_modules; do [ -d "$d/playwright" ] && echo "$d" && break; done)
NODE_PATH="$PW" node tools/render-pdf.js articles/<slug>.html
NODE_PATH="$PW" node tools/render-pdf.js books/<slug>.html
```

Output goes to the conventional place for the page's kind without being asked:

| page | PDF |
|---|---|
| `articles/<slug>.html` | `articles/pdf/<slug>.pdf` |
| `word-studies/<slug>.html` | `word-studies/pdf/<slug>.pdf` |
| `books/<slug>.html` | `books/<slug>.pdf` |

Books keep their PDF beside the page because that is where the existing nine already
live; articles and word studies use a `pdf/` subfolder. The word-studies row was added
on 10 Sep 2026 with `zakar`, the first word study to carry a PDF at all — before that
the case was undefined, and a page arrived pointing at `/articles/pdf/zakar.pdf`, which
would have 404ed. A word study is not an article; do not file its PDF under `articles/`.

The script exists because this render was typed out by hand every time, and the same
three things went wrong every time: the wrong npx cache dir picked for Playwright (a
`| head -1` glob silently takes one without it and fails with "Cannot find module
'playwright'"), `printBackground` left off so every Selah rule and filled block vanished,
and one of the screen-only elements forgotten. Those are settled in the script now. It
also inlines the working-tree `css/tokens.css` — a `file://` page cannot fetch
`/css/tokens.css`, and the deployed copy is wrong whenever tokens.css has unpushed changes.

What it handles, so you do not have to: stripping site nav, site footer, any
`.hw-companion` line, the share block (replaced by a single "Read and share online:
hesedwords.com/<path>" line) and the in-page PDF-download block from a separate print copy (not
via `@media print` on the live page — background suppression and the cross-link box are
unreliable that way); a white page background rather than the site's paper tone, which
reads muddy and costs ink; hiding footnote backlinks and the dotted rule under `a.gloss`,
both screen affordances that do nothing on paper; and pagination — `orphans`/`widows` so
a paragraph cannot spill a single line onto the next page, `break-after: avoid` on
headings, and `break-inside: avoid` on the notes and disclaimer blocks.

**Page numbers** are ON for anything under `books/` and OFF elsewhere; override with
`--numbers` / `--no-numbers`. A six-page article does not need a folio. Chromium renders
the footer template in its own context — it inherits nothing from the page and web fonts
are unavailable there — which is why the folio's styling is inline with a generic
monospace stack. Every page is numbered including the first; Chromium offers no way to
skip it and `@page` margin boxes are not supported.

**Chapters start on a new page** — `.chapter-open` carries `break-before: page`, except
`.first`, which belongs with the title block. This was added after a chapter spilled one
line onto a page of its own.

A translation note (e.g. a memory verse quoted in older wording where the rest of the
piece uses ESV) counts as a footnote — mark the exception at first occurrence.

## Book covers and print booklets

**Every book has a cover**, and it appears in three places: as the card image on
`books.html`, at the top of the book's own page, and as the first page of its PDF. The
standard was set on 28 October 2026, when all fourteen books were given one. A new book is
not finished until it has a cover.

The work is split three ways, and the split matters: the image is Norm's, the words are the
drafting session's, and the type is set repo-side so that every cover in the series matches.

### What the drafting session supplies

At handover, with the book page, state:

- **The cover words**: the title exactly as it should appear on the cover, a subtitle (one
  line, sentence case; it is set in capitals), and optionally a short **cover paragraph**
  (two or three sentences) if the book should carry one on the front, as *Therefore* does.
- **The reader**: younger readers, teenagers, or adults. This decides the cover's tone.
- **A one-line image idea** for Norm's Canva brief: a real place or object that belongs to
  the book, not a symbol of it.

**Do not build cover markup into the page.** No cover image, no `<figure>`, no lettered
title block. The cover image is inserted repo-side when it exists.

**Do not write words into an image prompt.** The image carries no type at all.

### What Norm makes in Canva

One image per book, **with no words on it**:

- **Size:** 1748 × 2480 px (A5 portrait at print quality), saved as JPG.
- **Look:** a photograph in low, warm light (early morning or late evening), of a real
  place or object that belongs to the book. The illustrated edition of *Who Would Have
  Thought* is the one exception: it matches its own drawings, in watercolour.
- **Tone by reader:**
  - **Adults and teenagers: dark covers.** The top third is dark and quiet (sky, shadowed
    wall, deep water) for the title in white. The foot is dark and plain for the byline.
  - **Younger readers: light covers.** The top third is pale and quiet (morning sky, cream
    wall, plain paper) for the title in dark ink. The foot is pale and plain. Keep it soft,
    with low contrast and gentle colour.
- **Avoid:** close-up faces, any picture of Jesus, crosses used as a logo, stained glass,
  praying hands, open Bibles pouring light, doves. These read as stock religious imagery
  and break the series.
- **In Canva:** use Magic Media (Text to Image), Photo style, a portrait shape, and end
  every prompt with *"dark empty sky at the top, dark plain ground at the bottom, no text"*
  (or *"pale empty sky … soft light plain ground …"* for a light cover).

The file goes into `inbox/`, named `<slug>.jpg` if convenient. A zip of numbered Canva
exports is fine: match each image to its book by looking at it.

### What Claude Code does

1. **Look at the image before using it.** Confirm which book it is, and check it for a
   **watermark** or stray lettering. One of the first batch had faint Thai text across the
   middle and had to be regenerated. Check that the top and foot are quiet enough for type.
2. **Copy it** to `images/books/<slug>-cover.jpg`.
3. **Set the words** with `tools/render-cover.js`. It needs both playwright and pdf-lib
   on `NODE_PATH` (Windows separator `;`); pdf-lib is not a repo dependency, so install
   it in a scratch directory. The thumbnail for the card and the book page:
   ```
   node tools/render-cover.js images/books/<slug>-cover.jpg - - \
     --title "…" --subtitle "…" --byline "Norm Reed" --thumb images/books/<slug>-thumb.jpg
   ```
   Options: `--light` (dark ink and a cream wash, for younger readers' books), `--subtitle-large` (a bigger, heavier subtitle; use it when the subtitle names the Bible book, as every book on a Bible book should, and put a line break in the argument to set it on two lines), `--blurb "…"`
   (cover paragraph over the foot), `--align top|bottom` (shift an image clear of the
   words), `--png preview.png` (look at it). **Look at every thumbnail.** Long subtitles can
   run into the picture; shorten the subtitle or use `--align` rather than shrinking the type.
4. **The books page card** opens with
   `<a class="book-card-cover" href="/books/<slug>.html"><img src="/images/books/<slug>-thumb.jpg" …></a>`.
   Copy an existing card.
5. **The book page** gets the thumbnail as a `<figure class="web-cover">` at the top of
   `.hw-article-body`, hidden in print (`@media print { .web-cover { display: none } }`)
   because the PDF carries the cover as its own first page. Copy the block from any book page.
6. **The PDF.** Render the body, then put the cover in front of it with the same command,
   giving a body PDF and an output instead of `- -`:
   ```
   NODE_PATH="$PW" node tools/render-pdf.js books/<slug>.html inbox/body.pdf --numbers
   node tools/render-cover.js images/books/<slug>-cover.jpg inbox/body.pdf books/<slug>.pdf --title … [--light] [--blurb …]
   ```
   **Books are A4.** Add `--a5` only for a book that is also a printed booklet (the
   children's and young readers' books, step 7); A5 makes the type read larger on screen,
   which is right for those and wrong for the adult books.
   The cover is rendered without a page number (Chromium cannot skip the first folio, so it
   is a separate render merged in front), and is scaled automatically if the body is A4.
   Render to `inbox/` first when the body comes from `books/<slug>.html` directly; never
   write the body PDF over the live file.
7. **A printable booklet**, if the book has one, is imposed from that finished A5 PDF:
   ```
   node tools/impose-booklet.js books/<slug>.pdf books/<slug>-print.pdf
   ```
   Saddle-stitched, two A5 pages to each side of an A4 sheet: print double-sided, flipping
   on the **short edge**, fold, staple. Pages are padded with blanks to a multiple of four;
   aim for a multiple of four (32 is a good length) so there are no blanks. If a booklet
   was laid out with spreads in mind, add `--inside-blank` when the cover goes on, or every
   spread shifts by one page.

**For booklets, check the pages, not just the count.** Read each page's text (`pdftotext`,
or pdfjs) to confirm that each day or chapter starts on a fresh page, that no heading or
response box is stranded at a page foot, and that the cover carries no folio.

**An uploaded book page is checked against the published one before it is used.** On
28 October 2026 a drafting session's revision of *Therefore* turned out to be built from an
older copy, and would have silently undone four fixes Norm had approved three days before.
Diff the upload against `books/<slug>.html`, and apply only the changes it was meant to make.

## Checking any PDF

**Checking the result.** `pdftotext` IS available on this machine (`/mingw64/bin/pdftotext`),
so check the PDF itself rather than a proxy — `pdftotext -layout <file>.pdf out.txt` splits
pages on `\f`, which verifies page count, what lands at the top of each page, whether the
folio is present, and that the stripped elements are actually gone. An earlier version of
this note said the PDF could not be inspected from the shell and to screenshot the stripped
HTML instead; that was wrong. The script also leaves the print copy beside the PDF as
`<slug>-PRINT.html` (gitignored) if you do want to look at it rendered.
<!-- READ-TOKEN f3a3bc64 · 630 lines · if you cannot quote this line, you have not read this file to the end: say so rather than reporting anything as absent -->
