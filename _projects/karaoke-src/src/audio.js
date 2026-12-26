// Своя музыка: бит, бас, пэд и голос-синтезатор. Готовых записей здесь нет.
const F = m => 440 * Math.pow(2, (m - 69) / 12);
export const BPM = 92, BEAT = 60 / BPM, LEAD = 4, BARS = 4;
const A1 = [0, 2, 4, 7, 7, 9, 7, 4, 2, 4], A2 = [7, 9, 7, 4, 2, 4, 2, -3, 0, 0];
// слоги -> ноты: [начало, длина, нота, слог, строка]
export function song(lines) { const N = []; lines.forEach((syl, l) => { const c = l ? A2 : A1; syl.forEach((s, i) => { const last = i === syl.length - 1; N.push({ t: LEAD + l * 8 + i * .64, d: last ? 1.35 : .56, m: 69 + c[Math.min(i, last ? 9 : 8)], s, l, i }); }); }); return N; }
export const END = LEAD + 16.4;

export function createAudio() {
  let ac, out, music, lead, lg, lf, an, buf, stream, timer = 0, t0 = 0;
  const init = () => { if (ac) return; ac = new (window.AudioContext || window.webkitAudioContext)(); const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = .8; out.connect(c); c.connect(ac.destination); music = ac.createGain(); music.connect(out);
    lg = ac.createGain(); lg.gain.value = 0; lf = ac.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 1900; lf.Q.value = 2; lead = [0, 7].map((d, i) => { const o = ac.createOscillator(); o.type = i ? 'triangle' : 'sawtooth'; o.detune.value = d; const g = ac.createGain(); g.gain.value = i ? .5 : .16; o.connect(g); g.connect(lf); o.start(); return o; }); const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.4; vg.gain.value = 9; vib.connect(vg); lead.forEach(o => vg.connect(o.detune)); vib.start(); lf.connect(lg); lg.connect(out);
    const dl = ac.createDelay(1), fb = ac.createGain(), w = ac.createGain(); dl.delayTime.value = BEAT * .75; fb.gain.value = .32; w.gain.value = .28; lg.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(w); w.connect(out); };
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
  const osc = (ty, f, t, a, v, d, f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + .12); env(g, t, a, v, d); o.connect(g); g.connect(music); o.start(t); o.stop(t + d + .05); };
  let nb; const noise = (t, v, d, hp) => { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate); const q = nb.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = hp; env(g, t, .002, v, d); s.connect(f); f.connect(g); g.connect(music); s.start(t); s.stop(t + d + .02); };
  const CH = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]];
  function schedule() {
    for (let b = 0; b < LEAD + BARS * 4 + 1; b++) { const t = t0 + b * BEAT; if (b < LEAD) { osc('square', b === 0 ? 1320 : 990, t, .002, .05, .07); continue; }
      const k = b - LEAD, bar = Math.min(3, Math.floor(k / 4)), c = CH[bar]; osc('sine', 130, t, .002, .55, .28, 46); if (k % 2) noise(t, .22, .14, 1500); noise(t + BEAT / 2, .10, .05, 7000); noise(t + BEAT * .75, .04, .04, 8000);
      [0, .5].forEach(h => osc('triangle', F(c[0] - 12), t + h * BEAT, .01, h ? .16 : .26, BEAT * .45)); if (k % 4 === 0) c.forEach(m => { osc('sawtooth', F(m), t, .25, .018, BEAT * 4.1); osc('triangle', F(m + 12), t, .3, .035, BEAT * 4.1); }); }
  }
  return {
    get on() { return !!ac; }, now: () => ac ? (ac.currentTime - t0) / BEAT : 0,
    async start(voice) { init(); await ac.resume(); music.gain.value = voice ? .28 : .85; t0 = ac.currentTime + .12; schedule(); },
    stop() { if (!ac) return; lg.gain.setTargetAtTime(0, ac.currentTime, .05); music.gain.setTargetAtTime(0, ac.currentTime, .08); if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; an = null; } const m = music; setTimeout(() => m.disconnect(), 600); music = ac.createGain(); music.connect(out); },
    note(m) { if (!ac) return; if (m == null) return lg.gain.setTargetAtTime(0, ac.currentTime, .05); lead.forEach(o => o.frequency.setTargetAtTime(F(m), ac.currentTime, .018)); lg.gain.setTargetAtTime(.34, ac.currentTime, .02); },
    async mic() { init(); stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true } }); await ac.resume(); an = ac.createAnalyser(); an.fftSize = 2048; buf = new Float32Array(2048); ac.createMediaStreamSource(stream).connect(an); },
    // громкость и нота голоса, всё считается на устройстве
    listen() { if (!an) return { v: 0, m: null }; an.getFloatTimeDomainData(buf); let e = 0; for (let i = 0; i < 2048; i++) e += buf[i] * buf[i]; const v = Math.sqrt(e / 2048); if (v < .012) return { v, m: null }; const sr = ac.sampleRate, lo = Math.floor(sr / 900), hi = Math.min(1000, Math.floor(sr / 75)); let best = 0, bl = 0, pr = 0, up = false; const r = []; for (let l = lo; l <= hi; l++) { let s = 0, n = 0; for (let i = 0; i < 1000; i += 2) { s += buf[i] * buf[i + l]; n += buf[i] * buf[i] + buf[i + l] * buf[i + l]; } r[l] = 2 * s / (n || 1); if (r[l] > best) best = r[l]; } if (best < .55) return { v, m: null }; for (let l = lo + 1; l < hi; l++) if (r[l] > best * .92 && r[l] >= r[l - 1] && r[l] >= r[l + 1]) { bl = l; break; } if (!bl) return { v, m: null }; return { v, m: 69 + 12 * Math.log2(sr / bl / 440) }; }
  };
}
