/* The Clean Streak — site script.
   EDIT THESE LINES with the real contact info. Everything else updates itself. */
var BUSINESS_TEXT_NUMBER = '+17195550148';   // where price requests are texted, like '+17195550123'
var BUSINESS_PHONE_SHOWN = '(719) 555-0148';   // how the number looks on the page, like '(719) 555-0123'
var BUSINESS_EMAIL = 'hello@thecleanstreakco.com';         // used on computers that can't send texts, like 'hello@cleanstreak.com'

(function () {
  var CHIP = 'font: inherit; font-size: 15px; font-weight: 600; padding: 11px 18px; min-height: 46px; border-radius: 12px; cursor: pointer; text-align: left; ';
  var ON = 'background: #13233A; color: #FFFFFF; border: 1.5px solid #13233A;';
  var OFF = 'background: #FFFFFF; color: #13233A; border: 1.5px solid #D5DCE3;';
  var FREQ = { biweekly: 'every 2 weeks', weekly: 'weekly', monthly: 'monthly', once: 'just once' };

  function isPhone() { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent); }

  // Phone, text and email links
  if (BUSINESS_TEXT_NUMBER) {
    document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:' + BUSINESS_TEXT_NUMBER; });
    document.querySelectorAll('[data-sms]').forEach(function (a) { a.href = 'sms:' + BUSINESS_TEXT_NUMBER; });
  }
  if (BUSINESS_EMAIL) document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + BUSINESS_EMAIL; });
  if (BUSINESS_PHONE_SHOWN) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n; while ((n = walker.nextNode())) if (n.nodeValue.indexOf('[PHONE]') > -1) n.nodeValue = n.nodeValue.split('[PHONE]').join(BUSINESS_PHONE_SHOWN);
  }

  // Names passed in the address (referral links and the thank-you page)
  var params = new URLSearchParams(location.search);
  function clean(s) { s = (s || '').replace(/[^A-Za-zÀ-ÿ' -]/g, '').trim().split(/[ -]/)[0]; return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : ''; }
  var friend = clean(params.get('from'));
  if (friend) document.querySelectorAll('[data-ref-name]').forEach(function (el) { el.textContent = friend; });
  var first = clean(params.get('name'));
  if (first) document.querySelectorAll('[data-first-name]').forEach(function (el) { el.textContent = first; });

  // Price forms (the hero form, the pop-up, and the form on each service page)
  document.querySelectorAll('[data-qf]').forEach(function (qf) {
    var s = { bed: '3', bath: '2', freq: 'biweekly' };
    if (friend) { var r = qf.querySelector('[name="ref"]'); if (r) r.value = friend; }
    function step(n) {
      qf.querySelectorAll('[data-step]').forEach(function (el) { el.hidden = el.getAttribute('data-step') !== String(n); });
      var sum = qf.querySelector('[data-summary]');
      if (sum) sum.textContent = s.bed + ' bed, ' + s.bath + ' bath, ' + FREQ[s.freq] + '.';
    }
    qf.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-pick');
        s[key] = b.getAttribute('data-val');
        qf.querySelectorAll('[data-pick="' + key + '"]').forEach(function (o) {
          var on = o === b;
          o.setAttribute('style', CHIP + (on ? ON : OFF) + (key === 'freq' ? ' padding: 12px 14px;' : ''));
          o.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
    qf.querySelectorAll('[data-act="next"]').forEach(function (b) { b.addEventListener('click', function () { step(2); }); });
    qf.querySelectorAll('[data-act="back"]').forEach(function (b) { b.addEventListener('click', function () { step(1); }); });
    qf.querySelectorAll('[data-act="submit"]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = function (n) { var el = qf.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
        var err = qf.querySelector('.qf-error');
        if (!v('name') || !v('phone')) {
          if (!err) { err = document.createElement('p'); err.className = 'qf-error'; err.setAttribute('role', 'alert'); err.style.cssText = 'margin:0;color:#B42318;font-size:14px;font-weight:600'; b.before(err); }
          err.textContent = 'Please add your first name and mobile number so we can text your price.';
          return;
        }
        if (err) err.remove();
        var lines = [
          'Hi Clean Streak! Price request:',
          s.bed + ' bed, ' + s.bath + ' bath, ' + FREQ[s.freq],
          'Name: ' + v('name'),
          'Mobile: ' + v('phone'),
          'Town: ' + v('town')
        ];
        if (v('ref')) lines.push('Referred by: ' + v('ref'));
        var body = encodeURIComponent(lines.join('\n'));
        if (isPhone() && BUSINESS_TEXT_NUMBER) location.href = 'sms:' + BUSINESS_TEXT_NUMBER + '?&body=' + body;
        else if (BUSINESS_EMAIL) location.href = 'mailto:' + BUSINESS_EMAIL + '?subject=' + encodeURIComponent('Price request from ' + v('name')) + '&body=' + body;
        step(3);
      });
    });
  });

  // Home page pop-up form
  var modal = document.querySelector('.qmodal');
  if (modal) {
    var notes = { streak: 'Your card starts with one punch, on us.', final: '3 January spots left.' };
    var sheet = modal.querySelector('.sheet');
    var open = function (ctx) {
      var wrap = modal.querySelector('[data-note-wrap]');
      if (wrap) { wrap.hidden = !notes[ctx]; wrap.querySelector('[data-note]').textContent = notes[ctx] || ''; }
      modal.hidden = false;
      var first = modal.querySelector('[data-step]:not([hidden]) button'); if (first) first.focus();
    };
    var close = function () { modal.hidden = true; };
    document.querySelectorAll('[data-act="openStreak"]').forEach(function (b) { b.addEventListener('click', function () { open('streak'); }); });
    document.querySelectorAll('[data-act="openFinal"]').forEach(function (b) { b.addEventListener('click', function () { open('final'); }); });
    document.querySelectorAll('[data-act="openBar"]').forEach(function (b) { b.addEventListener('click', function () { open(''); }); });
    document.querySelectorAll('[data-act="headerCta"]').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = document.getElementById('quote');
        if (q) { var r = q.getBoundingClientRect(); if (r.top < innerHeight * 0.6 && r.bottom > 120) { var f = q.querySelector('button'); if (f) f.focus(); return; } }
        open('');
      });
    });
    modal.querySelectorAll('[data-act="close"]').forEach(function (el) {
      el.addEventListener('click', function (e) { if (el.classList.contains('sheet')) return; if (e.target === el || el.tagName === 'BUTTON') close(); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
    var y = 0;
    sheet.addEventListener('touchstart', function (e) { y = e.touches[0].clientY; }, { passive: true });
    sheet.addEventListener('touchend', function (e) { var t = e.changedTouches[0]; if (t.clientY - y > 90 && sheet.scrollTop <= 0) close(); });
  }
})();

// Phone menu: the menu button opens and closes the header links.
(function () {
  document.querySelectorAll('.navtoggle').forEach(function (btn) {
    var nav = btn.closest('nav');
    function set(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    nav.querySelectorAll('.navlinks a, .navlinks button').forEach(function (el) { el.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  });
})();
