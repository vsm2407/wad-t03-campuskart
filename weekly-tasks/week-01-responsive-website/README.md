# Week 1 · Four responsive pages

**This week:** CampusKart's first four pages, looking right on a phone and on a laptop.
**Topics:** HTML5 · CSS3 · Bootstrap · Flexbox · Grid · media queries
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) · [cart and orders](screens/see-it-2.png) · [the sketches](wireframes/) (handbook pages 11–13)

> **This week you only need `web/` and this folder.** Ignore `server/`, `client/`, `.github/` and `tools/` for now: they come later.

> HTML is the building. CSS and Bootstrap are the paint and furniture. Responsive design is furniture that rearranges itself when the room is small.

---

## 1 · Together first (whole squad, about 30 min)

1. Lead: create the repo from the template (see the main README). Everyone clones it.
2. In VS Code, right-click `web/index.html` → **Open with Live Server**.
3. Together, finish `web/index.html` (look for the `TODO` comments):
   - the welcome banner: add the **Shop now** button
   - four category tiles: Stationery, Books, Gadgets, Merchandise
4. Commit and push: `W1 together: home page`.

Your own page is already there with the navbar, a heading and `TODO` comments: `products.html`, `cart.html` or `orders.html`. Replace each `TODO` with your HTML. Keep the `id="..."` names: Week 2 uses them.

![Home](wireframes/home.png)

---

## 2 · Your part

### F1 · Catalogue → `web/products.html`

1. Navbar, then a row with a **search box** and a **category dropdown** side by side. Use Flexbox.
   Dropdown options: All categories, Stationery, Books, Gadgets, Merchandise.
2. **8 product cards** in a CSS Grid: 1 per row on a phone, 4 per row on a laptop.
3. Each card: picture (`images/p01.svg` …), name, price, stock note ("In stock" or "Only 2 left"), and an **Add to cart** button. Type the 8 products by hand this week.

```css
/* in css/style.css */
.product-grid {
  display: grid;
  grid-template-columns: 1fr;          /* phone: 1 per row */
  gap: 16px;
}
@media (min-width: 992px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);   /* laptop: 4 per row */
  }
}
```

![Products](wireframes/products.png)

### F2 · Cart & Checkout → `web/cart.html`

1. A cart **table** with 2 typed-in rows: Long Notebook (200 pages) ₹65 × 2 = ₹130, Blue Gel Pens (pack of 5) ₹50 × 1 = ₹50. Each row has a **Remove** button.
2. A **bill box**: Items ₹180 · Delivery ₹40 · Total ₹220, and the line "Free delivery from ₹500".
3. A **checkout form**: Full name, Mobile number, Delivery address (all with `*`), the line "Payment: Cash on delivery", and a **Place order** button.

Tip: use Bootstrap's grid, e.g. table in `col-lg-8`, bill box in `col-lg-4`.

![Cart](wireframes/cart.png)

### F3 · Orders → `web/orders.html`

1. Four **filter buttons**: All, Placed, Shipped, Delivered.
2. Priya's **3 orders** as cards (use Flexbox: details on the left, total and badge on the right):
   - CK-1007 · 5 Dec 2026 · ₹220 · Placed
   - CK-1004 · 28 Nov 2026 · ₹648 · Shipped
   - CK-1001 · 18 Nov 2026 · ₹550 · Delivered
3. A coloured **badge** for each status: Placed blue, Shipped orange, Delivered green.

![Orders](wireframes/orders.png)

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

- `web/index.html`, `products.html`, `cart.html`, `orders.html`: the navbar, headings and `TODO` comments. The navbar's ☰ button works through `vendor/bootstrap.bundle.min.js`, so you write **no JavaScript** this week.
- `web/css/style.css` with CampusKart colours. Add your own styles below them.
- 24 product pictures in `web/images/`.

---

## 4 · Done when

Open each page with Live Server. Press F12 → phone icon → set width to 360.

- [ ] All four pages open from the navbar
- [ ] At 360 px nothing scrolls sideways, and the navbar folds into ☰
- [ ] Products: 1 card per row on a phone, 4 on a laptop
- [ ] Cart total shows ₹220
- [ ] Order badges are blue, orange and green
- [ ] Colours and styling are your choice; the content matches the sketches

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 1` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. Where did you use Flexbox, and where Grid? Why each?
2. Which lines of CSS change your page between a phone and a laptop?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W1 F1: products page with 4-column grid`
- [ ] One line in `docs/milestones.md`
- [ ] One screenshot in `docs/screenshots/`, e.g. `w01-f1-phone.png`

Finished early? Make an "About CampusKart" page. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)

![see-it-2](screens/see-it-2.png)
