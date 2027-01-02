"""Prints the two SVG paths drawn under each page title in theme/main.html.

They are real data: tier 1 of Security cascade on its 1,314 test files, read
right to left through the threshold table in docs/research.md (0.95 down to 0.05).
The template uses the first path twice: as the line, and closed off as the ground below it.
"""
import re
from pathlib import Path

TABLE = (Path(__file__).resolve().parent.parent / 'docs/research.md').read_text()
ROWS = re.findall(r'<tr><td>(0\.\d\d)</td><td>([\d.]+)</td><td>([\d.]+)</td>', TABLE)
W, H, PAD, TOP = 1000, 48, 3, 75


def path(col):
    pts = [(i * W / (len(ROWS) - 1), H - PAD - float(r[col]) / TOP * (H - 2 * PAD)) for i, r in enumerate(reversed(ROWS))]
    slope = [(b[1] - a[1]) / (b[0] - a[0]) for a, b in zip(pts, pts[1:])]
    # monotone cubic: smooth, passes through every point, never overshoots
    tan = [slope[0]] + [0 if a * b <= 0 else 2 * a * b / (a + b) for a, b in zip(slope, slope[1:])] + [slope[-1]]
    d = f'M{pts[0][0]:.0f} {pts[0][1]:.1f}'
    for (x0, y0), (x1, y1), t0, t1 in zip(pts, pts[1:], tan, tan[1:]):
        h = (x1 - x0) / 3
        d += f'C{x0 + h:.0f} {y0 + t0 * h:.1f} {x1 - h:.0f} {y1 - t1 * h:.1f} {x1:.0f} {y1:.1f}'
    return d


if __name__ == '__main__':
    assert len(ROWS) == 19, f'expected 19 thresholds, found {len(ROWS)}'
    print('caught ', path(1))
    print('flagged', path(2))
