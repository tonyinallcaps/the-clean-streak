# The Clean Streak website

House cleaning in Colorado Springs, Monument and Pueblo.

Built by Common Ground from the design in Claude. Hosted on Cloudflare. Every change saved to the `main` branch goes live automatically in about a minute.

## Pages

| File | Web address | What it is |
|---|---|---|
| `index.html` | `/` | Home page with the price form |
| `deep-cleaning.html` | `/deep-cleaning` | Deep cleaning |
| `move-out-cleaning.html` | `/move-out-cleaning` | Move-in and move-out cleaning |
| `short-term-rentals.html` | `/short-term-rentals` | Airbnb and VRBO turnovers |
| `pricing.html` | `/pricing` | Pricing guide |
| `colorado-springs.html`, `monument.html`, `pueblo.html` | `/colorado-springs` etc. | Town pages |
| `careers.html` | `/careers` | Hiring page |
| `get-started.html` | `/get-started` | Ad landing page (no menu, hidden from Google) |
| `refer.html` | `/refer?from=jess-mar` or `/r/jess-mar` | Referral page. Fills in the friend's first name |
| `thanks.html` | `/thanks?name=dana` | Thank-you page |
| `404.html` | (any wrong address) | "Page not found", and sends `/r/...` links to the referral page |

## Other files

- `js/site.js`: the price form, the pop-up, and phone links. **The business text number and email are set at the top of this file.**
- `images/`: the photos and the favicon
- `robots.txt`, `sitemap.xml`: help Google find the pages

To make changes, read **HOW-TO-EDIT.md**.

## Cloudflare settings

Deployed as a Cloudflare Worker serving static files (settings in `wrangler.jsonc`).

- Build command: *(leave empty)*
- Deploy command: `npx wrangler deploy`

`.assetsignore` keeps the guides and settings files off the public site.
