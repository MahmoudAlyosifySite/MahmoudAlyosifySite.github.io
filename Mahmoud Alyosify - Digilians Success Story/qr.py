"""Minimal QR Code encoder (byte mode, version 3, error-correction level M).

Enough for one short URL; written here because no QR library is installed.
Usage: python qr.py <text> <out.svg> [out.png]
"""
import sys

VERSION = 3
SIZE = 17 + 4 * VERSION          # 29
DATA_CW = 44                     # version 3-M: 44 data codewords, 1 block
ECC_CW = 26                      # 26 EC codewords
ECL_BITS = 0                     # format bits for level M


def gf_mul(x, y):
    z = 0
    for i in reversed(range(8)):
        z = (z << 1) ^ ((z >> 7) * 0x11D)
        z ^= ((y >> i) & 1) * x
    return z


def rs_divisor(degree):
    res = [0] * (degree - 1) + [1]
    root = 1
    for _ in range(degree):
        for j in range(len(res)):
            res[j] = gf_mul(res[j], root)
            if j + 1 < len(res):
                res[j] ^= res[j + 1]
        root = gf_mul(root, 0x02)
    return res


def rs_remainder(data, divisor):
    res = [0] * len(divisor)
    for b in data:
        factor = b ^ res.pop(0)
        res.append(0)
        for i, coef in enumerate(divisor):
            res[i] ^= gf_mul(coef, factor)
    return res


def encode_data(text):
    raw = text.encode('utf-8')
    if len(raw) > 42:
        raise ValueError('too long for version 3-M')
    bits = []
    def put(val, n):
        bits.extend((val >> i) & 1 for i in reversed(range(n)))
    put(0b0100, 4)
    put(len(raw), 8)
    for b in raw:
        put(b, 8)
    cap = DATA_CW * 8
    put(0, min(4, cap - len(bits)))
    put(0, (8 - len(bits) % 8) % 8)
    pad = 0xEC
    while len(bits) < cap:
        put(pad, 8)
        pad ^= 0xEC ^ 0x11
    data = [int(''.join(map(str, bits[i:i + 8])), 2) for i in range(0, cap, 8)]
    return data + rs_remainder(data, rs_divisor(ECC_CW))


class Grid:
    def __init__(self):
        self.m = [[False] * SIZE for _ in range(SIZE)]
        self.f = [[False] * SIZE for _ in range(SIZE)]

    def setf(self, x, y, dark):
        self.m[y][x] = dark
        self.f[y][x] = True

    def function_patterns(self):
        for i in range(SIZE):
            self.setf(6, i, i % 2 == 0)
            self.setf(i, 6, i % 2 == 0)
        for cx, cy in ((3, 3), (SIZE - 4, 3), (3, SIZE - 4)):
            for dy in range(-4, 5):
                for dx in range(-4, 5):
                    x, y = cx + dx, cy + dy
                    if 0 <= x < SIZE and 0 <= y < SIZE:
                        self.setf(x, y, max(abs(dx), abs(dy)) not in (2, 4))
        cx = cy = 22
        for dy in range(-2, 3):
            for dx in range(-2, 3):
                self.setf(cx + dx, cy + dy, max(abs(dx), abs(dy)) != 1)
        self.format_bits(0)

    def format_bits(self, mask):
        data = ECL_BITS << 3 | mask
        rem = data
        for _ in range(10):
            rem = (rem << 1) ^ ((rem >> 9) * 0x537)
        bits = (data << 10 | rem) ^ 0x5412
        g = lambda i: (bits >> i) & 1 == 1
        for i in range(6):
            self.setf(8, i, g(i))
        self.setf(8, 7, g(6))
        self.setf(8, 8, g(7))
        self.setf(7, 8, g(8))
        for i in range(9, 15):
            self.setf(14 - i, 8, g(i))
        for i in range(8):
            self.setf(SIZE - 1 - i, 8, g(i))
        for i in range(8, 15):
            self.setf(8, SIZE - 15 + i, g(i))
        self.setf(8, SIZE - 8, True)

    def place(self, codewords):
        i, total = 0, len(codewords) * 8
        right = SIZE - 1
        while right >= 1:
            if right == 6:
                right = 5
            for vert in range(SIZE):
                for j in range(2):
                    x = right - j
                    upward = ((right + 1) & 2) == 0
                    y = SIZE - 1 - vert if upward else vert
                    if not self.f[y][x] and i < total:
                        self.m[y][x] = (codewords[i >> 3] >> (7 - (i & 7))) & 1 == 1
                        i += 1
            right -= 2

    def apply_mask(self, mask):
        fns = [
            lambda x, y: (x + y) % 2 == 0,
            lambda x, y: y % 2 == 0,
            lambda x, y: x % 3 == 0,
            lambda x, y: (x + y) % 3 == 0,
            lambda x, y: (x // 3 + y // 2) % 2 == 0,
            lambda x, y: x * y % 2 + x * y % 3 == 0,
            lambda x, y: (x * y % 2 + x * y % 3) % 2 == 0,
            lambda x, y: ((x + y) % 2 + x * y % 3) % 2 == 0,
        ]
        fn = fns[mask]
        for y in range(SIZE):
            for x in range(SIZE):
                if not self.f[y][x] and fn(x, y):
                    self.m[y][x] = not self.m[y][x]

    def penalty(self):
        p = 0
        rows = self.m
        cols = [[self.m[y][x] for y in range(SIZE)] for x in range(SIZE)]
        for line in rows + cols:
            run, prev = 0, None
            for v in line:
                if v == prev:
                    run += 1
                else:
                    if run >= 5:
                        p += run - 2
                    run, prev = 1, v
            if run >= 5:
                p += run - 2
        for y in range(SIZE - 1):
            for x in range(SIZE - 1):
                c = self.m[y][x]
                if c == self.m[y][x + 1] == self.m[y + 1][x] == self.m[y + 1][x + 1]:
                    p += 3
        dark = sum(v for r in self.m for v in r)
        k = abs(dark * 20 - SIZE * SIZE * 10) // (SIZE * SIZE)
        p += k * 10
        return p


def build(text):
    cw = encode_data(text)
    best = None
    for mask in range(8):
        g = Grid()
        g.function_patterns()
        g.place(cw)
        g.apply_mask(mask)
        g.format_bits(mask)
        score = g.penalty()
        if best is None or score < best[0]:
            best = (score, g)
    return best[1].m


def to_svg(m, quiet=4, color='#111'):
    n = len(m) + quiet * 2
    d = ''.join(f'M{x + quiet} {y + quiet}h1v1h-1z'
                for y, row in enumerate(m) for x, v in enumerate(row) if v)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" '
            f'shape-rendering="crispEdges"><rect width="{n}" height="{n}" fill="#fff"/>'
            f'<path fill="{color}" d="{d}"/></svg>')


def to_png(m, path, scale=10, quiet=4):
    from PIL import Image, ImageDraw
    n = (len(m) + quiet * 2) * scale
    im = Image.new('L', (n, n), 255)
    dr = ImageDraw.Draw(im)
    for y, row in enumerate(m):
        for x, v in enumerate(row):
            if v:
                x0, y0 = (x + quiet) * scale, (y + quiet) * scale
                dr.rectangle([x0, y0, x0 + scale - 1, y0 + scale - 1], fill=0)
    im.save(path)


if __name__ == '__main__':
    text, svg_out = sys.argv[1], sys.argv[2]
    m = build(text)
    with open(svg_out, 'w', encoding='utf-8') as fh:
        fh.write(to_svg(m))
    if len(sys.argv) > 3:
        to_png(m, sys.argv[3])
