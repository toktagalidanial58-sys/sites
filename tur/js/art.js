/* Постерные иллюстрации направлений — чистый SVG, без фото.
   window.ART(type) → строка <svg>. Слои с data-d двигаются от мыши (параллакс). */
(function () {
  const W = 400, H = 500;
  let uid = 0;

  const P = {
    turkey:   { sky: ['#1b2a52', '#e8806a', '#ffd3a0'], sun: [270, 250, 46, '#fff1d6'], hz: 330, sea: ['#3f5f9a', '#132147'] },
    dubai:    { sky: ['#2a1f4a', '#c8667a', '#ffc58a'], sun: [110, 260, 54, '#ffe9c4'], hz: 400, sea: null },
    egypt:    { sky: ['#123d63', '#3fa3b8', '#f5d9a8'], sun: [300, 150, 34, '#fffbe8'], hz: 340, sea: ['#1fa3ad', '#0b3c5c'] },
    thai:     { sky: ['#20194a', '#d4577a', '#ffb27a'], sun: [200, 270, 60, '#ffe2b8'], hz: 330, sea: ['#7a3f6e', '#1a1840'] },
    viet:     { sky: ['#0f3a52', '#4fb3b8', '#ffe2b0'], sun: [90, 170, 40, '#fff6dc'], hz: 345, sea: ['#2e8fa3', '#0c2d44'] },
    maldives: { sky: ['#0f5f8f', '#56c7d6', '#d8f6f2'], sun: [320, 110, 32, '#ffffff'], hz: 300, sea: ['#3fd0c9', '#0e7fa0'] },
    georgia:  { sky: ['#1a2440', '#7b8fbf', '#f1c9b0'], sun: [300, 200, 30, '#fff0e0'], hz: 999, sea: null },
    hainan:   { sky: ['#3a1d4f', '#f0738a', '#ffd6a5'], sun: [140, 255, 50, '#fff0d8'], hz: 335, sea: ['#e07c8f', '#2b1c4a'] },
    umrah:    { sky: ['#17213d', '#b9786a', '#f8cf8f'], sun: [200, 300, 70, '#fff0cf'], hz: 999, sea: null },
    bali:     { sky: ['#123329', '#4f8f6e', '#f3d39a'], sun: [290, 190, 42, '#fff4d6'], hz: 999, sea: null }
  };

  const g = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  function ridge(y, pts, fill, op = 1) {
    let d = `M0 ${H} L0 ${y}`;
    pts.forEach(([x, py]) => { d += ` L${x} ${py}`; });
    d += ` L${W} ${y} L${W} ${H} Z`;
    return `<path d="${d}" fill="${fill}" opacity="${op}"/>`;
  }
  function soft(y, pts, fill, op = 1) {
    let d = `M0 ${H} L0 ${y}`;
    let px = 0, py = y;
    pts.forEach(([x, yy]) => { const cx = (px + x) / 2; d += ` C${cx} ${py} ${cx} ${yy} ${x} ${yy}`; px = x; py = yy; });
    d += ` L${W} ${H} Z`;
    return `<path d="${d}" fill="${fill}" opacity="${op}"/>`;
  }
  function palm(x, y, h, lean, c) {
    const tx = x + lean, ty = y - h;
    let s = `<path d="M${x - 5} ${y} Q${x + lean * 0.35} ${y - h * 0.5} ${tx - 2} ${ty} L${tx + 2} ${ty} Q${x + lean * 0.35 + 6} ${y - h * 0.5} ${x + 5} ${y} Z" fill="${c}"/>`;
    const fr = [[-70, 0.9], [-35, 1], [-5, 0.8], [25, 1], [60, 0.95], [100, 0.8], [140, 0.9], [175, 0.85]];
    fr.forEach(([a, k]) => {
      const r = Math.min(62, h * 0.42) * k, rad = a * Math.PI / 180;
      const ex = tx + Math.cos(rad) * r, ey = ty + Math.sin(rad) * r * 0.55 + r * 0.35;
      const mx = tx + Math.cos(rad) * r * 0.55, my = ty + Math.sin(rad) * r * 0.3 - 12;
      s += `<path d="M${tx} ${ty} Q${mx} ${my - 8} ${ex} ${ey} Q${mx + 4} ${my + 6} ${tx} ${ty + 3} Z" fill="${c}"/>`;
    });
    return s;
  }
  function karst(x, w, h, base, c) {
    return `<path d="M${x} ${base} C${x - 4} ${base - h * 0.5} ${x + w * 0.1} ${base - h} ${x + w * 0.45} ${base - h} C${x + w * 0.85} ${base - h * 1.02} ${x + w * 1.05} ${base - h * 0.55} ${x + w} ${base} Z" fill="${c}"/>`;
  }
  function shimmer(y0, y1, c) {
    let s = '<g class="shim">';
    for (let i = 0; i < 16; i++) {
      const y = y0 + (y1 - y0) * Math.pow(i / 16, 1.4) + 4;
      const w = 30 + Math.random() * 90, x = Math.random() * (W - w);
      s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(1)}" width="${w.toFixed(0)}" height="${(1 + i * 0.12).toFixed(1)}" rx="1" fill="${c}" opacity="${(0.18 + Math.random() * 0.3).toFixed(2)}"/>`;
    }
    return s + '</g>';
  }
  function cloud(x, y, s, c, op) {
    return `<g class="cloud" opacity="${op}"><ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${9 * s}" fill="${c}"/><ellipse cx="${x + 18 * s}" cy="${y - 7 * s}" rx="${26 * s}" ry="${9 * s}" fill="${c}"/></g>`;
  }

  function scene(type, id) {
    const dark = '#0a0f1d';
    switch (type) {
      case 'turkey': return {
        far: ridge(330, [[40, 290], [90, 300], [140, 262], [190, 284], [240, 250], [300, 290], [350, 270], [400, 300]], '#3b3a6b', 0.9),
        fg: `<path d="M250 420 L250 352 L300 420 Z" fill="${dark}"/><path d="M246 420 L246 360 L214 420 Z" fill="${dark}" opacity=".85"/><path d="M200 424 Q250 436 316 424 L306 434 L210 434 Z" fill="${dark}"/>` + soft(470, [[120, 455], [260, 468], [400, 452]], dark)
      };
      case 'dubai': {
        let sk = '';
        const b = [[30, 70], [62, 110], [92, 84], [118, 150], [150, 96], [176, 128], [238, 104], [266, 140], [300, 88], [330, 120], [360, 76]];
        b.forEach(([x, h], i) => { sk += `<rect x="${x}" y="${400 - h}" width="${20 + (i % 3) * 6}" height="${h}" fill="#2a2147"/>`; });
        sk += `<path d="M204 400 L204 210 L208 150 L210 70 L212 150 L216 210 L216 400 Z" fill="#2a2147"/><path d="M198 400 L198 280 L222 280 L222 400 Z" fill="#2a2147"/>`;
        return {
          far: sk,
          fg: soft(420, [[90, 430], [200, 410], [300, 440], [400, 418]], '#5a2f4a') + soft(455, [[110, 470], [230, 448], [400, 466]], dark)
        };
      }
      case 'egypt': return {
        far: ridge(340, [[30, 300], [80, 270], [120, 305], [170, 262], [220, 296], [260, 280], [310, 318], [360, 292], [400, 320]], '#c7795a', 0.95) + ridge(340, [[60, 322], [140, 306], [200, 326], [280, 310], [340, 330], [400, 318]], '#9c4f3f', 0.9),
        fg: palm(320, 500, 210, -30, dark) + soft(478, [[150, 470], [400, 486]], dark)
      };
      case 'thai': return {
        far: karst(30, 70, 120, 335, '#3b2353') + karst(250, 90, 170, 335, '#3b2353') + karst(330, 60, 95, 335, '#4a2b5e'),
        fg: `<path d="M120 430 Q190 448 270 428 L284 416 L258 432 Q190 440 132 428 Z" fill="${dark}"/><path d="M262 430 L300 404" stroke="${dark}" stroke-width="3"/><rect x="178" y="414" width="34" height="14" rx="3" fill="${dark}"/>` + karst(-40, 140, 260, 520, dark)
      };
      case 'viet': return {
        far: ridge(345, [[0, 300], [60, 280], [110, 310], [160, 290], [210, 318], [400, 330]], '#2b6a7a', 0.9) + `<g fill="#1f5464">${[220, 240, 262, 280, 300, 316, 336, 356, 372].map((x, i) => `<rect x="${x}" y="${345 - (14 + (i * 7) % 22)}" width="14" height="${14 + (i * 7) % 22}"/>`).join('')}</g>`,
        fg: palm(60, 500, 230, 34, dark) + palm(120, 500, 170, 10, dark) + soft(484, [[200, 478], [400, 490]], dark)
      };
      case 'maldives': {
        let v = '';
        [[150, 0.8], [205, 0.9], [262, 1], [326, 1.1]].forEach(([x, s]) => {
          v += `<g fill="${dark}"><path d="M${x - 22 * s} ${330 - 16 * s} L${x} ${330 - 34 * s} L${x + 22 * s} ${330 - 16 * s} Z"/><rect x="${x - 17 * s}" y="${330 - 17 * s}" width="${34 * s}" height="${15 * s}"/>${[-14, -2, 10].map(o => `<rect x="${x + o * s}" y="${330 - 2 * s}" width="${2.5 * s}" height="${14 * s}"/>`).join('')}</g>`;
        });
        v += `<rect x="40" y="${336}" width="330" height="3" fill="${dark}" opacity=".8"/>`;
        return { far: '', fg: `<ellipse cx="60" cy="304" rx="60" ry="7" fill="#e9f3d6"/>` + palm(54, 306, 52, 6, '#1d5d57') + v + palm(370, 520, 250, -50, dark) };
      }
      case 'georgia': return {
        far: ridge(420, [[0, 300], [50, 250], [90, 280], [150, 190], [205, 260], [250, 215], [300, 270], [350, 205], [400, 260]], '#4b5a86') +
             `<path d="M138 210 L150 190 L162 210 L156 206 L150 214 L144 205 Z" fill="#f4f1f6"/><path d="M338 222 L350 205 L362 222 L354 218 L348 226 Z" fill="#f4f1f6"/><path d="M240 228 L250 215 L262 230 L254 226 Z" fill="#f4f1f6"/>` +
             ridge(420, [[0, 360], [80, 330], [160, 352], [250, 320], [330, 350], [400, 330]], '#2c3657'),
        fg: soft(430, [[140, 380], [260, 404], [400, 392]], dark) + `<g fill="${dark}"><rect x="172" y="350" width="42" height="34"/><path d="M168 352 L193 336 L218 352 Z"/><rect x="185" y="322" width="16" height="20"/><path d="M182 324 L193 300 L204 324 Z"/><rect x="214" y="360" width="22" height="24"/><path d="M212 362 L225 352 L238 362 Z"/></g>`
      };
      case 'hainan': return {
        far: ridge(335, [[0, 318], [70, 300], [140, 322], [400, 330]], '#6a3a6a', 0.7),
        fg: palm(300, 500, 250, -46, dark) + palm(350, 500, 190, -14, dark) + palm(40, 500, 150, 26, dark) + soft(470, [[150, 462], [400, 476]], dark) + cloud(90, 140, 1.1, '#ffe0e6', 0.5)
      };
      case 'umrah': {
        const d = '#1a1630';
        return {
          far: soft(420, [[100, 400], [220, 412], [400, 396]], '#6b4a5a', 0.8),
          fg: `<g fill="${d}"><path d="M120 430 Q120 360 200 352 Q280 360 280 430 Z"/><rect x="104" y="428" width="192" height="80"/>` +
              [[60, 230], [100, 200], [300, 200], [340, 230]].map(([x, h]) => `<rect x="${x - 6}" y="${508 - h}" width="12" height="${h}"/><path d="M${x - 9} ${508 - h} L${x} ${490 - h} L${x + 9} ${508 - h} Z"/><rect x="${x - 10}" y="${560 - h * 0.6 - 30}" width="20" height="5"/>`).join('') +
              `<rect x="198" y="320" width="4" height="34"/><circle cx="200" cy="318" r="4"/></g>` + soft(480, [[200, 470], [400, 486]], dark)
        };
      }
      case 'bali': return {
        far: ridge(400, [[0, 340], [120, 300], [200, 210], [214, 205], [300, 300], [400, 330]], '#2f5f52', 0.95) +
             [0, 1, 2, 3, 4].map(i => `<path d="M0 ${360 + i * 18} Q200 ${346 + i * 18} 400 ${362 + i * 18}" stroke="#7fb58a" stroke-width="2" fill="none" opacity="${0.5 - i * 0.07}"/>`).join('') + soft(400, [[200, 392], [400, 398]], '#24493f'),
        fg: [[60, 1], [250, -1]].map(([x, f]) => {
          const w = 90; let s = `<g fill="${dark}">`;
          for (let k = 0; k < 6; k++) { const ww = w - k * 13, hh = 28; s += `<rect x="${f > 0 ? x : x + 90 - ww}" y="${500 - 70 - (k + 1) * hh}" width="${ww}" height="${hh - 3}"/>`; }
          return s + `<rect x="${x}" y="430" width="90" height="80"/></g>`;
        }).join('') + soft(480, [[200, 474], [400, 486]], dark)
      };
    }
  }

  window.ART = function (type) {
    const p = P[type]; const id = 'a' + (++uid);
    const sc = scene(type, id);
    const [sx, sy, sr, sc0] = p.sun;
    const seaPart = p.sea ? `<rect x="0" y="${p.hz}" width="${W}" height="${H - p.hz}" fill="url(#${id}s)"/>` + `<rect x="${sx - sr * 0.8}" y="${p.hz + 2}" width="${sr * 1.6}" height="${(H - p.hz) * 0.6}" fill="url(#${id}r)" opacity=".55"/>` + shimmer(p.hz, H - 40, sc0) : '';
    return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>${g(id + 'k', p.sky)}${p.sea ? g(id + 's', p.sea) : ''}${g(id + 'r', [sc0, 'rgba(255,255,255,0)'])}
<radialGradient id="${id}g"><stop offset="0" stop-color="${sc0}" stop-opacity=".9"/><stop offset=".35" stop-color="${sc0}" stop-opacity=".25"/><stop offset="1" stop-color="${sc0}" stop-opacity="0"/></radialGradient>
<filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${id}k)"/>
<g data-d="6">${cloud(300, 120, 0.9, '#ffffff', 0.12)}${cloud(80, 200, 0.7, '#ffffff', 0.1)}</g>
<g data-d="10" class="sun"><circle cx="${sx}" cy="${sy}" r="${sr * 3}" fill="url(#${id}g)"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sc0}"/></g>
<g data-d="14">${sc.far}</g>
${seaPart}
<g data-d="26">${sc.fg}</g>
<rect width="${W}" height="${H}" filter="url(#${id}n)"/>
</svg>`;
  };
})();
