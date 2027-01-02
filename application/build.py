"""Builds the CV, the cover letter and the link preview image with headless Chrome.

    python3 application/build.py

    cv.html                          -> docs/assets/Mukul_Namagiri_CV_Sampura.pdf (2 pages)
    letter.html + letter_body.html   -> docs/assets/Mukul_Namagiri_Cover_Letter_Sampura.pdf (2 pages)
    og_card.html                     -> docs/assets/og-image.png

Stops if a PDF runs over its page limit. Needs google-chrome, pdfinfo and Pillow.
"""
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'docs/assets'
THEME = (HERE.parent / 'theme/main.html').read_text()
PARTS = {'LINE': (HERE / 'line.svg.html').read_text()}
# the letter turns its page inside the numbered list, so the list closes there and carries on from 02
one, two = (HERE / 'letter_body.html').read_text().split('<!-- page -->')
PARTS['BODY1'], PARTS['BODY2'] = one + '</ol>', '<ol class="problems" style="counter-reset: p 1">' + two
for key in ('ridge', 'dune'):  # the CV and the letter wear the site's own sky line and sand
    PARTS[key.upper()] = re.search(rf'<svg class="{key}".*?</svg>', THEME, re.S).group()
RISKS = re.findall(r'<figure>(<svg.*?</svg>).*?<h3>(.*?)</h3>', (HERE.parent / 'docs/letter.md').read_text(), re.S)
PARTS['RISKS'] = '\n'.join(f'<div class="risk">{art.replace("#EAE6DB", "#F5F2EB")}<p>0{n}</p><h3>{name}</h3></div>' for n, (art, name) in enumerate(RISKS, 1))


def chrome(name, *args):
    html = (HERE / name).read_text().replace('<head>', f'<head><base href="{HERE.as_uri()}/">')
    for key, part in PARTS.items():
        html = re.sub(rf'^\s*{key}$', lambda _: part, html, flags=re.M)
    # headless Chrome now and then hangs on start; a render takes about 2 s, so give up early and try again
    for attempt in range(3):
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            src = Path(tmp) / name
            src.write_text(html)
            try:
                return subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                                       '--allow-file-access-from-files', f'--user-data-dir={tmp}/profile',
                                       '--virtual-time-budget=10000', *args, src.as_uri()],
                                      check=True, stderr=subprocess.DEVNULL, timeout=15)
            except subprocess.TimeoutExpired:
                print(f'Chrome stalled on {name}, attempt {attempt + 1} of 3')
    sys.exit(f'Chrome did not finish {name}.')


def pdf(source, target, limit):
    out = OUT / target
    chrome(source, '--no-pdf-header-footer', f'--print-to-pdf={out}')
    info = subprocess.run(['pdfinfo', str(out)], capture_output=True, text=True, check=True).stdout
    pages = int(re.search(r'Pages:\s+(\d+)', info).group(1))
    print(f'wrote {out.name}, {pages} of {limit} pages')
    if pages > limit:
        sys.exit(f'{target} runs to {pages} pages; trim it to {limit}.')


def card():
    with tempfile.TemporaryDirectory() as tmp:
        shot = Path(tmp) / 'og.png'
        chrome('og_card.html', '--window-size=1200,800', f'--screenshot={shot}')
        Image.open(shot).convert('RGB').crop((0, 0, 1200, 630)).save(OUT / 'og-image.png', optimize=True)
    print('wrote og-image.png')


if __name__ == '__main__':
    with ThreadPoolExecutor() as pool:
        for job in (pool.submit(pdf, 'cv.html', 'Mukul_Namagiri_CV_Sampura.pdf', 2),
                    pool.submit(pdf, 'letter.html', 'Mukul_Namagiri_Cover_Letter_Sampura.pdf', 2),
                    pool.submit(card)):
            job.result()
