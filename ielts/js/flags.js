// Флаги рисуются кодом (SVG), без картинок. Уникальные id для каждого экземпляра.
(() => {
let k = 0;
const F = {
  uk: () => { const i = ++k; return `<svg viewBox="0 0 60 30" preserveAspectRatio="none"><clipPath id="fs${i}"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="ft${i}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#fs${i})"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#ft${i})" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>`; },
  us: () => { let s = '<svg viewBox="0 0 190 100" preserveAspectRatio="none"><rect width="190" height="100" fill="#fff"/>';
    for (let r = 0; r < 13; r += 2) s += `<rect y="${(r * 100 / 13).toFixed(2)}" width="190" height="${(100 / 13).toFixed(2)}" fill="#B22234"/>`;
    s += '<rect width="76" height="53.85" fill="#3C3B6E"/>';
    for (let r = 0; r < 9; r++) { const n = r % 2 ? 5 : 6, off = r % 2 ? 12.67 : 6.33; for (let c = 0; c < n; c++) s += `<circle cx="${(off + c * 12.67).toFixed(2)}" cy="${(5.385 + r * 5.385).toFixed(2)}" r="1.9" fill="#fff"/>`; }
    return s + '</svg>'; },
  ca: () => '<svg viewBox="0 0 120 60" preserveAspectRatio="none"><rect width="120" height="60" fill="#fff"/><rect width="30" height="60" fill="#D52B1E"/><rect x="90" width="30" height="60" fill="#D52B1E"/><path fill="#D52B1E" d="M60 8l4 8 5-2-2 12 7-7 2 4 8-1-3 8 4 2-12 9 2 4-13-2 .5 9h-5l.5-9-13 2 2-4-12-9 4-2-3-8 8 1 2-4 7 7-2-12 5 2z"/></svg>',
  kz: () => { let rays = ''; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, b = a + Math.PI / 32, c = a - Math.PI / 32, cx = 66, cy = 24;
      rays += `<path d="M${(cx + Math.cos(c) * 11).toFixed(2)} ${(cy + Math.sin(c) * 11).toFixed(2)}L${(cx + Math.cos(a) * 15.5).toFixed(2)} ${(cy + Math.sin(a) * 15.5).toFixed(2)}L${(cx + Math.cos(b) * 11).toFixed(2)} ${(cy + Math.sin(b) * 11).toFixed(2)}z"/>`; }
    let orn = ''; for (let y = 3; y < 60; y += 9) orn += `<path d="M11 ${y}c-3 0-4 3-2 4.5 1 .8 2 .8 2 0M11 ${y}c3 0 4 3 2 4.5-1 .8-2 .8-2 0M11 ${y}v7" fill="none" stroke="#FEC50C" stroke-width="1.2"/>`;
    return `<svg viewBox="0 0 120 60" preserveAspectRatio="none"><rect width="120" height="60" fill="#00AFCA"/><g fill="#FEC50C">${rays}<circle cx="66" cy="24" r="9"/><path d="M42 40c8-5 16-5 24 1 8-6 16-6 24-1-6 0-12 2-17 6l-7 3-7-3c-5-4-11-6-17-6z"/></g><rect x="5" width="1.2" height="60" fill="#FEC50C"/><rect x="16.8" width="1.2" height="60" fill="#FEC50C"/>${orn}</svg>`; }
};
window.FLAG = c => `<i class="flag">${F[c]()}</i>`;
})();
