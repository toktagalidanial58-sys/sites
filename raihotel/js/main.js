(function () {
  'use strict';
  var WA = '77025490278';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isDesk = function () { return innerWidth > 820; };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasG = typeof window.gsap !== 'undefined';
  if (hasG && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- WhatsApp default links ---------- */
  var I = window.RAI_I18N || { t: function (k) { return k; }, lang: function () { return 'ru'; }, reviews: [] };
  function setWA() { var h = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(I.t('hello')); $$('[data-wa]').forEach(function (a) { a.href = h; }); }
  setWA(); document.addEventListener('langchange', setWA);
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- preloader + hero intro ---------- */
  var started = false;
  function start() {
    if (started) return; started = true;
    document.body.classList.add('ready');
    if (hasG && !reduce) {
      gsap.from('.hero h1 .l>span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.25 });
      gsap.from('.h-in', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, delay: 0.5 });
    }
  }
  addEventListener('load', function () { setTimeout(start, 700); });
  setTimeout(start, 2600);

  /* ---------- nav ---------- */
  var nav = $('#nav'), lastY = 0, mbar = $('#mbar');
  function onScrollNav() {
    var y = scrollY;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('hide', y > 500 && y > lastY && !document.body.classList.contains('open'));
    lastY = y;
    if (mbar) mbar.classList.toggle('on', y > innerHeight * 0.7);
  }
  addEventListener('scroll', onScrollNav, { passive: true }); onScrollNav();
  var burger = $('#burger');
  burger.addEventListener('click', function () { document.body.classList.toggle('open'); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('open'); }); });

  /* ---------- facade reveal (scroll-linked circle mask) ---------- */
  var rv = $('#reveal'), ph = rv && $('.ph', rv);
  function onReveal() {
    if (!rv) return;
    var r = rv.getBoundingClientRect(), vh = innerHeight, total = rv.offsetHeight - vh;
    var p = Math.min(1, Math.max(0, -r.top / total));
    var e = p < 0.75 ? p / 0.75 : 1; e = 1 - Math.pow(1 - e, 2.2);
    var min = Math.min(innerWidth, vh) * 0.2, max = Math.hypot(innerWidth, vh) / 2 + 20;
    var rad = min + (max - min) * e;
    rv.style.setProperty('--r', rad.toFixed(1) + 'px');
    rv.style.setProperty('--s', (1.25 - 0.25 * e).toFixed(4));
    rv.style.setProperty('--ro', Math.max(0, 1 - p * 2.4).toFixed(3));
    rv.style.setProperty('--po', Math.max(0, 1 - p * 5).toFixed(3));
    rv.style.setProperty('--to', Math.min(1, Math.max(0, (p - 0.5) / 0.3)).toFixed(3));
  }
  addEventListener('scroll', onReveal, { passive: true }); addEventListener('resize', onReveal); onReveal();

  /* ---------- reveals ---------- */
  var rvs = $$('.rv');
  if (hasG && window.ScrollTrigger && !reduce) {
    ScrollTrigger.batch(rvs, {
      start: 'top 88%', once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, overwrite: true }); }
    });
    $$('.clip').forEach(function (f) {
      gsap.fromTo(f, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 85%', once: true } });
      gsap.fromTo($('img', f), { scale: 1.3, yPercent: -6 }, { scale: 1.05, yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('.gi img').forEach(function (im) {
      gsap.fromTo(im, { scale: 1.2 }, { scale: 1.06, ease: 'none', scrollTrigger: { trigger: '#hscroll', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.utils.toArray('.sec-head h2, .about h2, .amen h2, .faq h2, .book h2, .contact h2').forEach(function (h) {
      gsap.fromTo(h, { backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0', scrollTrigger: { trigger: h, start: 'top 80%', end: 'bottom 30%', scrub: true } });
    });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.style.transition = 'opacity 1s, transform 1s'; e.target.style.opacity = 1; e.target.style.transform = 'none'; io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rvs.forEach(function (el) { io.observe(el); });
  }

  /* ---------- counters ---------- */
  $$('[data-count]').forEach(function (el) {
    var n = +el.dataset.count;
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
    }); o.observe(el);
  });

  /* ---------- sliders ---------- */
  $$('[data-slider]').forEach(function (s) {
    var tr = $('.track', s), figs = $$('figure', tr), dots = $('.dots', s);
    figs.forEach(function () { dots.appendChild(document.createElement('i')); });
    var ds = $$('i', dots);
    function cur() { return Math.round(tr.scrollLeft / tr.clientWidth); }
    function mark() { var c = cur(); ds.forEach(function (d, i) { d.classList.toggle('on', i === c); }); }
    tr.addEventListener('scroll', function () { requestAnimationFrame(mark); }, { passive: true }); mark();
    function go(d) { var c = (cur() + d + figs.length) % figs.length; tr.scrollTo({ left: c * tr.clientWidth, behavior: 'smooth' }); }
    $('.pv', s).addEventListener('click', function () { go(-1); });
    $('.nx', s).addEventListener('click', function () { go(1); });
    figs.forEach(function (f, i) { $('img', f).addEventListener('click', function () { openLB($$('img', tr), i); }); $('img', f).style.cursor = 'zoom-in'; });
  });

  /* ---------- tariff tilt + spotlight ---------- */
  $$('.tariff').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
      if (isDesk() && !reduce) c.style.transform = 'perspective(800px) rotateX(' + ((0.5 - y) * 8) + 'deg) rotateY(' + ((x - 0.5) * 10) + 'deg) translateY(-4px)';
    });
    c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    c.addEventListener('click', function () { setTariff(c.dataset.t); goBook(); });
  });

  /* ---------- magnetic buttons ---------- */
  if (!reduce && matchMedia('(hover:hover)').matches) {
    $$('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.15) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.25) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- gallery horizontal scroll ---------- */
  var hs = $('#hscroll'), belt = $('#belt'), prog = $('.prog i');
  function sizeH() {
    if (!hs) return;
    if (!isDesk()) { hs.style.removeProperty('--hh'); belt.style.transform = ''; return; }
    var dist = belt.scrollWidth - innerWidth;
    hs.style.setProperty('--hh', (dist + innerHeight) + 'px');
    hs._dist = dist; onH();
  }
  function onH() {
    if (!hs || !isDesk()) return;
    var r = hs.getBoundingClientRect(), total = hs.offsetHeight - innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    belt.style.transform = 'translate3d(' + (-p * hs._dist) + 'px,0,0)';
    if (prog) prog.style.setProperty('--p', p.toFixed(4));
  }
  addEventListener('resize', sizeH); addEventListener('load', sizeH); addEventListener('scroll', onH, { passive: true }); sizeH();
  var gimgs = $$('.gi img');
  gimgs.forEach(function (im, i) { im.parentNode.addEventListener('click', function () { openLB(gimgs, i); }); });

  /* ---------- lightbox ---------- */
  var lb = $('#lb'), lbImg = $('img', lb), lbList = [], lbI = 0;
  function show() { lbImg.src = lbList[lbI].currentSrc || lbList[lbI].src; lbImg.alt = lbList[lbI].alt; }
  function openLB(list, i) { lbList = list; lbI = i; show(); lb.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
  function closeLB() { lb.classList.remove('on'); document.documentElement.style.overflow = ''; }
  $('.x', lb).addEventListener('click', closeLB);
  $('.pv', lb).addEventListener('click', function () { lbI = (lbI - 1 + lbList.length) % lbList.length; show(); });
  $('.nx', lb).addEventListener('click', function () { lbI = (lbI + 1) % lbList.length; show(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowLeft') $('.pv', lb).click(); if (e.key === 'ArrowRight') $('.nx', lb).click();
  });
  var tsx = 0; lb.addEventListener('touchstart', function (e) { tsx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - tsx; if (Math.abs(d) > 50) $(d > 0 ? '.pv' : '.nx', lb).click(); });


  /* ---------- reviews: rotating quote + marquee ---------- */
  var R = I.reviews || [], rqt = $('#rqt'), rqa = $('#rqa'), rdots = $('#rdots'), qm = $('.qm'), ri = 0, rTimer = null, DUR = 7000;
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function nm(r, l) { return l === 'en' && r.ne ? r.ne : r.n; }
  function card(r, l) { return '<div class="rc"><p>' + esc(r[l]) + '</p><div class="who"><span class="av">' + esc(r.i) + '</span><div>' + esc(nm(r, l)) + '<small>' + esc(I.t('review')) + '</small></div></div></div>'; }
  function buildMarq() {
    var l = I.lang(), a = R.slice(0, Math.ceil(R.length / 2)), b = R.slice(Math.ceil(R.length / 2));
    var h1 = a.concat(a).map(function (r) { return card(r, l); }).join(''), h2 = b.concat(b).map(function (r) { return card(r, l); }).join('');
    $('#mr1').innerHTML = h1 + h1; $('#mr2').innerHTML = h2 + h2;
  }
  function showQ(i, instant) {
    if (!R.length) return;
    ri = (i + R.length) % R.length;
    var r = R[ri], l = I.lang();
    var put = function () {
      rqt.innerHTML = r[l].split(' ').map(function (w, k) { return '<span class="w" style="transition-delay:' + (k * 0.045).toFixed(3) + 's">' + esc(w) + '</span>'; }).join(' ');
      rqa.innerHTML = '<span class="av">' + esc(r.i) + '</span><span class="src">' + esc(nm(r, l)) + '<small>' + esc(I.t('review')) + '</small></span>';
      rqt.classList.remove('out'); rqa.classList.remove('in');
      requestAnimationFrame(function () { requestAnimationFrame(function () { rqt.classList.add('in'); rqa.classList.add('in'); }); });
    };
    if (instant || !rqt.innerHTML) put(); else { rqt.classList.remove('in'); rqt.classList.add('out'); rqa.classList.remove('in'); setTimeout(put, 480); }
    $$('button', rdots).forEach(function (b, k) { b.classList.remove('on', 'done'); if (k < ri) b.classList.add('done'); });
    var cb = $$('button', rdots)[ri]; void cb.offsetWidth; cb.classList.add('on');
    if (qm) { qm.classList.remove('on'); void qm.getBoundingClientRect(); setTimeout(function () { qm.classList.add('on'); }, 60); }
    clearTimeout(rTimer); if (!reduce) rTimer = setTimeout(function () { showQ(ri + 1); }, DUR);
  }
  if (rqt && R.length) {
    rdots.style.setProperty('--dur', DUR + 'ms');
    R.forEach(function (r, k) { var b = document.createElement('button'); b.setAttribute('aria-label', r.n); b.innerHTML = '<i></i>'; b.addEventListener('click', function () { showQ(k); }); rdots.appendChild(b); });
    buildMarq();
    var rStarted = false;
    new IntersectionObserver(function (es) { if (es[0].isIntersecting && !rStarted) { rStarted = true; showQ(0); } }).observe($('#stage'));
    var sx = 0; $('#stage').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    $('#stage').addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) showQ(ri + (d < 0 ? 1 : -1)); });
    document.addEventListener('langchange', function () { buildMarq(); if (rStarted) showQ(ri, true); });
  }

  /* ---------- FAQ ---------- */
  $$('.q button').forEach(function (b) {
    b.addEventListener('click', function () { var q = b.parentNode, on = !q.classList.contains('on'); q.classList.toggle('on', on); b.setAttribute('aria-expanded', on); });
  });

  /* ---------- booking ---------- */
  var T = { '1h': { p: 5000 }, '2h': { p: 7000 }, '2hn': { p: 8000 }, '12h': { p: 12000 }, '24h': { p: 16000 }, 'days': { p: 16000 } };
  var form = $('#bform'), totalEl = $('#total'), nightsF = $('#nightsF'), nights = $('#nights'), dateI = $('#date'), timeI = $('#time'), warn = $('#warn');
  var fmt = function (n) { return n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸'; };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var now = new Date(); var iso = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  dateI.value = iso; dateI.min = iso;
  function val(n) { var r = $('input[name="' + n + '"]:checked', form); return r ? r.value : ''; }
  function calc() {
    var t = val('t'), k = T[t];
    nightsF.style.display = t === 'days' ? '' : 'none';
    var n = Math.max(2, Math.min(30, parseInt(nights.value, 10) || 2));
    var sum = t === 'days' ? n * k.p : k.p;
    totalEl.textContent = fmt(sum);
    var h = parseInt((timeI.value || '12:00').split(':')[0], 10);
    warn.classList.toggle('on', t === '2hn' && h >= 6);
    return { t: t, k: k, n: n, sum: sum };
  }
  form.addEventListener('change', calc); form.addEventListener('input', calc); calc();
  function setTariff(t) { var r = $('input[name="t"][value="' + t + '"]', form); if (r) { r.checked = true; calc(); } }
  function setRoom(v) { var r = $('input[name="room"][value="' + v + '"]', form); if (r) r.checked = true; }
  function goBook() { var b = $('#booking'); scrollTo({ top: b.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }
  $$('[data-room]').forEach(function (a) { a.addEventListener('click', function () { setRoom(a.dataset.room); }); });
  $$('.pick').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); setTariff(b.dataset.t); goBook(); }); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var c = calc();
    if (!dateI.value || !timeI.value) { (dateI.value ? timeI : dateI).focus(); return; }
    var d = dateI.value.split('-'); var dt = d[2] + '.' + d[1] + '.' + d[0];
    var name = ($('#name').value || '').replace(/[<>]/g, '').trim().slice(0, 40);
    var tar = c.t === 'days' ? c.n + ' ' + I.t('days') + ' — ' + fmt(c.sum) : I.t(c.t) + ' — ' + fmt(c.sum);
    var msg = I.t('hello') + '\n' +
      '• ' + I.t('room') + ': ' + I.t(val('room')) + ', ' + I.t(val('bed')) + '\n' +
      '• ' + I.t('rate') + ': ' + tar + '\n' +
      '• ' + I.t('arr') + ': ' + dt + ' ' + I.t('at') + ' ' + timeI.value + '\n' +
      (name ? '• ' + I.t('name') + ': ' + name + '\n' : '') +
      I.t('dep');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
