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
- The two lines under the name are real results: tier 1 of Security cascade at 19 thresholds. `application/header_line.py` draws them from the table in `docs/work.md`.
- The chart on the Work page is drawn by `docs/assets/site.js` from that same table.

The layout follows sampura.org. Fonts are Newsreader and Archivo, from Google Fonts. This is a personal application and is not affiliated with Sampura Research.
