# Mukul Namagiri: application to Sampura Research

Portfolio, CV and cover letter for the Member of Technical Staff role at Sampura Research, London.

Live site: https://mukullight.github.io/sampura_cv/

- [CV (PDF)](docs/assets/Mukul_Namagiri_CV_Sampura.pdf)
- [Cover letter (PDF)](docs/assets/Mukul_Namagiri_Cover_Letter_Sampura.pdf)

## Check the numbers

```
python3 analysis/replay_arena.py
```

Recomputes the Side-task arena rows on the Research & projects page from the published run, including the harmless planted actions, which the original write-up doesn't report for the combined judges. Every other figure comes from the write-ups and published runs in [deployapollo](https://github.com/Mukullight/deployapollo).

## Working on it

```
pip install -r requirements.txt
mkdocs serve                      # preview
python3 application/build.py      # rebuild both PDFs and the link preview (needs google-chrome and pdfinfo)
mkdocs gh-deploy                  # publish to the gh-pages branch
```

- `application/print.css` is the page design the CV and the letter share. The CV in `application/cv.html` uses the same wording as the CV in [deployapollo](https://github.com/Mukullight/deployapollo). Only the stylesheet and the "Prepared for" line belong to this application.
- The letter lives in `application/letter_body.html`, in the same wording as the letter in deployapollo. The PDF and the Cover letter page both read it. The `<!-- page -->` mark is where the PDF turns to page 2.
- Every graphic is a real result. The threshold table in `docs/research.md` feeds three of them:
  - the 1,314 dots on the home page, one per test file. `hooks.py` passes the table over at build time, and stops the build if a percentage isn't a whole number of files.
  - the chart under Security cascade on the same page, drawn by `docs/assets/site.js`.
  - the two lines under each page title. `application/header_line.py` prints their paths, which are pasted into `theme/main.html`.
- The bars in each project’s results table read their lengths from the table itself. The small charts beside each project keep their own numbers in the same file, so change those by hand.
- The rows of dots under each test bed are drawn in `docs/research.md` itself: one dot is one case, or one in a hundred. An outlined dot marks a step that hasn’t run. The thumbnails further down take `--zoom`, `--from`, `--fit` and `--at` in their `style` to choose what they show.
- `docs/work/index.html` forwards the old `work/` address to Research & projects, so links shared before still land on the right project.
- Gold always means harm caught. Blue always means something harmless flagged.
- The menu is set in `mkdocs.yml`. Page titles and introductions are in the front matter of each file (`title`, `lead`, and `heading` when the page title differs from its menu name). Put a `lead` in quotes if it contains a colon.
- Logos, skill icons, thumbnails and book covers are in `docs/images/`. The covers and the list in `docs/books.md` are generated, so change them through `application/covers.py`. It needs the `bookshelf` folder from the geodesic_cv repository: `python3 application/covers.py path/to/application/bookshelf`.
- With reduced motion switched on, or without JavaScript, nothing moves and everything still reads.

The type and colours follow sampura.org. Fonts are Newsreader and Archivo, from Google Fonts. This is a personal application and is not affiliated with Sampura Research.
