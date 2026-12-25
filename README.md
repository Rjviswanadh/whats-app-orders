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

## Blog
- Public blog routes: `/blog` and `/blog/:slug`.
- Bilingual English/Telugu recipe content is maintained in `src/components/Blog.tsx`.
- The blog is part of the marketing website only; ecommerce and POS are unchanged.


## Website review fixes and deployment configuration
- Images use Cloudinary automatic format/quality and responsive width transformations; gallery thumbnails load lazily.
- Newsletter submission uses EmailJS. Configure `VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID` with an EmailJS template that stores or forwards `subscriber_email`/`email`. Until configured, the form clearly reports that newsletter signup is not enabled.
- Set `VITE_ECOMMERCE_URL` to the live separate store URL so “Shop online” buttons open the catalogue. Without it, calls to action correctly offer WhatsApp enquiries instead of claiming an online catalogue is available.
- Set the four `VITE_*_URL` social variables to the official profile URLs. Blank profiles are intentionally not shown as dead links.
- Privacy Policy and Terms pages are included. Review the legal wording against actual business practices before publishing.
- `/sitemap.xml`, `/favicon.svg`, social preview metadata, and a real 404 route are included.

- Sitemap generation uses Netlify's public `URL` at build time. For non-Netlify builds, set `VITE_SITE_URL` to the site's public origin.
