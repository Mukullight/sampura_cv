# Mukul Namagiri: application to Sampura Research

Portfolio, CV and cover letter for the Member of Technical Staff role at Sampura Research, London.

Live site: https://mukullight.github.io/sampura_cv/

- [CV (PDF)](docs/assets/Mukul_Namagiri_CV_Sampura.pdf)
- [Cover letter (PDF)](docs/assets/Mukul_Namagiri_Cover_Letter_Sampura.pdf)

## Check the numbers

```
python3 analysis/replay_arena.py
```

Recomputes the Side-task arena rows on the Work page from the published run, including the harmless planted actions, which the original write-up doesn't report for the combined judges. Every other figure comes from the write-ups and published runs in [deployapollo](https://github.com/Mukullight/deployapollo).

## Working on it

```
pip install -r requirements.txt
mkdocs serve                      # preview
python3 application/build.py      # rebuild both PDFs and the link preview (needs google-chrome and pdfinfo)
mkdocs gh-deploy                  # publish to the gh-pages branch
```

- The letter lives in `application/letter_body.html`. The PDF and the Cover letter page both read it.
- Every graphic is a real result. The threshold table in `docs/work.md` feeds three of them:
  - the 1,314 dots on the home page, one per test file. `hooks.py` passes the table over at build time, and stops the build if a percentage isn't a whole number of files.
  - the chart on the Work page, drawn by `docs/assets/site.js`.
  - the two lines under each page title. `application/header_line.py` prints their paths, which are pasted into `theme/main.html`.
- The bars on the Work page read their lengths from the results table. The small charts on the home page keep their numbers in `docs/index.md`, so change those by hand.
- Gold always means harm caught. Blue always means something harmless flagged.
- Page titles and introductions are in the front matter of each file (`title`, `lead`).
- With reduced motion switched on, or without JavaScript, nothing moves and everything still reads.

The type and colours follow sampura.org. Fonts are Newsreader and Archivo, from Google Fonts. This is a personal application and is not affiliated with Sampura Research.
