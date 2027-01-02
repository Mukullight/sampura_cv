"""Fills two placeholders at build time, so nothing on the site is written twice.

<!-- letter -->      the cover letter; the PDF is built from the same file
<!-- thresholds -->  the threshold table in docs/research.md, as JSON, for the dots on the home page
"""
import json
import re
from pathlib import Path

from mkdocs.exceptions import PluginError

ROOT = Path(__file__).parent
LETTER = ROOT / 'application/letter_body.html'
PAGE = ROOT / 'docs/research.md'
ROW = re.compile(r'<tr><td>(0\.\d\d)</td><td>([\d.]+)</td><td>([\d.]+)</td><td>([\d.]+)</td></tr>')
FILES = 657  # vulnerable test files, and the same number of fixed ones


def thresholds():
    rows = [[float(v) for v in row] for row in ROW.findall(PAGE.read_text())]
    if len(rows) != 19:
        raise PluginError(f'Expected 19 thresholds in {PAGE.name}, found {len(rows)}.')
    # Each dot stands for one file, so every percentage has to be a whole number of files.
    for level, *shares in rows:
        for share in shares[:2]:
            if abs(round(FILES * share / 100) / FILES * 100 - share) > 0.06:
                raise PluginError(f'{share}% at threshold {level} is not a whole number of {FILES} files.')
    return f'<script type="application/json" id="thresholds">{json.dumps(rows)}</script>'


def on_page_markdown(markdown, **_):
    if '<!-- thresholds -->' in markdown:
        markdown = markdown.replace('<!-- thresholds -->', thresholds())
    return markdown.replace('<!-- letter -->', LETTER.read_text())


def on_serve(server, **_):
    server.watch(str(LETTER))
