# Retrorift

Storefront, wholesale ordering and back office for Retrorift, built with Next.js 15 (App Router), Tailwind CSS v4, motion and zustand.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What's here

- **Storefront** (`src/app/(site)`): home, shop, product pages, collections, Lookbook, Limited Edition, wholesale ordering, checkout, order tracking, and the footer pages.
- **Back office** (`src/app/admin`): admin dashboard (orders, products, collections, delivery partners, settings) and the delivery partner portal. The two are separated by role.

## Prototype notes

This is a front-end prototype. Orders, sign-in, admin data and sign-ups are kept in the browser (localStorage), and payments run in test mode. The custom backend will replace these.

On deploy, set `ADMIN_HOST` (for example `admin.retrorift.com`) to serve the back office from its own subdomain.
