// Тонкие линейные иллюстрации (рисуются при прокрутке). stroke = currentColor.
const S = (inner, extra = '') => `<svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;
const water = y => `<path class="dr" d="M20 ${y}c14-6 26-6 40 0s26 6 40 0 26-6 40 0 26 6 40 0"/><path class="dr wv" d="M40 ${y + 12}c12-5 22-5 34 0s22 5 34 0 22-5 34 0" opacity=".55"/>`;

export const ART = {
  stones: S(`
    <g class="fl"><ellipse class="dr" cx="100" cy="92" rx="30" ry="12"/><path class="dr" d="M78 88c8-4 18-5 28-3" opacity=".5"/></g>
    <ellipse class="dr" cx="102" cy="124" rx="46" ry="17"/><path class="dr" d="M70 118c14-6 30-7 46-4" opacity=".5"/>
    <ellipse class="dr" cx="98" cy="164" rx="64" ry="22"/><path class="dr" d="M52 156c20-8 46-9 70-5" opacity=".5"/>
    ${water(196)}`),
  candle: S(`
    <circle class="glow" cx="100" cy="70" r="46" fill="currentColor" stroke="none" opacity=".07"/>
    <path class="flame" d="M100 52c-7 9-9 16-6 22 3 5 9 5 12 0 3-6 1-13-6-22z"/>
    <path class="dr" d="M100 76v10"/>
    <path class="dr" d="M70 92h60v104a4 4 0 0 1-4 4H74a4 4 0 0 1-4-4z"/>
    <path class="dr" d="M70 98c12 5 48 5 60 0" opacity=".55"/>
    <path class="dr" d="M118 104v30" opacity=".35"/>
    <path class="dr" d="M40 204h120"/>`),
  drop: S(`
    <path class="dr fl" d="M100 40c-20 30-30 50-30 66a30 30 0 0 0 60 0c0-16-10-36-30-66z"/>
    <path class="dr fl" d="M86 106a14 14 0 0 0 12 14" opacity=".55"/>
    <ellipse class="rp" cx="100" cy="190" rx="20" ry="5"/><ellipse class="rp r2" cx="100" cy="190" rx="20" ry="5"/><ellipse class="rp r3" cx="100" cy="190" rx="20" ry="5"/>
    <ellipse class="dr" cx="100" cy="190" rx="70" ry="16" opacity=".3"/>`),
  leaf: S(`
    <g class="sw"><path class="dr" d="M100 210C98 160 104 110 118 40"/>
    ${[[106, 180, -1], [104, 160, 1], [106, 138, -1], [109, 116, 1], [112, 94, -1], [115, 72, 1], [118, 52, -1]].map(([x, y, s]) =>
      `<path class="dr" d="M${x} ${y}c${s * -26} ${-4} ${s * -34} ${-18} ${s * -30} ${-26}c${s * 14} ${0} ${s * 28} ${8} ${s * 30} ${26}z"/>`).join('')}</g>`),
  steam: S(`
    <path class="st" d="M80 110c-10-14 10-22 0-36s10-22 0-36"/><path class="st s2" d="M100 106c-10-14 10-22 0-36s10-22 0-36"/><path class="st s3" d="M120 110c-10-14 10-22 0-36s10-22 0-36"/>
    <path class="dr" d="M40 130h120c0 34-26 58-60 58s-60-24-60-58z"/>
    <path class="dr" d="M58 140c10 22 28 34 42 34" opacity=".45"/>
    <path class="dr" d="M70 196h60"/>`),
  lotus: S(`
    <g class="fl"><path class="dr" d="M100 70c-16 22-16 52 0 74 16-22 16-52 0-74z"/>
    <path class="dr" d="M100 144c-30-4-50-26-54-56 26 2 46 24 54 56z"/><path class="dr" d="M100 144c30-4 50-26 54-56-26 2-46 24-54 56z"/>
    <path class="dr" d="M100 146c-36 6-62-6-74-26 26-6 54 4 74 26z" opacity=".6"/><path class="dr" d="M100 146c36 6 62-6 74-26-26-6-54 4-74 26z" opacity=".6"/></g>
    ${water(176)}`),
  moon: S(`
    <path class="dr fl" d="M128 52a52 52 0 1 0 22 92 44 44 0 1 1-22-92z"/>
    <path class="tw" d="M60 56l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path class="tw t2" d="M150 120l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"/><path class="tw t3" d="M46 140l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z"/>
    ${water(196)}`),
  sun: S(`
    <g class="rise"><circle class="dr" cx="100" cy="150" r="40"/>
    ${[...Array(9)].map((_, i) => { const a = Math.PI + i * Math.PI / 8, x1 = 100 + Math.cos(a) * 52, y1 = 150 + Math.sin(a) * 52, x2 = 100 + Math.cos(a) * 66, y2 = 150 + Math.sin(a) * 66; return `<path class="dr" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" opacity=".6"/>`; }).join('')}</g>
    <rect x="0" y="150" width="200" height="90" fill="var(--bgp)" stroke="none"/>
    <path class="dr" d="M20 150h160"/>${water(168)}`),
  gift: S(`
    <path class="dr" d="M48 100h104v100H48z"/><path class="dr" d="M40 84h120v16H40z"/>
    <path class="dr" d="M100 84v116"/>
    <g class="bow"><path class="dr" d="M100 84c-20-30-48-22-36-4 6 8 22 6 36 4z"/><path class="dr" d="M100 84c20-30 48-22 36-4-6 8-22 6-36 4z"/></g>
    <path class="dr" d="M66 140h22M66 150h14" opacity=".4"/>`),
  bottle: S(`
    <path class="dr" d="M88 40h24v18H88z"/><path class="dr" d="M92 58v14c-18 8-26 22-26 40v82a8 8 0 0 0 8 8h52a8 8 0 0 0 8-8v-82c0-18-8-32-26-40V58"/>
    <path class="dr" d="M78 132h44v34H78z" opacity=".55"/>
    <path class="dr fl" d="M156 120c-5 7-7 11-7 14a7 7 0 0 0 14 0c0-3-2-7-7-14z"/>`),
  hands: S(`
    <path class="dr" d="M60 200c0-40 6-70 20-96 6-11 14-12 16-2l-4 40"/>
    <path class="dr" d="M140 200c0-40-6-70-20-96-6-11-14-12-16-2l4 40"/>
    <circle class="glow" cx="100" cy="86" r="30" fill="currentColor" stroke="none" opacity=".06"/>
    <path class="dr fl" d="M100 60c-5 7-7 11-7 14a7 7 0 0 0 14 0c0-3-2-7-7-14z"/>`),
  tea: S(`
    <path class="st" d="M88 92c-8-10 8-16 0-26s8-16 0-26"/><path class="st s2" d="M108 92c-8-10 8-16 0-26s8-16 0-26"/>
    <path class="dr" d="M50 110h100c0 40-22 66-50 66s-50-26-50-66z"/><path class="dr" d="M150 122c18 0 18 26 0 26"/>
    <path class="dr" d="M40 196h120"/>`)
};
