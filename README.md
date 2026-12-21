# SGML Clean Solutions – Website

Static website for **SGML Clean Solutions** (cleaning, floor care and snow removal in Lowell and across Massachusetts) — https://sgmlcleansolutions.com

- **Language:** English by default, with a Spanish translation from the language
  selector (remembered per visitor). Each language has its own URL
  (`?lang=es`), translated in the browser. Only the English URLs are in the sitemap and
  canonical; there are no `hreflang` tags, because `?lang=es` serves the same HTML. All texts live
  in `translations.js`.
- **Quote form:** replaces the old embedded Google Form. Validated in the browser and
  sent to a Google Apps Script backend that stores requests in a private Google Sheet
  and emails the business. Setup and security details:
  [`backend/google-apps-script/README.md`](backend/google-apps-script/README.md).
- **SEO:** unique titles/descriptions, canonical + hreflang, Open Graph/Twitter cards,
  `LocalBusiness`, `Article` and `BreadcrumbList` structured data, `sitemap.xml`,
  `robots.txt`, optimized and descriptively named images with explicit dimensions and
  lazy loading.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Home page (English). Translatable elements use `data-i18n*` attributes. |
| `gallery/` | Photo & video gallery of real jobs (`index.html`, `gallery.js`). To add media: copy the file to `assets/`, add an `<li>` to `#gallery-grid` with a descriptive `alt`, and list it in `sitemap.xml` and the page JSON-LD for SEO. |
| `translations.js` | English and Spanish texts for every page. |
| `i18n.js` | Shared language switching (URL, canonical, internal links). |
| `config.js` | Form endpoint URL and optional Cloudflare Turnstile site key. |
| `script.js` | Home page: menu, quote form validation/submission, UI behaviour. |
| `analytics.js` | Google Analytics loader (deferred until the page has loaded). |
| `styles.css` | Home page styles. |
| `sitemap.xml`, `robots.txt`, `site.webmanifest`, `404.html` | SEO / site files. |
| `backend/google-apps-script/Code.gs` | Secure form backend (paste into Apps Script). |

## After publishing

1. Deploy the form backend (see its README) and check `FORM_ENDPOINT` in `config.js`.
2. In [Google Search Console](https://search.google.com/search-console) add the domain
   and submit `https://sgmlcleansolutions.com/sitemap.xml`.
3. Create/claim the **Google Business Profile** with the same name, address and phone
   as the website (NAP consistency is key for local SEO), and link the website.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploying to Hostinger

The site auto-deploys: Hostinger (hPanel > Git) is connected to this repo's
`main` branch, so every push to `main` goes live in a minute or two. The
manual options below are only a fallback.

Hostinger needs `index.html` **directly inside `public_html`**. GitHub's
"Download ZIP" wraps everything in an `SGM-main/` folder, so Hostinger cannot
find the site. Either:

- upload `sgm-hostinger.zip` (built with
  `git archive --format=zip -o sgm-hostinger.zip HEAD`, files at the root,
  without `backend/`), or
- extract `SGM-main.zip` and upload the **contents** of `SGM-main/` (not the
  folder itself) into `public_html`, including the hidden `.htaccess` file.

## Service pages

Each service has its own indexable page under `services/<slug>/`, generated from the
texts (English and Spanish) in `tools/build_services.py`:

    python3 tools/build_services.py

Edit the texts there and run the script again; it rewrites the pages and
`services/services-i18n.js`. Remember to add any new page to `sitemap.xml`.
