# Atelier Rose: Salon Website

A multi-page website for a fictional hair and beauty salon in East London, built in React from a Figma design.

**Live site:** https://atelier-rose-salon-red.vercel.app

## Pages

- **Home:** hero, services, story, Instagram gallery and opening hours
- **Our Story:** the salon's philosophy and products
- **Service Menu:** five categories with prices and a sticky category bar on mobile
- **Book Online:** a four-step booking flow (service → date → time → details) with each service's price and duration, a running summary, and a calendar that follows the salon's opening hours
- **Contact Us:** contact form and careers section
- **Owner** (`/owner`, not linked): password-protected list of bookings to confirm or cancel
- **Owner demo** (`/owner-demo`, linked in the footer): a read-only copy with made-up bookings, generated in the browser

## Features

- Responsive: a stacked mobile layout up to 900px, and the 1440px desktop design scaled down to fit smaller windows above that
- Client-side routing with React Router, including links to individual service sections
- The booking flow checks each step before you can continue, only offers times that let the service finish by closing, and preselects a category when you arrive from the Service Menu
- Accessible markup: labelled controls, `aria-current` on the active page and step, and the menu closes with Esc

The contact form is a labelled demo: nothing is sent or saved. Bookings are stored, but no emails go out, and everything is replaced with sample bookings once a day.

## How booking works

- `shared/`: services, prices, durations, opening hours and form checks, used by both the website and the server
- `api/`: small server functions that Vercel runs
  - `GET /api/slots`: free times for a service and date, in London time
  - `POST /api/bookings`: checks everything again, then saves the booking as `pending`
  - `/api/owner/*`: log in and out, list, confirm and cancel. All but the login need the login cookie
  - `GET /api/cron/reset`: the daily reset, called by Vercel with `CRON_SECRET`
- `db/schema.sql`: the one database table. Its `no_overlap` rule stops two bookings in the same category overlapping, even if they arrive at the same moment

## Tech

React 19, TypeScript, Vite, React Router, plain CSS (one stylesheet per component), Vercel Functions, Neon Postgres, Oxlint.

## Run locally

Create a Neon database, run `db/schema.sql` in its SQL editor, then copy `.env.example` to `.env.local` and fill it in.

```bash
npm install
npm run dev      # development server, including the API
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build (pages only, no API)
```

## Deploying

Add the four variables from `.env.example` in Vercel under Project > Settings > Environment Variables, then deploy. The functions run in Singapore (`regions` in `vercel.json`) to be near the database; change it if yours is elsewhere.

The site is set up for Vercel: `vercel.json` sends each page's address to `index.html` so links like `/services` load directly, and any other address gets the "Page not found" page with a 404 status. If you add a page, add its address to `vercel.json` too. If the domain changes, update the `og:url` and `og:image` tags in `index.html` to match, so link previews keep working.

## Credits

**Design:** [Salon Website](https://www.figma.com/community/file/1356868603662498455/salon-website) by **Faria Siddiqi**, from the Figma Community, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The design was adapted, not copied as-is. I built it in React, then:

- rewrote the text and the service menu, and replaced the placeholder items and prices
- added a mobile layout, plus scaling for screens between 901px and 1439px
- made the booking flow interactive (calendar, time slots based on opening hours, form checks)
- redrew a few small graphics (dropdown arrows, the booking confirmation tick) and made the favicon from the file's lotus icon
- shrank and recompressed the images for the web

The photos and illustrations come from the Figma file and remain the property of their original creators.

Atelier Rose is fictional. The phone number is from Ofcom's range reserved for drama, and the email addresses use the reserved `.example` domain.
