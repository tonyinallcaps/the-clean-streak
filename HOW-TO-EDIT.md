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

## Before launch: fill in the placeholders

Anything in **[square brackets]** is a placeholder. Search each page for `[` to find them.

### 1. Phone number and email (one file)
Open `js/site.js` and fill in the top three lines:
- `BUSINESS_TEXT_NUMBER` → like `'+17195550123'`
- `BUSINESS_PHONE_SHOWN` → like `'(719) 555-0123'`. This replaces every `[PHONE]` on the site.
- `BUSINESS_EMAIL` → where price requests go from computers that can't text.

### 2. Owner name, hours and reply time
Search for `[Owner's first name]`, `[the hour`, `[8am–6pm`.

### 3. Prices (estimates for now)
The prices are estimates. To change them, search for the dollar amount, like `$135–$165`. It appears on `pricing.html`, `index.html` (FAQ and add-ons), the three town pages, `deep-cleaning.html` (`$50 off`), `short-term-rentals.html` (`$95–$165`) and `careers.html` (`$18–$22`).

### 4. Reviews and rating (hidden until you have real ones)
The review boxes and the Google star line are hidden for now. When you have real reviews (with the client's OK), search for `data-review hidden`, paste the review text and name over the bracket text, and delete `data-review hidden` from that box and its heading. Pages: `index.html`, the three town pages, `get-started.html`. Or ask Claude to do it.

### 5. Openings and promises
`[3] openings left for January` (top banner on the home page), `[confirm]` next to Insured, and `[Confirm terms before launch.]` in the 24-hour promise.

### 6. Domain
The site uses thecleanstreakco.com in every page, `robots.txt` and `sitemap.xml`. If the domain changes, search for `thecleanstreakco.com` and replace it.
