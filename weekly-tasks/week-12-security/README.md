# Week 12 · A security check-up

**This week:** test CampusKart's defences before it goes online, fix what fails, and keep a screenshot of each proof.
**Topics:** bcrypt · CORS · validation and sanitisation · XSS · CSRF · injection · secrets
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 34–35)

> Hostel security: bag checks at the gate (validation), a guest list the warden follows (CORS, enforced by the browser), and never leaving the key under the doormat (secrets in `.env`).

---

## 1 · Together first

1. `.env` is listed in `.gitignore`. Check: `git status` never shows `.env`.
2. `.env.example` has **names only**, no real values.
3. Run `git grep JWT_SECRET`. It must find only the name, never a real value.

---

## 2 · Your part: six proofs (two each)

Save each proof as a screenshot in `docs/screenshots/`.

### F1 · Catalogue → `validateProduct.js` · `auth.js` (login)

1. Every field has the right type; trim text.
2. **Injection proof:** log in with `{ "email": { "$ne": "" }, "password": "x" }` → **400** "Email must be text".
3. **XSS proof:** add a product named `<img src=x onerror=alert(1)>` → React shows it as plain text, no alert.

```js
if (typeof req.body.email !== "string") {
  return res.status(400).json({ message: "Email must be text" });
}
const email = req.body.email.trim().toLowerCase();
```

### F2 · Cart & Checkout → `auth.js` (signup)

1. **Password proof:** signup and login replies never contain `passwordHash`; Compass shows only `$2b$10$…`.
2. **Weak-password proof:** signup refuses "12345".
3. Be ready to explain why bcrypt is slow on purpose.

### F3 · Orders → `server.js` (CORS) · `middleware/auth.js`

1. Set CORS to your React app only:

```js
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));   // http://localhost:5173
```

2. **CORS proof:** a small page opened on port 5500 (Live Server) that fetches your API gets a CORS error in the browser console. Your app on 5173 still works.
3. **Secrets and CSRF proof:** every admin route returns 403 for Priya; `git grep JWT_SECRET` finds only the name. Explain why a token in a header (not a cookie) avoids CSRF.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

Nothing new.

---

## 4 · Done when

`npm run seed`; API on 5000, React on 5173.

- [ ] All six proofs have a screenshot in `docs/screenshots/`
- [ ] No reply contains `passwordHash`
- [ ] The port-5500 page shows a CORS error; your app on 5173 works
- [ ] No secret is in the repository

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 12
```

Start from: npm run seed, then the server running. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is XSS, and why does React protect you by default?
2. CORS is enforced by the browser. What does that mean, and why doesn't it stop Postman?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md`

Finished early? Limit login attempts per minute. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
