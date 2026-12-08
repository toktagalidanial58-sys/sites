import numpy as np, json, wave, subprocess
from scipy.signal import butter, sosfilt, sosfiltfilt
SR = 44100; END = 28.8; D = 2.4; P0 = 13.42
def S(t): return t + D if t >= P0 else t
N = int(SR * END)
rs = np.random.RandomState(11)
mus = np.zeros((N, 2)); sfx = np.zeros((N, 2))

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x, axis=0)
def add(buf, t, x, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    if x.ndim == 1: x = np.stack([x * (1 - max(0, pan)), x * (1 + min(0, pan))], 1)
    n = min(len(x), N - i)
    if i < 0: x = x[-i:]; n = min(len(x), N); i = 0
    buf[i:i + n] += x[:n] * g
def env(n, a=.002, d=None, k=6.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4))
    return e * np.exp(-t * k) if d is None else e * np.clip(1 - t / d, 0, 1)
def tt(d): return np.arange(int(d * SR)) / SR
def nhz(m): return 440 * 2 ** ((m - 69) / 12)

# ---------- instruments ----------
def kick(g=1.0, punch=1.0):
    t = tt(.55); f = 45 + 130 * np.exp(-t * 28); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t * 6.5) * 1.1 + np.tanh(np.sin(ph) * 3) * np.exp(-t * 18) * .4 * punch
    x[:200] += rs.randn(200) * np.linspace(.6, 0, 200) * punch
    return np.tanh(x * 1.3) * g
def clap():
    t = tt(.35); n = rs.randn(len(t)); e = np.zeros(len(t))
    for o in (0, .011, .022): e += np.exp(-np.clip(t - o, 0, None) * 60) * (t >= o)
    e += np.exp(-t * 14) * .5
    return bp(n * e, 900, 5500) * 1.1
def hat(open_=False):
    t = tt(.25 if open_ else .06); x = hp(rs.randn(len(t)), 7000, 4) * np.exp(-t * (9 if open_ else 70))
    return x * (.5 if open_ else .38)
def sub808(f0, d, f1=None):
    t = tt(d); f = np.full(len(t), f0) if f1 is None else f0 + (f1 - f0) * np.clip(t / .12, 0, 1)
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) + .25 * np.sin(2 * ph)
    e = np.minimum(1, t / .005) * np.clip(1 - (t - d + .06) / .06, 0, 1)
    return np.tanh(x * 1.6) * e * .55
def ks(freq, d=.7, bright=.6, damp=.996):
    # Karplus-Strong pluck (dombra-like)
    n = int(d * SR); L = max(2, int(SR / freq)); buf = (rs.rand(L) * 2 - 1); buf = lp(buf, 2000 + 7000 * bright, 1)
    out = np.zeros(n); b = buf.copy(); idx = 0
    for i in range(n):
        v = b[idx]; nxt = b[(idx + 1) % L]; b[idx] = damp * .5 * (v + nxt); out[i] = v; idx = (idx + 1) % L
    body = bp(out, 180, 3200, 2)
    return (out * .6 + body * .8) * np.exp(-np.arange(n) / SR * 2.2)
_ks_cache = {}
def pluck(m, d=.6, br=.6):
    k = (m, d, br)
    if k not in _ks_cache: _ks_cache[k] = ks(nhz(m), d, br)
    return _ks_cache[k]
def pad(ms, d, g=.12):
    t = tt(d); x = np.zeros(len(t))
    for m in ms:
        for det in (-.08, .0, .08):
            f = nhz(m) * 2 ** (det / 12); x += ((t * f) % 1 * 2 - 1)
    x = lp(x, 1400, 2) / (len(ms) * 3)
    e = np.minimum(1, t / .4) * np.minimum(1, (d - t) / .4)
    return x * e * g
def riser(d, g=.5):
    t = tt(d); n = rs.randn(len(t)); out = np.zeros(len(t)); seg = int(SR * .02)
    for i in range(0, len(t), seg):
        f = 400 + 9000 * (i / len(t)) ** 2; out[i:i + seg] = bp(n[i:i + seg + 400], f, min(f * 1.6, 20000), 1)[:len(out[i:i + seg])]
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * (t / d) ** 2) / SR) * .25
    return (out + tone) * (t / d) ** 2 * g
def impact(g=1.0):
    t = tt(1.6); f = 35 + 70 * np.exp(-t * 6); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    x += lp(rs.randn(len(t)), 1800, 2) * np.exp(-t * 7) * .8
    return np.tanh(x * 1.6) * g
def whoosh(d=.4, up=True, g=.5):
    t = tt(d); n = rs.randn(len(t)); out = np.zeros(len(t)); seg = 512
    for i in range(0, len(t), seg):
        r = i / len(t); f = (500 + 5000 * r) if up else (5500 - 5000 * r); out[i:i + seg] = bp(n[i:i + seg], f, f * 1.8, 1)[:len(out[i:i + seg])]
    return out * np.sin(np.pi * t / d) ** 2 * g
def ding(f=1320, g=.25, d=.35):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 14) * g
def pop(g=.3):
    t = tt(.09); f = 300 + 1600 * t / .09; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 40) * g
def click(g=.15):
    t = tt(.02); return hp(rs.randn(len(t)), 2500, 2) * np.exp(-t * 300) * g
def cash():
    t = tt(1.0); x = np.zeros(len(t))
    for f, dl in ((2093, 0), (2637, .05), (3136, .1), (4186, .14)):
        tt2 = np.clip(t - dl, 0, None); x += np.sin(2 * np.pi * f * tt2) * np.exp(-tt2 * 6) * (t >= dl)
    return x * .18

# ---------- grid ----------
BEAT = .5; BAR = 2.0; DROP = 7.62; O = DROP - 3 * BAR  # bars at O + k*BAR
CH = [(50, [62, 65, 69]), (46, [58, 62, 65]), (53, [57, 60, 65]), (48, [55, 60, 64])]  # Dm Bb F C (roots midi)

# --- tension: 0 .. DROP ---
for k in range(int(DROP / BEAT) + 1):
    t = k * BEAT
    add(mus, t, click(.22), 1, .3 if k % 2 else -.3); add(mus, t, ding(3000, .03, .05), 1, .3 if k % 2 else -.3)  # clock tick
for k in range(4):  # heartbeat
    b = O - BAR + k * BAR
    for o, g in ((0, .55), (.28, .35)):
        if 0 <= b + o < DROP - .2: add(mus, b + o, lp(kick(g, .2), 300), 1)
dr = tt(DROP); drone = (np.sin(2 * np.pi * nhz(38) * dr) + .4 * np.sin(2 * np.pi * nhz(50) * dr * 1.003)) * np.minimum(1, dr / 1.5) * .16
add(mus, 0, drone, 1)
add(mus, .0, pad([62, 65, 69], DROP, .09), 1)
add(mus, DROP - 1.6, riser(1.6, .45), 1)
# --- drop section DROP .. 19.15, and 20.22 .. 24.0 ---
def beat_section(a, b, full=True):
    k0 = int(np.ceil((a - O) / BAR - 1e-6)); k = k0
    while O + k * BAR < b - .01:
        bar = O + k * BAR; ci = (k - k0) % 4 if a < 19 else (k - k0 + 2) % 4; root, notes = CH[ci]
        # kick pattern (trap half-time)
        for o in (0, .75, 1.25) if full else (0,):
            if bar + o < b: add(mus, bar + o, kick(.9), 1)
        if bar + 1.0 < b: add(mus, bar + 1.0, clap(), .55)
        # hats 8ths + rolls
        for i in range(16 if full else 8):
            ht = bar + i * (BAR / 16 if full else BAR / 8)
            if ht < b: add(mus, ht, hat(), .9 if i % 4 == 0 else .55, .35)
        if full and k % 2 == 1:
            for i in range(6):
                ht = bar + 1.75 + i * BAR / 48
                if ht < b: add(mus, ht, hat(), .45, .35)
        if bar + 1.5 < b: add(mus, bar + 1.5, hat(True), .5, -.3)
        # 808
        d = min(BAR, b - bar)
        if d > .05: add(mus, bar, sub808(nhz(root - 12), min(1.2, d)), 1)
        if bar + 1.25 < b: add(mus, bar + 1.25, sub808(nhz(root - 12 + 7), min(.7, b - bar - 1.25), nhz(root - 12)), .8)
        # dombra strum: ta-ka-ta pattern on chord tones
        pat = [0, .25, .375, .75, 1.0, 1.25, 1.375, 1.75]
        for j, o in enumerate(pat):
            if bar + o >= b: break
            m = notes[j % 3] + (12 if j in (3, 7) else 0)
            add(mus, bar + o, pluck(m, .5, .5 + .3 * (j % 2)), .5 if j % 2 == 0 else .32, -.25 if j % 2 else .25)
        add(mus, bar, pad(notes, min(BAR, b - bar), .07), 1)
        k += 1
beat_section(DROP, 19.15 + D, True)
beat_section(20.22 + D, 25.6 + D, True)
# break 19.15..20.22: pad + riser
add(mus, 19.15 + D, pad([62, 65, 69], 1.07, .1), 1)
add(mus, 19.3 + D, riser(.92, .4), 1)
# outro hit
add(mus, 25.6 + D, impact(.7), 1); add(mus, 25.6 + D, pluck(62, 1.0, .7), .6); add(mus, 25.6 + D, pluck(69, 1.0, .7), .4)

# ---------- SFX ----------
for i in range(18): add(sfx, .05 + i * .036, click(.12), 1, .1)
for c in (2.75, 4.75, 7.62, 13.42, 15.82, 19.15 + D): add(sfx, c - .28, whoosh(.42, True, .32), 1)
for i in range(8): add(sfx, 13.52 + i * .275, whoosh(.18, i % 2 == 0, .14), 1, .4 if i % 2 else -.4)
add(sfx, 14.42, pop(.3), 1); add(sfx, 14.42, ding(1976, .12), 1)
add(sfx, 1.97, impact(.55), 1); add(sfx, 1.97, clap(), .35)
for k in range(8): add(sfx, 2.75 + k / 3.6, ding(1320 if k % 2 else 1568, .12), 1, .4 if k % 2 else -.4)
add(sfx, 4.22, impact(.25), 1)
add(sfx, 7.08, impact(.35), 1)
add(sfx, 7.62, impact(.8), 1)
add(sfx, 7.82, ding(1760, .14), 1)
for s in (8.25, 9.85, 10.4, 11.0): add(sfx, s, pop(.28), 1)
add(sfx, 12.1, pop(.3), 1); add(sfx, 12.12, ding(1976, .12), 1)
for k in range(9): add(sfx, 13.6 + D + k * .62, ding(1320 if k % 2 else 1568, .07), 1, .3 if k % 2 else -.3)
for s in (14.3 + D, 15.8 + D, 17.75 + D): add(sfx, s, ding(2093, .16, .5), 1); add(sfx, s, pop(.2), 1)
add(sfx, 19.15 + D, impact(.6), 1)
add(sfx, 19.72 + D, whoosh(.25, False, .3), 1)
add(sfx, 20.22 + D, impact(.9), 1); add(sfx, 20.22 + D, cash(), 1.2)
add(sfx, 21.45 + D, impact(.5), 1); add(sfx, 21.95 + D, pop(.3), 1); add(sfx, 21.97 + D, ding(1568, .12, .5), 1)

# ---------- voice ----------
T = json.load(open('timing.json'))
vo = np.zeros(N)
VOS = [(f'vo_e/{i}.wav', S(s)) for i, s in enumerate(T['st']) if i != 5] + [('vo_e/p.wav', 13.42 + .15)]
for fn, s in VOS:
    x = subprocess.run(['ffmpeg', '-v', 'error', '-i', fn, '-af', 'highpass=f=80,equalizer=f=200:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1:g=2,acompressor=threshold=-18dB:ratio=3:attack=5:release=60', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(x, '<i2').astype(float) / 32768; j = int(s * SR); n = min(len(a), N - j); vo[j:j + n] += a[:n]
vo /= np.max(np.abs(vo)) + 1e-9
# sidechain duck music by voice
ve = np.abs(vo); w = int(SR * .03); ve = np.convolve(ve, np.ones(w) / w, 'same'); ve = ve / (ve.max() + 1e-9)
att = lp(np.clip(ve * 4, 0, 1), 6, 1); duck = 1 - .5 * np.clip(att, 0, 1)
mus = hp(mus, 25); mus *= duck[:, None]
mus /= np.max(np.abs(mus)) + 1e-9; sfx /= np.max(np.abs(sfx)) + 1e-9
mix = mus * .42 + sfx * .30 + np.stack([vo, vo], 1) * .80
fade = np.ones(N); fl = int(SR * .6); fade[-fl:] = np.linspace(1, 0, fl); mix *= fade[:, None]
mix = np.tanh(mix * 1.1) / np.tanh(1.1)
def wr(fn, x):
    y = (np.clip(x, -1, 1) * 32767).astype('<i2')
    with wave.open(fn, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr('mix_raw.wav', mix); wr('music_only.wav', mus * .7)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.2:LRA=9', '-ar', '44100', 'mix.wav'], check=True)
print('ok')
