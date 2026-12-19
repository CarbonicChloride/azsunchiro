# azsunchiro.com (static site)

Static HTML/CSS/JS site for Arizona Sun Chiropractic & Rehab.

## Local preview

This site uses clean URLs (e.g. `/about`) which are rewritten by `.htaccess` on Apache.
For local preview, use the included Python helper (handles extensionless URLs):

```powershell
py serve.py 8080 .
```

Then open http://127.0.0.1:8080/

(Plain `python -m http.server 8080` also works, but extensionless links like `/about` will 404.)

## Backup

A local backup copy may exist at `C:\dev\azsunchiro-backup` (created during maintenance). 
Do not deploy the backup folder.

## Basic workflow (optional, requires Node/npm)

```powershell
npm run serve          # start local server (Python)
npm run format:check   # check formatting with Prettier
npm run format         # format HTML/CSS/JS/JSON/MD
npm run check:links    # crawl local site for broken links (start server first)
```

## Deploy notes

- Production target is Apache-style hosting (`.htaccess` included for rewrites/caching/compression).
- Keep `robots.txt` and `sitemap.xml` updated when adding/removing pages.
- `appointment.html` and `contactform.html` are embed/form endpoints used by pages/modals.
- `mobile.html` is a lightweight mobile landing page (noindex) and not the main homepage.

## Manual QA checklist

- Mobile nav opens/closes and links work.
- Home page hero, CTA buttons, and appointment modal work.
- Contact/appointment forms submit correctly on the real host.
- Check key pages on a phone: `/`, `/about`, `/auto`, `/contact`, `/fees`.
