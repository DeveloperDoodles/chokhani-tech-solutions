# Chokhani Tech Solutions website

**Live site:** https://developerdoodles.github.io/chokhani-tech-solutions/

A one-page site (Next.js) that presents the two Kaarya products and links to their live demos.

- **Change wording, links or the contact email:** `app/content.ts` (the headline and section headings are in `app/page.tsx`)
- **Change colours:** the variables at the top of `app/globals.css`
- **App screens:** `app/images/`, taken from the public demos

```bash
npm run dev     # http://localhost:3000
npm run build   # static site in out/, ready for any web host
```

## Publishing

Every push to `main` rebuilds the site and puts it live on GitHub Pages (`.github/workflows/publish.yml`).
