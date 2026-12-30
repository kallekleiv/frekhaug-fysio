# Frekhaug Fysioterapisenter

The website for frekhaugfysioterapisenter.no. It is a static site hosted for free on GitHub Pages. Every push to `main` builds and publishes it.

Run `npm install` once, then `npm run dev` to work on it locally. `npm run build && npm run preview` shows the finished site.

To change the staff page, edit `src/content/staff.ts`. The file explains how, in Norwegian. Page titles, descriptions and redirects from the old Wix addresses are in `src/seo.ts`.

Photos the site uses are in `public/images`, at most about 1900 pixels wide. The full-size originals are in `photos-original` and are not published on the website.
