# Goodwork Studio

A fast, mobile-first static storefront for practical freelance business templates. It is plain HTML, CSS, and vanilla JavaScript; there are no runtime dependencies, tracking scripts, or build step.

## Run locally

Open `index.html` directly, or serve this folder with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No install or build command is required.

## Products and checkout

Five starter products are in `products/downloads/`; each has a preview page in `products/`. Files are provided in editable Markdown or CSV format. To add a product:

1. Add its downloadable file under `products/downloads/`.
2. Add an entry in `assets/js/products.js` (id, name, category, price, summary, file path, and checkout URL).
3. Add a preview page under `products/` based on one of the existing pages, and link it from `catalog.html`.
4. Add its canonical URL to `sitemap.xml`.

The checkout URLs in `assets/js/products.js` use conspicuous `REPLACE_WITH_YOUR_*_PAYMENT_LINK` placeholders. Create Stripe Payment Links or Gumroad product links, replace each value with the real URL, and update the placeholder notice in the product pages. The purchase buttons intentionally lead to placeholders until then.

## Publish on GitHub Pages

The included `.github/workflows/pages.yml` deploys the repository root on every push to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The first workflow run publishes the site at `https://stunner254.github.io/freelancer-template-toolkit/`.

All internal links are relative so the site works under a GitHub Pages project path as well as a custom domain. When setting a custom domain, update the canonical URLs and `sitemap.xml`.

## Before launch

- [ ] Replace the five payment-link placeholders and test each checkout.
- [ ] Replace the example contact email (`hello@example.com`) with an address you monitor.
- [ ] Review the product license, privacy notice, terms, product contents, and prices for your jurisdiction and business.
- [ ] Set Pages to use GitHub Actions and confirm the deployment URL.
- [ ] Update canonical URLs and sitemap if using a custom domain.
- [ ] Add any required tax, refund, and customer-support details to your checkout provider.

Defaults chosen: US dollars, one-time purchase pricing, Markdown/CSV starter formats, a $75/hour default in the rate calculator, and GitHub Pages project-site hosting. The static site does not collect or transmit visitor data; payment processing is handled by the checkout provider you select.
