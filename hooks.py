"""Puts the cover letter on its page. The PDF is built from the same file."""
from pathlib import Path

LETTER = Path(__file__).parent / 'application/letter_body.html'


def on_page_markdown(markdown, **_):
    return markdown.replace('<!-- letter -->', LETTER.read_text())


def on_serve(server, **_):
    server.watch(str(LETTER))
