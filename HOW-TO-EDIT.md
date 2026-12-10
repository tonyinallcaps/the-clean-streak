# How to edit the website

You can make small changes right on GitHub. No software needed.

1. Open the file you want to change (see README.md for the list).
2. Click the **pencil icon** (top right of the file).
3. Press **Ctrl+F** to find the text you want to change.
4. Change **only the words between the tags**.
5. Click **Commit changes** → **Commit changes**. The live site updates in about a minute.

Made a mistake? Open the file, click **History**, and you can see or restore any earlier version.

For bigger changes (new sections, new pages, design changes), ask Claude in a chat that has this repository connected.

---

## Right now: sample site

This site is a finished sample for the Common Ground portfolio. The reviews, prices, phone number (719) 555-0148 and email are made up for the demo. A line at the bottom of every page says so, and search engines are told to skip the site (`noindex` on every page and `robots.txt`).

## Before using it for the real business

1. Contact info: change the top three lines of `js/site.js`, and search every page for `555-0148` and `hello@thecleanstreakco.com`.
2. Prices: search for the dollar amounts (like `$135–$165`) on `pricing.html`, `index.html`, the town pages, `deep-cleaning.html`, `short-term-rentals.html` and `careers.html`.
3. Reviews and the 4.9-star line: replace them with real reviews (with the client's OK) on `index.html`, the town pages and `get-started.html`.
4. Openings ("3 spots open for January"), service days on the town pages, and hours.
5. Delete the `data-demo-note` line at the bottom of every page, delete `<meta name="robots" content="noindex">` from every page, and change `robots.txt` back to `Allow: /`.

Or ask Claude to do all of this in one go.
