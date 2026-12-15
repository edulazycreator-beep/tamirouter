import math, random
random.seed(7)
W, H, G = 2400, 760, 10
SEA = 556

def steps(f, x0=0, x1=W, bottom=H + 40):
    pts, x = [], x0
    while x <= x1:
        pts.append((x, int(round(f(x) / G)) * G))
        x += G
    d = "M%d %d" % pts[0]
    for i in range(1, len(pts)):
        d += " H%d V%d" % pts[i]
    d += " H%d V%d H%d Z" % (x1, bottom, x0)
    return d

def gauss(x, c, w, a):
    return a * math.exp(-((x - c) / w) ** 2)

far  = lambda x: 300 - gauss(x, 520, 380, 168) - gauss(x, 1600, 460, 40) + 6 * math.sin(x / 110)
mid  = lambda x: 442 - gauss(x, 350, 300, 200) - gauss(x, 900, 320, 78) + 5 * math.sin(x / 78)
near = lambda x: 556 - gauss(x, 200, 260, 230) - gauss(x, 560, 210, 30) + 6 * math.sin(x / 58)
cliff = lambda x: SEA - min(300, max(0, x - 1700) * 0.44) + 4 * math.sin(x / 30)

p = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 760" width="2400" height="760" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ilustrasi pixel art: lanskap pesisir Indonesia dengan gunung berundak, perahu layar, dan mercusuar di tebing.">']
p.append('<rect x="0" y="0" width="2400" height="760" fill="#f6f7f2"/>')

# land masses, filled to the bottom; sea drawn over them afterwards
p.append('<path d="%s" fill="#bcd3c5"/>' % steps(far))
p.append('<path d="%s" fill="#82b096"/>' % steps(mid))
p.append('<path d="%s" fill="#3f8b6d"/>' % steps(near))
# terrace strokes on the near hill
for i in range(10):
    y = 402 + i * 20
    w = 320 - i * 28
    p.append('<rect x="%d" y="%d" width="%d" height="6" fill="#2f7a5f" opacity="0.7"/>' % (110 + i * 9, y, max(w, 36)))

# sea, on top of the hills
p.append('<rect x="0" y="%d" width="2400" height="%d" fill="#1d8b78"/>' % (SEA, H - SEA))
for y in range(SEA + 6, H, 16):
    p.append('<rect x="%d" y="%d" width="%d" height="5" fill="#41ac97" opacity="0.55"/>' % (random.randint(0, 2320), y, random.randint(70, 240)))
p.append('<rect x="0" y="%d" width="2400" height="4" fill="#7fd0ba" opacity="0.5"/>' % SEA)

# cliff on the right
p.append('<path d="%s" fill="#14473a"/>' % steps(cliff, 1700, W))

# houses + palms on the slope (behind the shoreline)
for hx, hy in ((235, 476), (425, 508)):
    p.append('<rect x="%d" y="%d" width="34" height="22" fill="#f0e2cd"/>' % (hx, hy))
    p.append('<rect x="%d" y="%d" width="42" height="8" fill="#bf452f"/>' % (hx - 4, hy - 8))
for px, py in ((120, 428), (330, 458), (556, 486), (1960, 322), (2250, 262), (2340, 320)):
    p.append('<rect x="%d" y="%d" width="5" height="16" fill="#123a2d"/>' % (px, py + 14))
    p.append('<rect x="%d" y="%d" width="26" height="6" fill="#1c6b4c"/>' % (px - 10, py))
    p.append('<rect x="%d" y="%d" width="20" height="6" fill="#1c6b4c"/>' % (px - 7, py + 6))

# lighthouse on the cliff
lx, ly = 2060, 262
p.append('<rect x="%d" y="%d" width="56" height="136" fill="#f8fbf7"/>' % (lx, ly))
for k in range(3):
    p.append('<rect x="%d" y="%d" width="56" height="18" fill="#bf452f"/>' % (lx, ly + 28 + k * 40))
p.append('<rect x="%d" y="%d" width="74" height="12" fill="#10241d"/>' % (lx - 9, ly - 12))
p.append('<rect x="%d" y="%d" width="32" height="20" fill="#f8fbf7"/>' % (lx + 12, ly - 32))
p.append('<rect x="%d" y="%d" width="20" height="10" fill="#f6d8a8"/>' % (lx + 18, ly - 27))
p.append('<rect x="%d" y="%d" width="14" height="8" fill="#f6d8a8"/>' % (lx + 22, ly - 30))

# sailboat
bx, by = 1236, 542
p.append('<path d="M%d %d h100 l-15 20 h-70 z" fill="#10241d"/>' % (bx, by))
p.append('<rect x="%d" y="%d" width="4" height="100" fill="#10241d"/>' % (bx + 46, by - 100))
p.append('<path d="M%d %d h9 l58 74 h-67 z" fill="#f6f2e6"/>' % (bx + 54, by - 98))
p.append('<path d="M%d %d h9 l40 60 h-49 z" fill="#e6dcc4"/>' % (bx + 38, by - 84))

# birds
for bx2, by2 in ((188, 148), (232, 174), (300, 128), (2020, 146), (2070, 172)):
    p.append('<rect x="%d" y="%d" width="18" height="4" fill="#12362b"/><rect x="%d" y="%d" width="4" height="10" fill="#12362b"/>' % (bx2, by2, bx2 + 7, by2 - 6))
p.append('</svg>')
open('assets/hero-pixel.svg', 'w').write('\n'.join(p))

open('assets/favicon.svg', 'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0d1210"/><path d="M8 9h16M16 9v15" stroke="#eef3ee" stroke-width="3" stroke-linecap="square"/><rect x="10.5" y="15" width="11" height="3" fill="#4fa887"/></svg>')
print('ok')
