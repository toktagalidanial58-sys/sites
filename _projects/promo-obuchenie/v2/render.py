"""Мультяшный TikTok-ролик 1080x1920, 30 fps. Каждая сцена — отдельный mp4, потом склейка и звук."""
import cairo, math, subprocess, json, sys, os

W, H, FPS = 1080, 1920, 30
BG1, BG2 = (0.07, 0.08, 0.17), (0.13, 0.10, 0.28)
YEL, MINT, PINK, WHITE, INK = (1, .83, .30), (.37, .94, .71), (1, .42, .55), (1, 1, 1), (.07, .08, .17)
SKIN, HAIR, HOOD = (.91, .72, .55), (.12, .09, .08), (.33, .40, 1.0)

durs = json.load(open('durs.json'))          # длительности фраз
LINES = json.load(open('captions.json'))
GAP, START = 0.24, 0.12
starts = []
t = START
for d in durs:
    starts.append(t); t += d + GAP
END = starts[-1] + durs[-1] + 1.8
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
    line = LINES[idx].replace('—', '–'); words = line.split(' ')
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
def notif(c, x, y, sc, amount):
    c.save(); c.translate(x, y); c.scale(sc, sc)
    c.set_source_rgba(0, 0, 0, .3); rr(c, -380 + 10, -90 + 14, 760, 180, 40); c.fill()
    c.set_source_rgb(1, 1, 1); rr(c, -380, -90, 760, 180, 40); c.fill()
    c.set_source_rgb(*MINT); c.arc(-290, 0, 52, 0, 2 * math.pi); c.fill(); text_c(c, '₸', -290, 22, 62, INK)
    font(c, 32, False); c.set_source_rgb(.4, .42, .5); c.move_to(-212, -24); c.show_text('Оплата получена')
    font(c, 66); c.set_source_rgb(.1, .6, .35); c.move_to(-214, 46); c.show_text(amount)
    c.restore()

def s0(c, u, T):  # хук: одно сообщение → 400 компаний
    n = int(1 + 399 * ease((u - .25) / 2.6) ** 1.6)
    # сетка мини-сообщений
    cols, rows = 8, 8
    shown = min(cols * rows, int(n / 400 * cols * rows + .999))
    for k in range(shown):
        i, j = k % cols, k // cols
        x = 95 + i * 127; y = 545 + j * 90
        c.set_source_rgba(1, 1, 1, .16 + .1 * ((k * 7) % 3)); rr(c, x - 50, y - 28, 100, 56, 18); c.fill()
        c.set_source_rgba(*MINT, .9); c.arc(x + 34, y + 14, 6, 0, 2 * math.pi); c.fill()
    # главное сообщение
    p = back(u / .35)
    c.save(); c.translate(W / 2, 410); c.scale(p, p)
    c.set_source_rgba(0, 0, 0, .35); rr(c, -400 + 10, -80 + 14, 800, 160, 40); c.fill()
    c.set_source_rgb(.86, .98, .82); rr(c, -400, -80, 800, 160, 40); c.fill()
    font(c, 44); c.set_source_rgb(*INK); c.move_to(-350, -8); c.show_text('Здравствуйте! Подскажите,')
    c.move_to(-350, 48); c.show_text('у вас есть сайт?')
    c.restore()
    # счётчик
    sc = 1 + .08 * math.sin(T * 14) * (1 if u < 2.9 else 0)
    c.save(); c.translate(W / 2, 230); c.scale(sc, sc)
    text_c(c, f'{n}', 0, 0, 150, YEL); c.restore()
    text_c(c, 'компаний', W / 2, 300 - 0, 44, WHITE)

def s1(c, u, T):  # три оплаты по 50 000
    for i, at in enumerate([.15, .55, .95]):
        p = back((u - at) / .4)
        if p > 0: notif(c, W / 2, 300 + i * 210 - (1 - p) * 120, p, '+50 000 ₸')
    p = back((u - 2.1) / .5)
    if p > 0:
        c.save(); c.translate(W / 2, 1060); c.scale(p, p)
        text_c(c, '150 000 ₸', 0, 0, 150, YEL); text_c(c, 'с телефона', 0, 90, 56, WHITE); c.restore()
    if u > 2.2:
        for i in range(44):
            v = u - 2.2; ang = i * 2.39; sp = 300 + (i * 53) % 420
            x = W / 2 + math.cos(ang) * sp * v; y = 1000 + math.sin(ang) * sp * v + 520 * v * v
            c.set_source_rgba(*[YEL, MINT, PINK, WHITE][i % 4], max(0, 1 - v / 2)); c.save(); c.translate(x, y); c.rotate(v * 6 + i); c.rectangle(-9, -5, 18, 10); c.fill(); c.restore()

def s2(c, u, T):  # не программист / 19 / без офиса
    rows = [('Не программист', .1), ('19 лет', 1.0), ('Без офиса', 1.75)]
    for i, (t_, at) in enumerate(rows):
        p = back((u - at) / .4)
        if p <= 0: continue
        y = 330 + i * 190
        c.save(); c.translate(90 + (1 - p) * -200, y)
        c.set_source_rgb(.2, .22, .38); rr(c, 0, -70, 640, 140, 40); c.fill()
        c.set_source_rgb(*MINT); c.arc(70, 0, 42, 0, 2 * math.pi); c.fill()
        c.set_source_rgb(*INK); c.set_line_width(12); c.set_line_cap(cairo.LINE_CAP_ROUND); c.move_to(50, 2); c.line_to(66, 18); c.line_to(92, -14); c.stroke()
        font(c, 54); c.set_source_rgb(1, 1, 1); c.move_to(140, 20); c.show_text(t_)
        c.restore()
    guy(c, W - 220, 1060, .62, T, wave=1 if u > 2.0 else 0)

def s3(c, u, T):  # секрет — одна фраза
    def scr(cc):
        cc.set_source_rgb(.93, .95, .92); rr(cc, -134, -284, 268, 568, 34); cc.fill()
        cc.set_source_rgb(.86, .98, .82); rr(cc, -110, -200, 210, 330, 22); cc.fill()
        for i in range(7):
            hot = i == 3
            w = [170, 150, 180, 175, 120, 160, 90][i]
            if hot:
                g = .5 + .5 * math.sin(T * 6)
                cc.set_source_rgba(*YEL, .35 + .3 * g); rr(cc, -104, -178 + i * 44, 198, 34, 12); cc.fill()
            cc.set_source_rgb(*((.25, .27, .32) if hot else (.62, .66, .62))); rr(cc, -96, -170 + i * 44, w, 18, 9); cc.fill()
    p = back(u / .45)
    phone(c, W / 2, 640, 1.12 * p, -.04, scr)
    k = back((u - 1.6) / .45)
    if k > 0:
        c.save(); c.translate(W / 2 + 300, 330); c.rotate(.12); c.scale(k, k)
        c.set_source_rgb(*PINK); c.arc(0, 0, 120, 0, 2 * math.pi); c.fill()
        text_c(c, '1', 0, 10, 110, WHITE); text_c(c, 'фраза', 0, 62, 36, WHITE); c.restore()
    q = (u * 1.4) % 1
    c.set_source_rgba(*YEL, .8 * (1 - q)); c.arc(W / 2, 640 - 30, 80 + 260 * q, 0, 2 * math.pi); c.set_line_width(6); c.stroke()

def s4(c, u, T):  # что получат
    cards = [('1', 'Ту самую фразу', MINT, .15), ('2', 'Кому писать', YEL, 1.05), ('3', 'Как назвать цену', PINK, 1.9)]
    for i, (n, t_, col, at) in enumerate(cards):
        p = back((u - at) / .45)
        if p <= 0: continue
        y = 300 + i * 260
        c.save(); c.translate(W / 2, y); c.scale(p, p); c.rotate((-1) ** i * .03)
        c.set_source_rgba(0, 0, 0, .3); rr(c, -420 + 12, -110 + 16, 840, 220, 44); c.fill()
        c.set_source_rgb(1, 1, 1); rr(c, -420, -110, 840, 220, 44); c.fill()
        c.set_source_rgb(*col); c.arc(-300, 0, 70, 0, 2 * math.pi); c.fill()
        text_c(c, n, -300, 28, 80, INK)
        font(c, 56); c.set_source_rgb(*INK); c.move_to(-195, 20); c.show_text(t_)
        c.restore()
    guy(c, W / 2, 1040, .45, T, wave=1 if u > 3.2 else 0)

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
        text_c(c, 'Хочешь научиться?', W / 2, 770, 74, WHITE)
        text_c(c, 'Пиши в Телеграм', W / 2, 860, 74, YEL)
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
        if u < .12 and i > 0: c.set_source_rgba(1, 1, 1, .5 * (1 - u / .12)); c.paint()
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
