/* ================================================================
   SHARE BLOCK for reading pages (reflections, articles, word studies,
   books). One source for the markup: this script builds the block and
   puts it at the end of the closing sequence
     .hw-notes -> .hw-disclaimer -> .pdf-download -> .hw-share
   A companion line placed at the foot stays after it.

   Do NOT hand-build this block in a page. tools/stamp-share.js adds the
   <script> tag (and the link-preview tags) to every reading page.

   Plain links only. No third-party widgets or scripts are loaded.
   Wording and links are changed here, once.
   ================================================================ */
(function () {
  'use strict';
  var LEAD = 'Know someone who’d value this?';

  function build() {
    var bodies = document.querySelectorAll('.hw-article .hw-article-body');
    if (!bodies.length || document.querySelector('.hw-share')) return;
    var body = bodies[bodies.length - 1];

    var title = document.title.replace(/\s*[—–\-|·]\s*Hesed\s?Words\s*$/i, '').trim();
    var canon = document.querySelector('link[rel="canonical"]');
    var url = canon && canon.href ? canon.href : 'https://hesedwords.com' + location.pathname;
    var enc = encodeURIComponent;

    var wrap = document.createElement('div');
    wrap.className = 'hw-share';

    var lead = document.createElement('p');
    lead.className = 'hw-share-lead';
    lead.textContent = LEAD;
    wrap.appendChild(lead);

    var row = document.createElement('p');
    row.className = 'hw-share-links';
    wrap.appendChild(row);

    function add(el) { row.appendChild(el); }
    function link(label, href, newTab) {
      var a = document.createElement('a');
      a.textContent = label;
      a.href = href;
      if (newTab) { a.target = '_blank'; a.rel = 'noopener'; }
      return a;
    }
    function button(label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      return b;
    }

    // Share… : the phone's own share menu (WhatsApp, Messages, Instagram, email…).
    if (navigator.share) {
      var s = button('Share…');
      s.addEventListener('click', function () {
        navigator.share({ title: title, url: url }).catch(function () {});
      });
      add(s);
    }

    add(link('Email', 'mailto:?subject=' + enc(title) + '&body=' + enc(title + ' — ' + url)));
    add(link('WhatsApp', 'https://wa.me/?text=' + enc(title + ' ' + url), true));
    add(link('Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + enc(url), true));

    var c = button('Copy link');
    c.addEventListener('click', function () {
      function done() {
        c.textContent = 'Copied';
        setTimeout(function () { c.textContent = 'Copy link'; }, 1800);
      }
      function fallback() {
        var t = document.createElement('textarea');
        t.value = url;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(t);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, fallback);
      } else {
        fallback();
      }
    });
    add(c);

    // Placement: after the last closing block; else before a foot companion; else at the end.
    var closers = body.querySelectorAll('.pdf-download, .hw-disclaimer, .hw-notes');
    if (closers.length) {
      closers[closers.length - 1].after(wrap);
    } else {
      var last = body.lastElementChild;
      if (last && last.classList.contains('hw-companion')) body.insertBefore(wrap, last);
      else body.appendChild(wrap);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
