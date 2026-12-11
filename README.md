# Vine Beauty Center

Static website for a ladies’ beauty center in Hay Al Sharq, Sharjah.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal.html`
- `services/colour.html`
- `services/facials.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading.html`
- `services.html`

Vercel serves `404.html` for missing pages. The sitemap includes the 14 content pages.

## Deploy on Vercel

Import the repository using the **Other** framework preset. Use the repository root, leave install and build commands empty, and set the output directory to `.`.

The initial site URL is `https://vine-beauty.vercel.app/`. When connecting the permanent domain, run the following from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script updates page metadata, the sitemap, robots.txt and this README. Repeating the command with the same origin leaves the files unchanged.

## Images and owner checks

Use responsive WebP photographs with explicit width, height and alt text. Preload each photographic hero and lazy-load images below it. The shared social preview is a 1200 × 630 JPEG. Use a new filename when replacing an immutable cached asset.

The owner still needs to confirm the WhatsApp number **054 404 2422**. The site shows the **4.7** rating read live from Google Maps on 10 Dec 2026, without a review count. The photographs labelled **Style inspiration** are references and do not depict the client’s work.
