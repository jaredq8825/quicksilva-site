# QuickSilva Analytics website

Single-page static site (plain HTML/CSS, ~10 lines of JS). No build step.

- `index.html` – all content
- `styles.css` – styling (palette is in `:root` variables at the top)
- `script.js` – footer year + quote form that opens a pre-filled email
- `assets/logo.svg`, `assets/logo-mark.svg`, `favicon.svg` – original logo files
- `CNAME` – custom domain for GitHub Pages (`quicksilvaanalytics.com`)

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy (GitHub Pages)
Push these files to a GitHub repo, then Settings > Pages > deploy from the `main` branch root.
Then point the domain's DNS at GitHub Pages (see GitHub's custom domain docs).
Not done yet: nothing has been pushed and DNS is unchanged.

## Things to confirm before going live
- Whether the legal name includes "LLC" (footer says "QuickSilva Analytics, LLC").
- Wording of the non-GMP notice and service descriptions.

Test site: https://jaredq8825.github.io/quicksilva-site/
