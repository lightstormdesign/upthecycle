# Up The Cycle

Static site: plain HTML, CSS and JavaScript, with no build step. It runs on Cloudflare Workers as static files: `wrangler.jsonc` holds the settings, `.assetsignore` lists what stays off the site, and each push to `main` deploys.

- `js/products.js`: the shop list (names, prices, sizes, sold tags)
- `js/site.js`: cart and inquiry form
- `js/motion.js`, `css/journey.css`: the scroll journey on Home, and the slow drift on collage cut-outs. With reduced motion, the journey becomes plain full-height sections
- `css/rail.css`, `js/rail.js`: the clothing rack on Shop and Home (Custom uses the styles only). Open `shop.html?demo` to see sample origin, before and sold details. Every page has a `noindex` tag: remove them at launch
- `images/rail/`: cut-outs, as large, small (`-s`) and two pre-blurred shadows (`-near`, `-shade`). `hanger`, `clips`, `rod` and `bracket-end` are 3D renders standing in until the real hanger and rail are photographed
- `images/worlds/`: full-screen backgrounds made from Hailey’s own photos, painting and fabrics, plus the plaster walls in the four brand colors
- `images/collage/`: Hailey and the drifting cut-outs
- `images/`: each photo has a 700px and a 1500px version. Location data has been removed; do the same for new phone photos.

## Before launch

- Confirm which pieces are for sale, with names, prices and sizes
- Connect Square checkout, with the card form on this site rather than a link out. The cart currently sends picks as an email inquiry
- Connect the inquiry form to a form service. It currently opens the visitor's email app
- Connect the domain
