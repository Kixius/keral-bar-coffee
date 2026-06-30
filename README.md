# KERAL — Bar & Coffee · Website

A modern, single-page website for **KERAL (КЕРАЛ) Bar & Coffee** in Ohrid, North Macedonia.
Dark + gold theme to match the venue's rustic-chic interior (stone walls, exposed beams,
tufted velvet, warm amber light). The full drinks menu — 126 items across 17 categories,
with real prices in Macedonian denar (ден) — is built in.

---

## ▶ Open the website

Just double-click **`index.html`**. It runs entirely in the browser — no installation,
no server, no internet required (except for the product thumbnail images and Google Maps,
which load from the web).

---

## 📁 Files

| File | What it is |
|------|------------|
| `index.html`      | Page structure (sections, hero, gallery, menu, visit, footer) |
| `style.css`       | All styling — theme colours live in the `:root` block at the top |
| `app.js`          | Menu rendering + interactions (nav, filters, scroll reveal) |
| `data.js`         | **The menu & venue info** — edit this to update prices/items/hours |
| `menu-source.json`| Raw menu data exported from the Keral QR system (reference only) |
| `Screenshot_*.png`| Your interior photos (used as hero, story & gallery images) |

---

## ✏ How to edit things

All day-to-day edits happen in **`data.js`** (open it in any text editor, save, refresh the page).

### Change a price
```js
{ "name": "Espresso", "price": 60, ... }   // ← change 60 to the new price
```

### Edit opening hours, phone, email, address
```js
"brand": {
  "phone": "+389 70 123 456",          // ← your real number
  "email": "hello@keral.mk",
  "address": "Dimitar Vlahov br. 35, Ohrid",
  "hours": [
    { "d": "Monday – Thursday", "h": "08:00 – 23:00" },
    ...
  ],
  ...
}
```

### Add or remove a menu item
Inside any category's `items: [ ... ]` list:
```js
{ "name": "Flat White", "price": 90, "desc": "Double ristretto with silky steamed milk.", "img": "" }
```
*Leave `"img": ""` empty to show a plain card, or paste an image URL.*

### Change the colours
In **`style.css`**, top of the file:
```css
:root {
  --gold: #b79b52;   /* accent colour */
  --bg:   #14110d;   /* background */
}
```

---

## 🎨 Design notes

- **Theme** matches your existing QR menu palette (dark `#1E1E1E` + gold `#B79B52`).
- **Hero / gallery** use your interior photos by filename — swap any `Screenshot_N.png`
  reference in `index.html` to change them.
- **Menu** has a Coffee / Bar / All toggle and category chips. Items marked `"featured": true`
  show a ★.
- Product thumbnails stream from the master-fb CDN (the same images your QR menu uses).

---

## 🔗 Your links (already wired in)

- Facebook: facebook.com/p/Keral-Bar-Coffee-61585890114032/
- Instagram: instagram.com/keralbarandcoffee/
- Google Maps: maps.app.goo.gl/EdYs4nY3TZVb7Wte9
