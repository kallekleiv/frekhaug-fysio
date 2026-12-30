# Frekhaug Fysioterapisenter

The website for frekhaugfysioterapisenter.no. It is a static site hosted for free on GitHub Pages. Every push to `main` builds and publishes it.

Run `npm install` once, then `npm run dev` to work on it locally. `npm run build && npm run preview` shows the finished site.

The text the clinic is most likely to change is in `src/content`: `staff.ts` (staff), `clinic.ts` (phone, email, address, hours) and `faq.ts` (questions shown on the front page once they have an answer). Each file explains itself in Norwegian. Page titles, descriptions and redirects from the old Wix addresses are in `src/seo.ts`.

Photos the site uses are in `public/images`, at most about 1900 pixels wide. The full-size originals are in `photos-original` and are not published on the website.
