# aitechglobalolutions.com

Static site on GitHub Pages.

## Editing
- Page content lives in each `*.html` file.
- The header, footer and `<head>` tags are shared: edit `partials/header.html`,
  `partials/footer.html` or the page list in `tools/sync-layout.py`, never the copies in the pages.
- Styles: Tailwind utility classes in the HTML, plus custom styles in `src/input.css`.

## Build (after any change)
```
npm run build
```
This copies the shared layout into every page and compiles `assets/css/styles.css`.
Needs Node.js and Python. Commit the results.

## Contact form
`contact.html` posts to Web3Forms. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the key from
web3forms.com; messages then go to the inbox that created the key.
