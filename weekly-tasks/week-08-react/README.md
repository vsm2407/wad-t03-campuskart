# Week 8 · Hello, React

**This week:** rebuild the shop screens in React as small, reusable components (still using the sample JSON).
**Topics:** components · JSX · props · useState · useEffect · forms · lists
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 26–27)

> React is LEGO. Design a ProductCard once and use it 24 times. Props are what's printed on each card; state is what a component remembers, like the search text.

---

## 1 · Together first

Open a **second** terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173. You see the Navbar and "Your college store, open 24×7".

`App.jsx` shows one page at a time using a `page` state. Clicking the navbar changes it.

---

## 2 · Your part

Every file below is already there with `TODO` steps, and `App.jsx` already shows your page. Open the app, click your page in the navbar, and fill in the `TODO`s.

### F1 · Catalogue → `ProductCard.jsx` · `ProductsPage.jsx`

1. `ProductCard` shows one product from its **props**.
2. `ProductsPage` loads `/data/products.json` in **useEffect**.
3. Keep the search text in **useState** and show only matching cards.

```jsx
export default function ProductCard(props) {
  const product = props.product;
  return (
    <div className="card p-2">
      <img src={product.image} alt={product.name} />
      <h5>{product.name}</h5>
      <p className="price">₹{product.price}</p>
      <button className="btn btn-ck">Add to cart</button>
    </div>
  );
}

// in ProductsPage
const [searchText, setSearchText] = useState("");
<input value={searchText} onChange={(event) => setSearchText(event.target.value)} />
```

### F2 · Cart & Checkout → `CartItem.jsx` · `CheckoutForm.jsx` · `CartPage.jsx`

1. `CartItem` shows one row with the quantity dropdown and Remove.
2. `CheckoutForm` uses **controlled inputs** and the Week 2 checks.
3. `CartPage` keeps the cart in state and works out the bill.

### F3 · Orders → `StatusBadge.jsx` · `OrderCard.jsx` · `OrdersPage.jsx`

1. `StatusBadge` shows a status in its colour.
2. `OrderCard` uses state to open and close the details, and **contains** a `StatusBadge`.
3. `OrdersPage` loads `/data/orders.json` in useEffect.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

The Vite app, Bootstrap, a Navbar, and the JSON files and pictures in `client/public/`.

---

## 4 · Done when

- [ ] The app runs at localhost:5173
- [ ] Search "note" shows 3 cards
- [ ] 2 Long Notebooks and 1 pack of Gel Pens in the cart total **₹220**
- [ ] `StatusBadge` is used inside `OrderCard`
- [ ] No "unique key" warning in the browser console (every list item has `key={…}`)

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 8
```

Start from: npm install in client/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between props and state? Point to one of each.
2. What happens, step by step, when you type one letter in the search box?

## 6 · Before you leave

- [ ] Commit and push, **including `client/package-lock.json`** · [ ] one line in `docs/milestones.md` · [ ] screenshot `w08-f1-search.png`

Finished early? Show "No products match" for an empty search. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
