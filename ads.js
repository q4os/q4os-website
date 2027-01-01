// Counts useful clicks on our Google ads. Loaded by all normal pages, not by the forum and the download redirects.
// Does nothing unless the visitor came from our ad. A bar at the bottom of the page asks once and never blocks the page.
// Nothing is requested from Google and nothing is stored before the visitor answers OK or No.
// Until then the ad's click ID is passed on in the links between our pages, so the bar stays while the visitor browses.
// With OK, Google is contacted only on the download pages.
(function () {
  var TAG = 'AW-18666053356', LABEL = 'YkB6CNiYwNgdEOy91cRF';
  var box = null, loaded = false, DL = /\/(downloads[1-3]|dnt_download)\.html$/.test(location.pathname);
  var BASE = '', t = document.getElementsByTagName('script'), k; // BASE: the folder of this script = the top of the website
  for (k = 0; k < t.length; k++) { if (/\/ads\.js$/.test(t[k].src)) { BASE = t[k].src.replace(/ads\.js$/, ''); } }
  function page(a) { return (a.protocol + '//' + a.host + a.pathname).replace(/index\.html$/, ''); }
  function get() { try { return localStorage.getItem('q4ads'); } catch (e) { return null; } }
  function set(v) { try { if (v) { localStorage.setItem('q4ads', v); } else { localStorage.removeItem('q4ads'); } } catch (e) {} }
  function adId() { var m = location.search.match(/[?&](gclid|gbraid|wbraid)=[^&#]*/g); return m ? m.join('').slice(1) : ''; }
  function fromAd() { return /^AW-[0-9]+$/.test(TAG) && adId() !== ''; }
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function send() {
    if (loaded) { return; }
    loaded = true;
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', TAG);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG;
    document.getElementsByTagName('head')[0].appendChild(s);
    gtag('event', 'conversion', { send_to: TAG + '/' + LABEL });
  }
  function button(id, text, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.id = id;
    b.appendChild(document.createTextNode(text));
    b.style.cssText = 'margin:0 0 0 10px; padding:8px 0; width:80px; border:1px solid #FFF; background:#FFF; color:#3F4A63; font:inherit; font-weight:bold; cursor:pointer';
    b.onclick = fn;
    return b;
  }
  function answer(v) { set(v); if (box) { box.parentNode.removeChild(box); box = null; document.body.style.paddingBottom = ''; } if (v === 'yes' && DL) { send(); } }
  function ask() {
    box = document.createElement('div');
    box.id = 'q4ask';
    box.style.cssText = 'position:fixed; left:0; right:0; bottom:0; z-index:1000; box-sizing:border-box; max-height:100%; overflow:auto; padding:14px 20px; background:#5B6782; color:#FFF; font:14px/1.5 arial, sans-serif; box-shadow:0 -2px 12px rgba(0,0,0,0.35); text-align:left; transform:translateY(100%); transition:transform 0.4s ease';
    box.innerHTML = '<div style="max-width:860px; margin:0 auto"><div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end">' +
      '<p style="flex:1 1 300px; margin:0; padding:4px 10px 4px 0; line-height:1.5em; text-align:left">You came from an ad on Google. May we tell Google it was useful?</p>' +
      '<div style="flex:none; padding:4px 0"></div></div>' +
      '<details style="margin:2px 0 0 0"><summary style="cursor:pointer">What is sent</summary>' +
      '<p style="margin:0; padding:8px 0 0 0; line-height:1.5em; text-align:left">If you answer OK and open the downloads, a Google tag is loaded. It stores cookies with names starting with _gcl in your browser, for up to 90 days, and tells Google that you came from our ad and opened the downloads, together with your IP address and browser details. It isn\'t used for personalised ads. The recipient is Google Ireland Limited, which may also process the data in the United States and other countries, see <a href="https://policies.google.com/privacy">Google\'s privacy policy<\/a>. If you answer No, nothing is sent.</p>' +
      '<p style="margin:0; padding:8px 0 0 0; line-height:1.5em; text-align:left">Your answer is remembered in your browser. You can withdraw an OK at any time at the bottom of the home page. Responsible for the data is <a href="' + BASE + 'contact.html">Jupiter4 nadacni fond<\/a>, ICO 24066541, Jaromira Vejvody 1436, Zbraslav, 156 00 Prague 5, Czech Republic. You can ask us for a copy of your data, its correction, deletion, transfer or limited use at <a href="mailto:jupiter4@q4os.org">jupiter4@q4os.org<\/a>, or complain to the data protection authority in your country, in the Czech Republic the <a href="https://uoou.gov.cz/">Office for Personal Data Protection<\/a>.</p></details></div>';
    var d = box.getElementsByTagName('div')[2], l = box.getElementsByTagName('a');
    for (var i = 0; i < l.length; i++) { l[i].style.cssText = 'color:#FFF; background:none; text-decoration:none; border-bottom:1px dashed'; }
    d.appendChild(button('q4ok', 'OK', function () { answer('yes'); }));
    d.firstChild.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true" style="vertical-align:-1px; margin-right:7px"><path d="M2 8.5l4 4L14 3.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>OK';
    d.appendChild(button('q4no', 'No', function () { answer('no'); }));
    document.body.appendChild(box);
    document.body.style.paddingBottom = box.offsetHeight + 'px'; // the end of the page stays readable
    // slide in on the first page, stand still on the following ones
    if (BASE && document.referrer.indexOf(BASE) === 0) { box.style.transition = 'none'; box.style.transform = 'none'; }
    else { setTimeout(function () { if (box) { box.style.transform = 'none'; } }, 1000); }
  }
  function withdraw(p) {
    set(null);
    var c = document.cookie.split(';'), h = location.hostname.split('.').slice(-2).join('.');
    for (var i = 0; i < c.length; i++) {
      var n = c[i].split('=')[0].replace(/ /g, '');
      if (n.indexOf('_gcl') === 0) {
        document.cookie = n + '=; Max-Age=0; path=/';
        document.cookie = n + '=; Max-Age=0; path=/; domain=.' + h;
      }
    }
    p.style.display = 'none';
  }
  // hand the click ID over to our other pages, unless the visitor said No
  function carry(e) {
    var a = e.target, u;
    while (a && a.nodeName !== 'A') { a = a.parentNode; }
    if (!a || !a.href || get() === 'no') { return; }
    u = page(a);
    if (u.indexOf(BASE) !== 0 || !/^(shop\/?|[^\/]+\.html)?$/.test(u.slice(BASE.length)) || /\/redirect[0-9]+\.html$/.test(u)) { return; }
    if (!/[?&](gclid|gbraid|wbraid)=/.test(a.search)) { a.search = (a.search.length > 1 ? a.search + '&' : '?') + adId(); }
  }
  if (fromAd() && BASE) {
    document.addEventListener('click', carry);
    document.addEventListener('auxclick', carry); // middle button
    if (DL && get() === 'yes') { send(); }
  }
  if (get() === 'yes' && page(location) === BASE) {
    var p = document.createElement('p'), b = document.createElement('button');
    b.type = 'button'; b.id = 'q4withdraw';
    b.appendChild(document.createTextNode('Withdraw the consent to Google measurement'));
    b.style.cssText = 'padding:0; border:0; background:none; color:inherit; font:inherit; text-decoration:underline; cursor:pointer';
    b.onclick = function () { withdraw(p); };
    p.appendChild(b);
    document.getElementsByTagName('main')[0].appendChild(p);
  }
  if (fromAd() && !get()) { ask(); }
})();
