/* Download redirect: mirror first, fallback if the mirror can't serve the file.
   Used by redirectNN.html: <script src="dlmirror.js" data-mirror=URL data-fallback=URL data-size=BYTES>.
   A HEAD request reads the file size on the mirror (needs the mirror's Access-Control-Allow-Origin header).
   The mirror is used only if it answers within 3 s with the expected size; otherwise the fallback.
   Without JavaScript, the page's <noscript> refresh goes to the fallback. */
(function () {
  var s = document.currentScript || document.querySelector('script[data-mirror]');
  var mirror = s.getAttribute('data-mirror');
  var fallback = s.getAttribute('data-fallback');
  var size = s.getAttribute('data-size');
  var done = false;
  var ctl = null;

  function go(url) {
    if (done) { return; }
    done = true;
    var a = document.getElementById('dllink');
    if (a) { a.href = url; }
    window.location.href = url;
  }

  var timer = setTimeout(function () {
    if (ctl) { ctl.abort(); }
    go(fallback);
  }, 3000);

  try {
    ctl = window.AbortController ? new AbortController() : null;
    fetch(mirror, { method: 'HEAD', mode: 'cors', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        clearTimeout(timer);
        go(r.ok && r.headers.get('Content-Length') === size ? mirror : fallback);
      })
      .catch(function () {
        clearTimeout(timer);
        go(fallback);
      });
  } catch (e) {
    clearTimeout(timer);
    go(fallback);
  }
})();
