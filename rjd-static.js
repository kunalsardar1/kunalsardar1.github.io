/* Remote Job Drop static helpers: email alerts form (saved to the RJD sheet via the jobs web app). */
(function () {
  function dataUrl() {
    try { return JSON.parse(document.getElementById('rjd-config').textContent).jobsDataUrl || ''; } catch (e) { return ''; }
  }
  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (!f || f.id !== 'rjd-email-form') return;
    ev.preventDefault();
    var inp = f.querySelector('input[type="email"]');
    var em = String(inp && inp.value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { if (inp) inp.focus(); return; }
    var url = dataUrl();
    if (url) {
      var q = url + (url.indexOf('?') > -1 ? '&' : '?') + 'subscribe=' + encodeURIComponent(em) + '&src=' + encodeURIComponent(location.pathname);
      try { fetch(q, { mode: 'no-cors' }); } catch (e) { (new Image()).src = q; }
    }
    try { if (window.gtag) window.gtag('event', 'sign_up', { method: 'email_alerts' }); } catch (e) {}
    f.innerHTML = '<p class="rjd-email-ok" style="margin:0;font-weight:600">You are on the list. New jobs will reach ' + em.replace(/[<>&"]/g, '') + '.</p>';
  }, true);
})();
