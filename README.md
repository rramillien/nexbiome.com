# nexbiome.com

Static website for **NexBiome Therapeutics** — <https://www.nexbiome.com>.

The former WordPress site was converted into a lightweight, self-contained static site with no build step.

## Highlights

- **No cookies, no consent banner, no analytics, no trackers** (CookieYes, Google Analytics, reCAPTCHA and Google Maps embeds were removed).
- **No third-party requests except OpenStreetMap map tiles** on the Contact page (no cookies); fonts, icons, images and the Leaflet library are served locally.
- **Self-hosted fonts** (Poppins, Roboto, Roboto Slab).
- **E-mail addresses are obfuscated** in the page source (decoded and inserted by JavaScript at runtime) to limit spam harvesting.
- **Clean navigation**: working dropdown, mobile menu, anchor links, added Contact link, fixed phone link.
- **Fixed pipeline table** so all 7 columns are visible (horizontally scrollable on small screens).
- **Contact form** opens the visitor's email client and sends the message directly to `contact [at] nexbiome.com` (no backend, no stored data).
- **Interactive cookie-free map** on the Contact page: self-hosted Leaflet + OpenStreetMap tiles (zoom, pan, marker popup), static image fallback without JavaScript.
- **Footer**: updated copyright (`© 2026 Nexbiome`), cookie statement and link to the French legal notice (`mentions-legales/`); agency credit and outdated privacy policy removed.

## Structure

```
.
├── index.html                  Home
├── contact/index.html          Contact
├── mentions-legales/index.html Mentions légales
├── team/<slug>/index.html      12 team member pages
├── 404.html                    Custom not-found page
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── fonts/                  Self-hosted woff2 fonts
│   ├── vendor/leaflet/         Self-hosted Leaflet map library
│   └── images/                 Logo, photos, icons, static map
├── robots.txt
├── sitemap.xml
└── favicon.ico
```

## Local preview

Serve the folder with any static HTTP server, for example:

```bash
npx serve .
# or
python -m http.server 8000
```

Then open <http://localhost:3000> (or <http://localhost:8000>).

## Deploy

The site is published from the `main` branch with **GitHub Pages**:

<https://rramillien.github.io/nexbiome.com/>

To use the custom domain `nexbiome.com`, add it in the repository's Pages settings (a `CNAME` file will be created) and point the OVH DNS zone to GitHub Pages (see GitHub's documentation).
