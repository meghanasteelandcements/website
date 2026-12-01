# Meghana Steel & Cements — website (msc5)

React 19 + Vite 8 + React Router. Product data comes from Excel sheets in `public/data`.

## Run / build

```bash
npm install
npm run dev        # local development
npm run build      # production build -> dist/
npm run preview    # test the production build locally
```

## Things you will edit most

| What | Where |
|---|---|
| Phone, email, address, WhatsApp, social links | `src/config/site.js` |
| **Show / hide product photos per catalogue category** | `src/config/catalogue.js` (`showImages: true/false` for steel, cement, others) |
| Every navbar / footer link | `src/config/navigation.js` |
| Products in each category | `public/data/steel.xlsx`, `cement.xlsx`, `others.xlsx` |
| Home-page category cards | `public/data/categories.xlsx` |
| Product photos | `public/images/catalogue/<category>/<file>` (file name = `Image` column) |

A product with a blank `Image` cell, or a missing photo file, is shown as a text card automatically.

## Navigation structure

- Main navbar (all pages): Home · About · Products (catalogue page) · Brands · Material Guide · Contact.
  Section links such as "About" work from any page (`/#about`). The logo and "Home" always return to the home page.
- Catalogue page: sticky Steel / Cement / Construction Essentials menu (`/products#cement`).
- Material Guide page: sticky Steel / Cement / Essentials / Practical Notes menu.
- The active item highlights automatically while scrolling.

## Screen sizes (8 tiers)

`<=359` · `360–479` · `480–639` · `640–767` · `768–1023` · `1024–1279` · `1280–1535` · `>=1536`.
Spacing, side padding, container width and navbar height switch per tier via CSS variables at the bottom of `src/styles/variables.css`.

## Deploying

Build, then upload the contents of `dist/`. The site is a single-page app, so the host must send every
route to `index.html`. Ready-made files are included:

- Netlify / Cloudflare Pages: `public/_redirects`
- Vercel: `vercel.json`
- Apache / cPanel: `public/.htaccess`
- Nginx: `location / { try_files $uri /index.html; }`

Before launch: replace `www.your-domain.com` in `index.html`, `public/robots.txt` and `public/sitemap.xml`,
and fill in the social links in `src/config/site.js`.
