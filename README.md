# SLN Products Company / Marketing Website

This folder is the standalone public information website for SLN Products / Sri Lakshmi Narayana Oil Mills.

## Included
- Home, About, Process, Gallery and Contact sections.
- Clear company positioning: SLN makes and sells its listed extracted edible oils.
- WhatsApp enquiry links.
- Optional link to the independently deployed online store.

## Not included
- Product catalogue/cart/checkout.
- Customer login, registration or order history.
- OTP or payment flows.
- Order creation or POS integration.

## Optional online store link
Set `VITE_ECOMMERCE_URL` in `.env` to the deployed ecommerce website URL. If it is empty, the main call-to-action sends customers to the official WhatsApp enquiry number.

## Build and deploy independently
```bash
npm ci
npm run build
npm run dev
```
Deploy this folder's `dist/` output as a separate site. It has its own `netlify.toml` and build output. Updating this site does not deploy or update `../ecommerce_website`.

## Shared backend
The marketing site does not call the order backend. It is a static marketing frontend and uses no private backend credentials.
