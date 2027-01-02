"""Builds the CV, the cover letter and the link preview image with headless Chrome.

    python3 application/build.py

    cv.html                          -> docs/assets/Mukul_Namagiri_CV_Sampura.pdf (2 pages)
    letter.html + letter_body.html   -> docs/assets/Mukul_Namagiri_Cover_Letter_Sampura.pdf (1 page)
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
PARTS = {'LINE': (HERE / 'line.svg.html').read_text(), 'BODY': (HERE / 'letter_body.html').read_text()}
for key in ('ridge', 'dune'):  # the CV wears the site's own sky line and sand
    PARTS[key.upper()] = re.search(rf'<svg class="{key}".*?</svg>', THEME, re.S).group()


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
                    pool.submit(pdf, 'letter.html', 'Mukul_Namagiri_Cover_Letter_Sampura.pdf', 1),
                    pool.submit(card)):
            job.result()
