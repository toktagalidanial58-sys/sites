"""Мультяшный TikTok-ролик 1080x1920, 30 fps. Каждая сцена — отдельный mp4, потом склейка и звук."""
import cairo, math, subprocess, json, sys, os

W, H, FPS = 1080, 1920, 30
BG1, BG2 = (0.07, 0.08, 0.17), (0.13, 0.10, 0.28)
YEL, MINT, PINK, WHITE, INK = (1, .83, .30), (.37, .94, .71), (1, .42, .55), (1, 1, 1), (.07, .08, .17)
SKIN, HAIR, HOOD = (.91, .72, .55), (.12, .09, .08), (.33, .40, 1.0)

durs = json.load(open('durs.json'))          # длительности фраз
LINES = json.load(open('lines.json'))
GAP, START = 0.32, 0.45
starts = []
t = START
for d in durs:
    starts.append(t); t += d + GAP
END = starts[-1] + durs[-1] + 2.2
bounds = [0] + [s - 0.12 for s in starts[1:]] + [END]

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def back(x):
    x = max(0, min(1, x)); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
def rr(c, x, y, w, h, r):
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()
def font(c, size, bold=True):
    c.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); c.set_font_size(size)
def text_c(c, s, x, y, size, col, bold=True):
    font(c, size, bold); e = c.text_extents(s); c.set_source_rgb(*col); c.move_to(x - e.width / 2 - e.x_bearing, y); c.show_text(s); return e.width

def background(c, T):
    g = cairo.LinearGradient(0, 0, 0, H); g.add_color_stop_rgb(0, *BG1); g.add_color_stop_rgb(1, *BG2)
    c.set_source(g); c.paint()
    for i, (bx, by, br, col) in enumerate([(200, 380, 380, HOOD), (900, 1300, 420, PINK), (600, 900, 300, MINT)]):
        x = bx + math.sin(T * .4 + i) * 40; y = by + math.cos(T * .35 + i * 2) * 50
        rg = cairo.RadialGradient(x, y, 0, x, y, br); rg.add_color_stop_rgba(0, *col, .18); rg.add_color_stop_rgba(1, *col, 0)
        c.set_source(rg); c.arc(x, y, br, 0, 2 * math.pi); c.fill()
    # мелкие звёздочки
    for i in range(26):
        x = (i * 397) % W; y = (i * 761 + T * 18) % (H - 500)
        a = .25 + .25 * math.sin(T * 2 + i)
        c.set_source_rgba(1, 1, 1, a); c.arc(x, y, 3, 0, 2 * math.pi); c.fill()

def guy(c, x, y, s, T, wave=0, mood='smile', look=0):
    """Простой мультяшный парень: голова, причёска, худи."""
    c.save(); c.translate(x, y + math.sin(T * 3) * 6 * s); c.scale(s, s)
    # тень
    c.set_source_rgba(0, 0, 0, .25); c.save(); c.scale(1, .22); c.arc(0, 1900, 170, 0, 2 * math.pi); c.restore(); c.fill()
    # тело (худи)
    c.set_source_rgb(*HOOD); rr(c, -150, 150, 300, 300, 110); c.fill()
    c.set_source_rgba(1, 1, 1, .12); rr(c, -60, 260, 120, 70, 30); c.fill()          # карман
    c.set_source_rgb(.26, .32, .85); c.move_to(-40, 160); c.line_to(0, 230); c.line_to(40, 160); c.close_path(); c.fill()
    # рука, которая машет
    c.save(); c.translate(140, 220); c.rotate(-0.4 - wave * (0.9 + 0.35 * math.sin(T * 12)))
    c.set_source_rgb(*HOOD); rr(c, -28, -170, 56, 190, 28); c.fill()
    c.set_source_rgb(*SKIN); c.arc(0, -180, 34, 0, 2 * math.pi); c.fill(); c.restore()
    # другая рука
    c.set_source_rgb(*HOOD); c.save(); c.translate(-140, 220); c.rotate(0.25); rr(c, -28, -10, 56, 170, 28); c.fill()
    c.set_source_rgb(*SKIN); c.arc(0, 170, 32, 0, 2 * math.pi); c.fill(); c.restore()
    # шея и голова
    c.set_source_rgb(*SKIN); rr(c, -36, 110, 72, 60, 20); c.fill()
    c.arc(0, 20, 125, 0, 2 * math.pi); c.fill()
    c.arc(-122, 30, 24, 0, 2 * math.pi); c.fill(); c.arc(122, 30, 24, 0, 2 * math.pi); c.fill()
    # причёска
    c.set_source_rgb(*HAIR); c.move_to(-128, 10); c.curve_to(-140, -130, 120, -170, 132, -10)
    c.curve_to(90, -70, 40, -60, 10, -90); c.curve_to(-20, -50, -80, -60, -128, 10); c.fill()
    # брови, глаза
    blink = 1 if (T % 3.2) > .12 else .1
    for ex in (-48, 48):
        c.set_source_rgb(*HAIR); rr(c, ex - 26, -34 - (8 if mood == 'wow' else 0), 52, 11, 5); c.fill()
        c.set_source_rgb(1, 1, 1); c.save(); c.translate(ex, 10); c.scale(1, blink); c.arc(0, 0, 24 if mood == 'wow' else 20, 0, 2 * math.pi); c.restore(); c.fill()
        c.set_source_rgb(*INK); c.save(); c.translate(ex + look * 7, 12); c.scale(1, blink); c.arc(0, 0, 11, 0, 2 * math.pi); c.restore(); c.fill()
    # рот
    c.set_source_rgb(.55, .18, .2)
    if mood == 'wow':
        c.save(); c.translate(0, 78); c.scale(1, 1.3); c.arc(0, 0, 20, 0, 2 * math.pi); c.restore(); c.fill()
    else:
        c.arc(0, 62, 38, .15 * math.pi, .85 * math.pi); c.close_path(); c.fill()
        c.set_source_rgb(1, 1, 1); c.rectangle(-26, 64, 52, 10); c.fill()
    # румянец
    c.set_source_rgba(1, .45, .45, .25); c.arc(-82, 55, 18, 0, 2 * math.pi); c.fill(); c.arc(82, 55, 18, 0, 2 * math.pi); c.fill()
    c.restore()

def phone(c, x, y, s, rot=0, screen=None):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.set_source_rgba(0, 0, 0, .35); rr(c, -150 + 14, -300 + 20, 300, 600, 46); c.fill()
    c.set_source_rgb(.09, .09, .11); rr(c, -150, -300, 300, 600, 46); c.fill()
    c.set_source_rgb(.16, .18, .3); rr(c, -134, -284, 268, 568, 34); c.fill()
    c.set_source_rgb(.09, .09, .11); rr(c, -45, -276, 90, 22, 11); c.fill()
    if screen: screen(c)
    c.restore()

def bubble(c, x, y, w, h, col, txt, size, txtcol=INK):
    c.set_source_rgba(0, 0, 0, .25); rr(c, x + 8, y + 12, w, h, 28); c.fill()
    c.set_source_rgb(*col); rr(c, x, y, w, h, 28); c.fill()
    text_c(c, txt, x + w / 2, y + h / 2 + size * .36, size, txtcol)

def caption(c, idx, lt):
    """Субтитры: фраза построчно, сказанные слова подсвечиваются жёлтым."""
    if idx >= len(LINES): return
    line = LINES[idx].replace('—', '–'); words = line.split()
    prog = max(0, min(1, (lt) / durs[idx]))
    font(c, 58); lines = []; cur = ''
    for wd in words:
        test = (cur + ' ' + wd).strip()
        if c.text_extents(test).x_advance > W - 160 and cur: lines.append(cur); cur = wd
        else: cur = test
    lines.append(cur)
    y0 = H - 400 - (len(lines) - 1) * 76
    spoken = int(prog * len(words) + .5); k = 0
    for li, ln in enumerate(lines):
        ws = ln.split(); tw = c.text_extents(ln).x_advance; x = W / 2 - tw / 2; y = y0 + li * 76
        for wd in ws:
            col = YEL if k < spoken else WHITE
            c.move_to(x, y); c.text_path(wd); c.set_source_rgba(0, 0, 0, .9); c.set_line_width(10); c.set_line_join(cairo.LINE_JOIN_ROUND); c.stroke()
            c.move_to(x, y); c.set_source_rgb(*col); c.show_text(wd)
            x += c.text_extents(wd + ' ').x_advance; k += 1

# ---------- сцены ----------
def s0(c, u, T):  # хук: уведомление +50 000 ₸
    guy(c, W / 2, 900, .98, T, mood='wow' if u > .9 else 'smile', look=-1)
    a = ease((u - .15) / .5)
    def scr(cc):
        cc.set_source_rgb(.95, .96, 1); rr(cc, -134, -284, 268, 568, 34); cc.fill()
        text_c(cc, '12:41', 0, -200, 40, INK)
    phone(c, 260, 640 + (1 - a) * 300, .78, -.12, scr)
    p = back((u - .9) / .45)
    if p > 0:
        c.save(); c.translate(W / 2, 330); c.scale(p, p)
        c.set_source_rgba(0, 0, 0, .3); rr(c, -400 + 10, -110 + 14, 800, 220, 40); c.fill()
        c.set_source_rgb(1, 1, 1); rr(c, -400, -110, 800, 220, 40); c.fill()
        c.set_source_rgb(*MINT); c.arc(-300, 0, 58, 0, 2 * math.pi); c.fill()
        text_c(c, '₸', -300, 22, 70, INK)
        font(c, 36, False); c.set_source_rgb(.4, .42, .5); c.move_to(-215, -32); c.show_text('Аударым түсті')
        font(c, 78); c.set_source_rgb(.1, .6, .35); c.move_to(-218, 52); c.show_text('+50 000 ₸')
        c.restore()
    # конфетти
    if u > 1.0:
        for i in range(40):
            v = u - 1.0; ang = i * 2.39; sp = 300 + (i * 53) % 400
            x = W / 2 + math.cos(ang) * sp * v; y = 330 + math.sin(ang) * sp * v + 500 * v * v
            c.set_source_rgba(*[YEL, MINT, PINK, WHITE][i % 4], max(0, 1 - v / 2.2)); c.save(); c.translate(x, y); c.rotate(v * 6 + i); c.rectangle(-9, -5, 18, 10); c.fill(); c.restore()

def s1(c, u, T):  # кто я: офис и команда зачёркнуты, только телефон
    guy(c, W / 2, 800, .92, T, wave=1 if u < 2.2 else 0)
    items = [('Офис', 210, 380, .6), ('Команда', W - 210, 380, 1.5)]
    for name, x, y, at in items:
        p = back((u - at) / .4)
        if p <= 0: continue
        c.save(); c.translate(x, y); c.scale(p, p)
        c.set_source_rgb(.2, .22, .38); rr(c, -160, -70, 320, 140, 36); c.fill()
        text_c(c, name, 0, 18, 52, WHITE)
        k = ease((u - at - .5) / .35)
        if k > 0:
            c.set_source_rgb(*PINK); c.set_line_width(14); c.set_line_cap(cairo.LINE_CAP_ROUND)
            c.move_to(-170, -60); c.line_to(-170 + 340 * k, -60 + 120 * k); c.stroke()
        c.restore()
    p = back((u - 3.4) / .45)
    if p > 0:
        def scr(cc):
            g = cairo.LinearGradient(0, -284, 0, 284); g.add_color_stop_rgb(0, *MINT); g.add_color_stop_rgb(1, .2, .7, .9)
            cc.set_source(g); rr(cc, -134, -284, 268, 568, 34); cc.fill(); text_c(cc, '✓', 0, 40, 160, WHITE)
        phone(c, W - 230, 820, .62 * p, .15, scr)
        c.set_source_rgba(*YEL, .25 * p); c.arc(W - 230, 820, 260 * p, 0, 2 * math.pi); c.fill()

def s2(c, u, T):  # схема: карта → сообщение → сайт за 1 день
    # карта
    c.save(); c.translate(W / 2, 560)
    c.set_source_rgb(.16, .18, .32); rr(c, -440, -330, 880, 660, 44); c.fill()
    c.set_source_rgba(1, 1, 1, .07); c.set_line_width(26)
    for x in (-260, -40, 190): c.move_to(x, -330); c.line_to(x + 60, 330); c.stroke()
    for y in (-180, 40, 220): c.move_to(-440, y); c.line_to(440, y - 40); c.stroke()
    pins = [(-330, -230), (-150, -80), (40, -250), (250, -120), (-280, 140), (110, 120), (320, 220), (-60, 250)]
    for i, (px, py) in enumerate(pins):
        p = back((u - .1 - i * .08) / .35)
        if p <= 0: continue
        hot = i == 5
        col = PINK if hot else (.55, .6, .8)
        c.save(); c.translate(px, py - 20 * p); c.scale(p * (1.25 + .12 * math.sin(T * 6) if hot and u > 1.2 else p), p * (1.25 if hot and u > 1.2 else 1))
        c.set_source_rgb(*col); c.arc(0, -40, 34, 0, 2 * math.pi); c.fill(); c.move_to(-26, -24); c.line_to(0, 14); c.line_to(26, -24); c.fill()
        c.set_source_rgb(1, 1, 1); c.arc(0, -40, 13, 0, 2 * math.pi); c.fill(); c.restore()
    if u > 1.3:
        k = ease((u - 1.3) / .3); c.set_source_rgba(1, 1, 1, k)
        bubble(c, 110 - 150, 120 - 160, 300, 74, PINK, 'сайты жоқ', 36, WHITE)
    c.restore()
    # сообщение летит
    if u > 2.4:
        k = ease((u - 2.4) / .7)
        x = W / 2 + 110 + (k) * 0; y = 760 - k * 0
        bubble(c, 120, 960 + (1 - k) * 120, 560, 110, WHITE, 'Сәлеметсіз бе! 👋'.replace(' 👋', ''), 46)
    # сайт собирается
    if u > 3.9:
        k = ease((u - 3.9) / .8)
        c.save(); c.translate(W / 2, 1140 + (1 - k) * 80)
        c.set_source_rgba(0, 0, 0, .3); rr(c, -330 + 12, -40 + 16, 660, 300, 30); c.fill()
        c.set_source_rgb(1, 1, 1); rr(c, -330, -40, 660, 300, 30); c.fill()
        c.set_source_rgb(.9, .91, .95); rr(c, -330, -40, 660, 50, 30); c.fill(); c.rectangle(-330, -10, 660, 20); c.fill()
        for i, col in enumerate([PINK, YEL, MINT]): c.set_source_rgb(*col); c.arc(-295 + i * 30, -15, 9, 0, 2 * math.pi); c.fill()
        bars = [(-290, 40, 360 * k, 34, HOOD), (-290, 95, 520 * ease((u - 4.2) / .6), 18, (.75, .77, .85)), (-290, 128, 440 * ease((u - 4.4) / .6), 18, (.75, .77, .85)), (-290, 180, 200 * ease((u - 4.7) / .5), 50, YEL)]
        for bx, by, bw, bh, col in bars:
            if bw > 1: c.set_source_rgb(*col); rr(c, bx, by, bw, bh, min(bh / 2, bw / 2)); c.fill()
        c.restore()
        p = back((u - 5.3) / .4)
        if p > 0:
            c.save(); c.translate(W / 2 + 330, 1110); c.scale(p, p)
            c.set_source_rgb(*MINT); c.arc(0, 0, 80, 0, 2 * math.pi); c.fill()
            c.set_source_rgb(*INK); c.set_line_width(18); c.set_line_cap(cairo.LINE_CAP_ROUND); c.move_to(-34, 2); c.line_to(-8, 28); c.line_to(38, -26); c.stroke()
            c.restore()
            text_c(c, '1 күнде', W / 2 + 330, 1240, 44, MINT)

def s3(c, u, T):  # программист не нужен
    c.save(); c.translate(W / 2, 520)
    c.set_source_rgb(.11, .12, .22); rr(c, -400, -220, 800, 440, 36); c.fill()
    font(c, 40, False)
    code = ['<div class="hero">', '  function sell() {', '    return site;', '  }', '</div>']
    for i, ln in enumerate(code):
        c.set_source_rgb(*[MINT, PINK, YEL, PINK, MINT][i]); c.move_to(-350, -140 + i * 66); c.show_text(ln)
    k = ease((u - .9) / .45)
    if k > 0:
        c.set_source_rgb(*PINK); c.set_line_width(24); c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.move_to(-380, -200); c.line_to(-380 + 760 * k, -200 + 400 * k); c.stroke()
        if u > 1.35: c.move_to(380, -200); c.line_to(380 - 760 * ease((u - 1.35) / .45), -200 + 400 * ease((u - 1.35) / .45)); c.stroke()
    c.restore()
    guy(c, W / 2 - 170, 930, .68, T, mood='smile', look=1)
    def scr(cc):
        cc.set_source_rgb(.95, .96, 1); rr(cc, -134, -284, 268, 568, 34); cc.fill()
        for i in range(4): cc.set_source_rgb(*[HOOD, MINT, YEL, PINK][i]); rr(cc, -100, -200 + i * 110, 200, 80, 18); cc.fill()
    phone(c, W / 2 + 230, 960, .58, .1, scr)
    tap = (u * 2.2) % 1
    c.set_source_rgba(*YEL, .6 * (1 - tap)); c.arc(W / 2 + 230, 930, 40 + 70 * tap, 0, 2 * math.pi); c.set_line_width(8); c.stroke()

def s4(c, u, T):  # три карточки
    cards = [('1', 'Кімге жазу', MINT, .05), ('2', 'Не деп жазу', YEL, 1.25), ('3', 'Бағасын айту', PINK, 2.6)]
    for i, (n, t_, col, at) in enumerate(cards):
        p = back((u - at) / .45)
        if p <= 0: continue
        y = 300 + i * 260
        c.save(); c.translate(W / 2, y); c.scale(p, p); c.rotate((-1) ** i * .03)
        c.set_source_rgba(0, 0, 0, .3); rr(c, -420 + 12, -110 + 16, 840, 220, 44); c.fill()
        c.set_source_rgb(1, 1, 1); rr(c, -420, -110, 840, 220, 44); c.fill()
        c.set_source_rgb(*col); c.arc(-300, 0, 70, 0, 2 * math.pi); c.fill()
        text_c(c, n, -300, 28, 80, INK)
        font(c, 60); c.set_source_rgb(*INK); c.move_to(-190, 22); c.show_text(t_)
        c.restore()
    guy(c, W / 2, 1040, .45, T, wave=1 if u > 3.6 else 0)

def plane(c, x, y, s):
    c.save(); c.translate(x, y); c.scale(s, s)
    g = cairo.LinearGradient(-150, -150, 150, 150); g.add_color_stop_rgb(0, .35, .75, 1); g.add_color_stop_rgb(1, .15, .5, .95)
    c.set_source(g); c.arc(0, 0, 150, 0, 2 * math.pi); c.fill()
    c.set_source_rgb(1, 1, 1); c.move_to(-82, -6); c.line_to(78, -70); c.line_to(48, 78); c.line_to(6, 40); c.line_to(-14, 68); c.line_to(-16, 26); c.close_path(); c.fill()
    c.set_source_rgb(.8, .88, 1); c.move_to(-16, 26); c.line_to(60, -48); c.line_to(6, 40); c.close_path(); c.fill()
    c.restore()

def s5(c, u, T):  # призыв
    p = back(u / .5)
    plane(c, W / 2, 470 + math.sin(T * 2.5) * 14, 1.05 * p)
    k = ease((u - .4) / .5)
    if k > 0:
        text_c(c, 'Үйренгің келсе', W / 2, 770, 74, WHITE)
        text_c(c, 'Телеграмға жаз', W / 2, 860, 74, YEL)
    k2 = back((u - .9) / .5)
    if k2 > 0:
        c.save(); c.translate(W / 2, 1030); c.scale(k2, k2)
        pulse = 1 + .03 * math.sin(T * 6)
        c.scale(pulse, pulse)
        c.set_source_rgb(1, 1, 1); rr(c, -380, -80, 760, 160, 80); c.fill()
        text_c(c, '@xxx888ggg', 0, 30, 84, INK)
        c.restore()
    guy(c, W / 2, 1150, .4, T, wave=1)

SCENES = [s0, s1, s2, s3, s4, s5]

def render(i):
    a, b = bounds[i], bounds[i + 1]
    n = int(round((b - a) * FPS))
    out = f'scene_{i}.tmp.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    for f in range(n):
        T = a + f / FPS; u = T - a
        c = cairo.Context(surf); background(c, T)
        SCENES[i](c, u, T)
        li = max(j for j in range(len(starts)) if starts[j] - .05 <= T or j == 0)
        if T >= starts[0] - .05: caption(c, li, T - starts[li])
        # переход: короткая вспышка-затемнение на стыке
        if u < .18 and i > 0: c.set_source_rgba(*BG1, 1 - u / .18); c.paint()
        surf.flush(); p.stdin.write(bytes(surf.get_data()))
    p.stdin.close(); p.wait()
    if p.returncode == 0: os.replace(out, f'scene_{i}.mp4')

def still(i, u, path):
    a = bounds[i]; T = a + u
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf); background(c, T); SCENES[i](c, u, T)
    li = max(j for j in range(len(starts)) if starts[j] - .05 <= T or j == 0); caption(c, li, T - starts[li]); surf.write_to_png(path)

if __name__ == '__main__':
    if sys.argv[1] == 'still':
        for i in range(6): still(i, min(bounds[i + 1] - bounds[i] - .1, 4.6), f'still_{i}.png')
    else:
        for i in map(int, sys.argv[1:]): render(i)
    print('END', round(END, 2), [round(x, 2) for x in bounds])
