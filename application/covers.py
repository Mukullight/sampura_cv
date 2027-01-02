"""Draws the 57 bookshelf covers in this site's colours and type.

    python3 application/covers.py PATH/TO/geodesic_cv/application/bookshelf

The drawings, the list of books and their citations live in the geodesic_cv repository, and every
portfolio site uses them. Only the palette below belongs to this one. Writes docs/images/books/ and
the list inside docs/books.md. Needs fonttools and PyYAML.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

if len(sys.argv) != 2 or not (Path(sys.argv[1]) / 'covers.py').is_file():
    sys.exit(__doc__)
sys.path.insert(0, sys.argv[1])
sys.dont_write_bytecode = True
import covers  # noqa: E402

# title font and weight, author font and weight, title size, then (ground, text, line, second line)
covers.SITES['sampura'] = ('newsreader', 500, 'archivo', 400, 31, [
    ('#1C2333', '#F5F2EB', '#8FB6E8', '#E8AE4A'),
    ('#EAE6DB', '#232B3C', '#232B3C', '#C4872A'),
    ('#DDA03A', '#1C2333', '#1C2333', '#F5F2EB'),
    ('#FBF9F4', '#232B3C', '#3F6CA8', '#C4872A'),
    ('#3F6CA8', '#F5F2EB', '#CFE0F5', '#F0C574'),
])
PAGE = ROOT / 'docs/books.md'
covers.draw('sampura', ROOT / 'docs/images/books', PAGE)
PAGE.write_text(PAGE.read_text().replace('../../images/', '../images/'))  # the page sits one level higher here
