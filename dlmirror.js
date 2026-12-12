/* Download redirect: mirror first, fallback if the mirror can't serve the file.
   Used by redirectNN.html: <script src="dlmirror.js" data-mirror=URL data-fallback=URL data-size=BYTES>.
   A HEAD request reads the file size on the mirror (needs the mirror's Access-Control-Allow-Origin header).
   The mirror is used only if it answers within 3 s with the expected size; otherwise the fallback.
   Browsers without fetch (old engines such as Trinity Konqueror's KHTML, IE11) can't check: they go to the mirror
   unchecked, as before (the fallback page works badly in KHTML).
   Without JavaScript, the page's <noscript> refresh goes to the fallback.
   Keep this file ES3-safe: no .catch, no querySelector, no arrow functions, no let/const. */
(function () {
  var s = document.currentScript, all, i;
  if (!s) {
    all = document.getElementsByTagName('script');
    for (i = 0; i < all.length; i++) {
      if (all[i].getAttribute('data-mirror')) { s = all[i]; }
    }
  }
  var mirror = s.getAttribute('data-mirror');
  var fallback = s.getAttribute('data-fallback');
  var size = s.getAttribute('data-size');
  var done = false;
  var ctl = null;
  var timer = null;

  function go(url) {
    if (done) { return; }
    done = true;
    if (timer) { clearTimeout(timer); }
    var a = document.getElementById('dllink');
    if (a) { a.href = url; }
    window.location.href = url;
  }

  if (typeof window.fetch !== 'function') {
    go(mirror);
    return;
  }

  timer = setTimeout(function () {
    if (ctl) { ctl.abort(); }
    go(fallback);
  }, 3000);

  try {
    ctl = window.AbortController ? new window.AbortController() : null;
    window.fetch(mirror, { method: 'HEAD', mode: 'cors', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        go(r.ok && r.headers.get('Content-Length') === size ? mirror : fallback);
      }, function () {
        go(fallback);
      });
  } catch (e) {
    go(fallback);
  }
})();
