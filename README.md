# Up The Cycle

Static site: plain HTML, CSS and JavaScript, with no build step. On Cloudflare Pages, leave the build command empty and serve the repository root.

- `js/products.js`: the shop list (names, prices, sizes, sold tags)
- `js/site.js`: cart, shop filters, product page, inquiry form
- `images/`: each photo has a 700px and a 1500px version. Location data has been removed; do the same for new phone photos.

## Before launch

- Confirm which pieces are for sale, with names, prices and sizes
- Connect checkout (Stripe or Square). The cart currently sends picks as an email inquiry
- Connect the inquiry form to a form service. It currently opens the visitor's email app
- Connect the domain
