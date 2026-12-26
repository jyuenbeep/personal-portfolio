# personal-portfolio

My personal site. A static page (HTML, CSS, plain JavaScript, no build step) served by GitHub Pages, plus a daily GitHub Action that refreshes the bookshelf.

Earlier versions are kept on the `v1`, `v2` and `v3` branches (`v3` is the macOS desktop with the terminal).

## Run locally

    python3 devserver.py   # http://localhost:5173

## Where things are

| Path | What it is |
|---|---|
| `content.js` | **Everything you'd normally edit**: intro, links (including the resume PDF), education and work rows, ID badge, skills, interests, projects, art, music, logos |
| `index.html` | Page structure, and the newspaper clippings for ServiceNow, Ford, Microsoft, HackGT and Hytech Racing |
| `styles.css` | All styling, with the design's values |
| `script.js` | Builds the page from `content.js` and runs the interactions |
| `data/books.json` | The bookshelf, written by the daily update (don't edit by hand) |
| `scripts/` | Bookshelf update: `goodreads.mjs` (all Goodreads code), `update-books.mjs`, `import-goodreads-csv.mjs` |
| `files/JasmineYuen_Resume.pdf` | The resume that Open resume shows and Download resume saves. To update it, replace this file (same name) |
| `images/`, `fonts/` | Artwork, and the Geist fonts with their license |

Common edits, all in `content.js`:

- **Art:** set `title` (and optionally `medium`, `year`) on each piece. Captions stay hidden until a piece has a title.
- **Project screenshots:** save images in `images/projects/` and list them in the project's `shots` (more than one becomes a swipeable strip with arrows). A recording is `{ video, poster, alt }`: an MP4 that plays muted on a loop while its slide is on screen (with reduced motion it waits for a click). `links` adds GitHub or demo links under the text. The GBA game takes a `video` and `poster` (played on the drawn console's 3:2 screen, the same way) or a single `screenshot`.
- **Logos:** set a logo to `null` to show the plain name instead (logos are trademarks; Georgia Tech and Northeastern ask for approval before use). `badgeSticker` is the Buzz sticker.
- **Interests:** add or remove cards freely. `technical: true` makes a card black. The ring and the Technical / Non-technical buttons adapt.

## Bookshelf (Goodreads)

The Reading section shows placeholder spines (`placeholderBooks` in content.js) until `data/books.json` has books. Visitors' browsers only read that file; Goodreads is contacted by the daily GitHub Action, never from the browser.

1. **Daily update:** on. The "Update bookshelf" Action reads the public read shelf of Goodreads user 50146388 every morning (set a `GOODREADS_USER_ID` repository variable to use a different account). Run it any time from the Actions tab to refresh right away.
2. **Page counts and dates finished:** Goodreads' widget doesn't include them. Export your library (Goodreads > My Books > Import and export), then run
   `node scripts/import-goodreads-csv.mjs ~/Downloads/goodreads_library_export.csv`
   and commit `data/goodreads-details.json`. It keeps only title, author, pages, rating and date read; the raw CSV (which can hold private notes) is git-ignored. Rerun it now and then; new books in between get page counts from Open Library when there's a confident match.

The widget isn't a supported API. If it stops working, the page keeps showing the last good shelf, the Action run fails (so you get an email), and the fix belongs in `scripts/goodreads.mjs`.

## Music

Not decided yet, so the section shows four placeholder tracks. For a hand-picked list, replace `tracks` in `content.js` with four `{ title, artist }`. For live data, Last.fm is the simplest (free API key, `user.getRecentTracks`); it would follow the same pattern as the bookshelf.

## Before launch

- [ ] Art captions (title, medium, year) for the six pieces, and confirm the drawings and their order
- [x] Schematic, Compass AI and SecureHub screenshots
- [x] Goodreads shelf connected
- [ ] Optional: Goodreads library export for exact page counts and dates finished
- [ ] Music: replace the placeholder `tracks` in content.js, or pick Last.fm
- [ ] Logo permissions (Georgia Tech, Northeastern, Stuyvesant, companies, Buzz)
- [ ] Never link or publish the GBA game's source (CS 2110 rules)
- [ ] After launch, check that SVGs are served compressed: `curl -sI -H 'Accept-Encoding: gzip' https://jyuenbeep.github.io/personal-portfolio/images/laptop.svg | grep -i content-encoding`

## Resume preview

Clicking the resume drawing opens `files/resume-preview.png` with a Download PDF button. After replacing `files/JasmineYuen_Resume.pdf`, regenerate the preview:

    qlmanage -t -s 2200 -o /tmp files/JasmineYuen_Resume.pdf && mv /tmp/JasmineYuen_Resume.pdf.png files/resume-preview.png

## Tab icon

`favicon.svg` is the "J" from Snell Roundhand Black (a macOS font), outlined as a path; `favicon.png` and `apple-touch-icon.png` are renders of it.
