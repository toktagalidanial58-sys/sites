/* Генераторы раскладок. Единица = 1 «ширина» кирпича (W). Кирпич 2×1, квадрат 1.5×1.5.
   Возвращают массив {x, y, w, h} в единицах W (центр, размеры), без поворота. */
(function (root) {
  function runningBond(R) {
    const out = [];
    for (let r = -R; r <= R; r++) {
      const off = (r & 1) ? 1 : 0;
      for (let c = -R; c <= R; c++) out.push({ x: c * 2 + off, y: r, w: 2, h: 1 });
    }
    return out;
  }
  // Ёлочка 2:1. Полоса: H(k) с левым нижним углом (k,k), V(k) — (k+2,k-1). Полосы сдвинуты на (2,-2).
  function herringbone(R) {
    const out = [];
    for (let s = -R; s <= R; s++) {
      const dx = 2 * s, dy = -2 * s;
      for (let k = -2 * R; k <= 2 * R; k++) {
        out.push({ x: k + dx + 1, y: k + dy + 0.5, w: 2, h: 1 });
        out.push({ x: k + 2 + dx + 0.5, y: k - 1 + dy + 1, w: 1, h: 2 });
      }
    }
    return out;
  }
  // Плетёнка: блоки 2×2, в шахматном порядке — два горизонтальных или два вертикальных
  function basket(R) {
    const out = [];
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) {
      const X = a * 2, Y = b * 2;
      if ((a + b) & 1) { out.push({ x: X + 0.5, y: Y + 1, w: 1, h: 2 }); out.push({ x: X + 1.5, y: Y + 1, w: 1, h: 2 }); }
      else { out.push({ x: X + 1, y: Y + 0.5, w: 2, h: 1 }); out.push({ x: X + 1, y: Y + 1.5, w: 2, h: 1 }); }
    }
    return out;
  }
  function square(R) {
    const out = [], s = 1.5;
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) out.push({ x: a * s, y: b * s, w: s, h: s });
    return out;
  }

  const PATTERNS = {
    elka:   { name: 'Ёлочка',   gen: herringbone, angle: Math.PI / 4 },
    kirpich:{ name: 'Кирпичик', gen: runningBond, angle: 0 },
    pletenka:{ name: 'Плетёнка', gen: basket,     angle: 0 },
    kvadrat:{ name: 'Квадрат',  gen: square,      angle: Math.PI / 4 }
  };

  const COLORS = {
    grafit: { name: 'Графит',    c: ['#46474b', '#3b3c40', '#55565a', '#4e4f53'] },
    pesok:  { name: 'Песок',     c: ['#cbb18b', '#bfa27a', '#d5bf9b', '#c6ab84'] },
    terra:  { name: 'Терракота', c: ['#9c5538', '#8c4a30', '#ab633f', '#a35b3b'] },
    osen:   { name: 'Осень',     c: ['#8a5036', '#b48a5a', '#6a4a37', '#c4a882', '#9c6b45'] },
    seryi:  { name: 'Серый',     c: ['#8b8984', '#97958f', '#7e7c77', '#908e89'] }
  };

  // Раскладка в мировых координатах: поворот, масштаб, обрезка по прямоугольнику hx×hy
  function layout(key, unit, hx, hy, centerOnly) {
    const p = PATTERNS[key];
    const R = Math.ceil(Math.max(hx, hy) / unit / 1.2) + 4;
    const ca = Math.cos(p.angle), sa = Math.sin(p.angle);
    const res = [];
    for (const b of p.gen(R)) {
      const x = (b.x * ca - b.y * sa) * unit, y = (b.x * sa + b.y * ca) * unit;
      // плитка целиком внутри (по описанной окружности по осям)
      const ext = Math.max(b.w, b.h) * unit * 0.5;
      const k = centerOnly ? -0.02 : ext * 0.35;
      if (Math.abs(x) + k > hx || Math.abs(y) + k > hy) continue;
      res.push({ x, y, w: b.w * unit, h: b.h * unit, rot: p.angle });
    }
    return res;
  }

  // Простой детерминированный ГПСЧ
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  // Рисует раскладку сверху на canvas 2D (для каталога)
  function draw2d(ctx, W, H, key, colorKey, unit, seed) {
    const r = rng(seed || 7), cols = COLORS[colorKey].c;
    ctx.fillStyle = '#1b1b1d'; ctx.fillRect(0, 0, W, H);
    const tiles = layout(key, unit, W / 2 + unit * 3, H / 2 + unit * 3);
    const gap = Math.max(1.2, unit * 0.06);
    ctx.save(); ctx.translate(W / 2, H / 2);
    for (const t of tiles) {
      ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(t.rot);
      const w = t.w - gap, h = t.h - gap, rad = Math.min(w, h) * 0.12;
      const base = cols[Math.floor(r() * cols.length)];
      ctx.fillStyle = base;
      roundRect(ctx, -w / 2, -h / 2, w, h, rad); ctx.fill();
      // свет сверху-слева, тень снизу-справа
      const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
      g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.22)');
      ctx.fillStyle = g; roundRect(ctx, -w / 2, -h / 2, w, h, rad); ctx.fill();
      // зерно бетона
      ctx.fillStyle = 'rgba(0,0,0,.10)';
      for (let i = 0; i < w * h / 18; i++) ctx.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 1, 1);
      ctx.fillStyle = 'rgba(255,255,255,.07)';
      for (let i = 0; i < w * h / 30; i++) ctx.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 1, 1);
      ctx.restore();
    }
    ctx.restore();
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  root.ORNEK = { PATTERNS, COLORS, layout, draw2d, rng };
})(window);
