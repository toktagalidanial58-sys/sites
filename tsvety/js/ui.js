/* ROSÉE — интерфейс: появление текста, магнитные кнопки, 3D-карточки, форма → WhatsApp */
(function () {
  'use strict';
  var WA = '77000000000'; // номер WhatsApp магазина
  var root = document.documentElement;
  var fine = matchMedia('(pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- слова заголовков в маски --- */
  function wrap(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
      if (ch.nodeType === 3) {
        var parts = ch.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
        parts.forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var i = document.createElement('i'); i.textContent = p; w.appendChild(i); frag.appendChild(w);
        });
        ch.parentNode.replaceChild(frag, ch);
      } else if (ch.nodeType === 1) wrap(ch);
    });
  }
  document.querySelectorAll('.split-words').forEach(function (h) {
    wrap(h);
    h.querySelectorAll('.w>i').forEach(function (i, n) { i.style.transitionDelay = (n * 0.055) + 's'; });
  });

  /* --- появление при скролле --- */
  var targets = document.querySelectorAll('.fade,.split-words');
  function show(el) {
    // ступенчатая задержка для соседей
    var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    if (el.classList.contains('fade')) el.style.transitionDelay = Math.min(sib, 6) * 0.08 + 's';
    el.classList.add('in');
  }
  function start() {
    if (!('IntersectionObserver' in window) || reduce) { targets.forEach(show); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  }
  // первый экран раскрываем, когда поднимется «занавес»
  if (root.classList.contains('ready')) setTimeout(start, 300);
  else new MutationObserver(function (m, o) { if (root.classList.contains('ready')) { o.disconnect(); setTimeout(start, 650); } }).observe(root, { attributes: true, attributeFilter: ['class'] });

  /* --- шапка, кнопка WhatsApp --- */
  var header = document.getElementById('top'), fab = document.querySelector('.wa-fab');
  function onScroll() {
    var y = scrollY;
    header.classList.toggle('solid', y > 40);
    if (fab) fab.classList.toggle('show', y > innerHeight * 0.6);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* --- магнитные кнопки --- */
  if (fine && !reduce) document.querySelectorAll('.magnet').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 10 + 'px');
      b.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 8 + 'px');
    });
    b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });

  /* --- 3D-наклон карточек --- */
  if (fine && !reduce) document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', (x - 0.5) * 9 + 'deg');
      c.style.setProperty('--rx', (0.5 - y) * 7 + 'deg');
      c.style.setProperty('--lx', x * 100 + '%');
      c.style.setProperty('--ly', y * 100 + '%');
    });
    c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  /* --- выбор букета → форма --- */
  var sel = document.getElementById('fb');
  function pick(name) {
    if (!sel || !name) return;
    for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === name) { sel.selectedIndex = i; break; }
  }
  function toOrder() {
    document.getElementById('order').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(function () { var n = document.getElementById('fn'); if (n) n.focus({ preventScroll: true }); }, 900);
  }
  document.querySelectorAll('.card .add').forEach(function (b) {
    b.addEventListener('click', function () { pick(b.closest('.card').getAttribute('data-name')); toOrder(); });
  });
  document.querySelectorAll('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { pick(a.getAttribute('data-pick')); });
  });
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Здравствуйте! Хочу заказать букет.'), '_blank', 'noopener');
    });
  });

  /* --- отсчёт до 14 февраля --- */
  var cnt = document.getElementById('count');
  if (cnt) {
    var d = cnt.querySelector('[data-d]'), h = cnt.querySelector('[data-h]'), m = cnt.querySelector('[data-m]');
    var tick = function () {
      var now = new Date(), y = now.getFullYear();
      var t = new Date(y, 1, 14, 0, 0, 0);
      if (now > new Date(y, 1, 15)) t = new Date(y + 1, 1, 14);
      var ms = Math.max(0, t - now);
      d.textContent = Math.floor(ms / 864e5);
      h.textContent = String(Math.floor(ms / 36e5) % 24).padStart(2, '0');
      m.textContent = String(Math.floor(ms / 6e4) % 60).padStart(2, '0');
    };
    tick(); setInterval(tick, 30000);
  }

  /* --- форма --- */
  var f = document.getElementById('f');
  if (f) {
    var date = document.getElementById('fd');
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    date.min = today.toISOString().slice(0, 10);
    var phone = document.getElementById('fp');
    phone.addEventListener('input', function () { phone.value = phone.value.replace(/[^\d+\s()-]/g, ''); });
    var clean = function (s) { return String(s || '').replace(/[<>]/g, '').trim(); };
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var name = f.elements.name, ph = f.elements.phone;
      [[name, clean(name.value).length >= 2, 'Как к вам обращаться?'], [ph, ph.value.replace(/\D/g, '').length >= 10, 'Проверьте номер телефона']].forEach(function (x) {
        var box = x[0].parentNode, err = box.querySelector('.err');
        box.classList.toggle('bad', !x[1]); err.textContent = x[1] ? '' : x[2];
        if (!x[1]) ok = false;
      });
      if (!ok) return;
      var lines = [
        'Здравствуйте! Хочу оформить заказ:',
        'Букет: ' + clean(f.elements.bouquet.value),
        'Имя: ' + clean(name.value),
        'Телефон: ' + clean(ph.value)
      ];
      if (f.elements.date.value) lines.push('Дата: ' + f.elements.date.value.split('-').reverse().join('.'));
      if (clean(f.elements.addr.value)) lines.push('Адрес: ' + clean(f.elements.addr.value));
      if (clean(f.elements.card.value)) lines.push('Открытка: ' + clean(f.elements.card.value));
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  var y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
})();
