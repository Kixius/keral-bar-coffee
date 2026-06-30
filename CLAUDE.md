# CLAUDE.md — KERAL Bar & Coffee website

Project memory for any future Claude (or human) working on this site.
Read this first.

---

## 1. What this is

A static, dependency-free marketing website for **KERAL (КЕРАЛ) Bar & Coffee**,
a rustic-chic coffee house & bar in Ohrid, North Macedonia
(`Dimitar Vlahov br. 35`). Built from the owner's interior photos and their
**live menu data** (126 drinks across 17 categories, real prices in Macedonian
denar / ден / MKD).

- **Stack:** plain HTML + CSS + vanilla JS. No framework, no build step, no npm.
- **Theme:** dark charcoal + gold (`--bg`, `--gold` in `style.css`), taken from
  the venue's own QR-menu palette. Cormorant Garamond (display) + Inter (text).
- **Languages:** **Macedonian (`mk`) is the default** on first load, with an
  English (`en`) toggle in the nav. Choice is saved to `localStorage`.
- **Deployed on GitHub Pages.**

## 2. File map

| File | Role |
|------|------|
| `index.html` | Page structure. All translatable strings carry `data-i18n="key"` (text) or `data-i18n-html="key"` (allows `<br/>`). |
| `style.css` | All styling. Theme colours live in `:root` at the top. Responsive + scroll-reveal. |
| `app.js` | i18n dictionary (`I18N.mk` / `I18N.en`), language switching, menu rendering, nav, scroll. |
| `data.js` | **The menu + venue info.** `window.KERAL_MENU = { brand, currency, sections[] }`. This is the file owners edit. |
| `menu-source.json` | Raw dump of the full menu from the source API (reference / backup). |
| `README.md` | Non-technical owner's edit guide. |
| `Screenshot_*.png` | Interior photos used as hero / story / gallery backgrounds. |
| `.gitignore` | OS/editor noise only. |

## 3. Running locally

Just open `index.html` in a browser. (Or `python -m http.server` / any static
server.) Product thumbnails and the map load from the web; everything else is local.

## 4. The menu data — where it came from & how to refresh

The owner's QR menu (`https://qr.master-fb.com/N09MYFGX`) is a Nuxt SPA that
loads data from a hidden REST API at **`https://api.master-fb.com`**. To refresh
the menu back into `data.js`:

1. **Resolve the QR code → client id**
   `GET https://api.master-fb.com/qr/clients/code_qr/N09MYFGX`
   → JSON, currently `"id": 6642`. Also gives brand/social/address/hours.
2. **Get categories**
   `GET https://api.master-fb.com/qr/clients/6642/client_product_types`
   → array of product types, each with `client_product_categories[]` (id + title).
3. **Get products per category**
   `GET https://api.master-fb.com/qr/client-product-categories/{categoryId}/client-products`
   → array of items: `title`, `price_bottle` (the price, despite the name),
   `description`, `image_url`, `amount`, `alcohol_percent`.

All three endpoints are public (no auth). A generator was used to turn these
into `data.js` with this shape:
```js
{ id, title, titleEn, group: "coffee"|"bar", emoji, blurb, items: [{ name, price, desc, img, amount?, featured? }] }
```
`group` decides Coffee/Bar tabs; `featured:true` shows a ★. Re-run the same
fetch+map whenever the owner changes prices.

> Source language note: the API returns item names & descriptions in Croatian/Serbian
> (e.g. "Topli napitci", "Talijanska espresso kava…") even though the venue is in
> Macedonia. We surface them as-is. See TODO #3.

## 5. Editing (owner-facing — also in README.md)

- **Prices / items:** edit `data.js` → save → refresh.
- **Hours, phone, email, address:** `data.js` → `brand`.
- **UI text (both languages):** `app.js` → `I18N.mk` / `I18N.en`.
- **Colours:** `style.css` → `:root`.
- **Hero/gallery photos:** swap `Screenshot_N.png` references in `index.html`.

## 6. Deployment — GitHub Pages

Repo lives at `github.com/Kixius/<repo>` (created with `gh`). Pages is served from
the **`main` branch root**. Every push to `main` auto-deploys (Actions build ~1 min).
Live URL pattern: `https://kixius.github.io/<repo>/`.

To change Pages settings:
`gh api -X POST repos/Kixius/<repo>/pages -f source[branch]=main -f source[path]=/`
(check: `gh api repos/Kixius/<repo>/pages`).

## 7. ⚠ Known limitations / gotchas

- **Product images are hotlinked** from `cdn.master-fb.com`. If that CDN ever
  changes, thumbnails break (cards still show name+price). See TODO #8.
- **`phone` is a placeholder** (`+389 __ ___ ___`) and **`hours` are guessed**.
- Item descriptions are in Croatian/Serbian in **both** languages (not translated).
- Category "original" titles (`sec.title`) are the venue's authored strings
  (Croatian-ish Latin), shown in MK mode; `titleEn` shown in EN mode.
- No `package.json` / build — keep it that way unless adding a real framework.

---

## 8. ✅ TODO — what still needs doing

### Content (owner must supply)
1. **Real phone number** — replace `+389 __ ___ ___` in `data.js`.
2. **Confirm opening hours** — current values in `data.js → brand.hours` are guesses.
3. **Translate menu descriptions** to English (and ideally real Macedonian) —
   currently Croatian/Serbian from the source API across both languages.
4. **Add a food / kitchen menu** — current menu is drinks only (the source had none).
5. **Add a real logo + favicon** — currently favicon reuses `Screenshot_4.png`.

### Code / UX
6. **Localize item *names* too** (e.g. "Filter kava" → "Filter coffee" / "Филтер кафе")
   — add `nameMk`/`nameEn` fields in `data.js` and pick by language in `itemCard()`.
7. **Cocktails section** — source has bottled spirits but no mixed cocktails; add if served.
8. **Self-host product images** — download the CDN images into `/img/menu/` and
   rewrite `img` URLs so the menu never depends on a third party.
9. **Image optimisation** — hero `Screenshot_1.png` is ~1.3 MB; compress/resize,
   lazy-load gallery, add `width`/`height` to stop layout shift.
10. **Prevent language flash** — page paints English for a frame before JS applies
    MK. Fix by either inlining MK strings in the HTML or applying i18n synchronously
    in `<head>`.
11. **QR-order / reservation CTAs** — the venue has `qr_orders_active`; add
    "Order" / "Reserve" buttons linking to the QR system or phone.
12. **Language in mobile menu** — the MK/EN toggle currently stays in the top bar
    on mobile; consider also exposing it inside the slide-out nav.

### SEO / production
13. **LocalBusiness JSON-LD** structured data (name, address, hours, geo, priceRange).
14. **Custom domain** + update `og:url`, canonical link, sitemap.xml.
15. **Open Graph image** — make a proper 1200×630 share image (currently a photo).
16. **Analytics** (Plausible/GA) + a `robots.txt`.
17. **Accessibility pass** — colour-contrast audit, focus states, alt text on photos.
