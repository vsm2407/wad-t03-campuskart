# Week 13 · Going live

**This week:** put CampusKart online so anyone can use it on a phone, with a container, a CI pipeline and logs.
**Topics:** cloud hosting · Docker · GitHub Actions · environments · monitoring
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 36–37)
**Checkpoint 4 is at the end of this week.**

> Docker is a lunchbox: your API packed with Node and everything it needs, so it runs the same on any machine.

```
Phone → Vercel (React) → Render (Express) → MongoDB Atlas
```

---

## 1 · Together first

1. Create the **MongoDB Atlas** database your faculty names. Seed it once from your laptop, with these set just for that run: `MONGODB_URI` = the Atlas address, `NODE_ENV=production`, `ADMIN_PASSWORD` and `DEMO_SHOPPER_PASSWORD` (two different strong passwords, 10+ characters).
2. Online, **nobody** uses `Campus@123`: it is public, so it is for your laptop only. The seed refuses to run online without the two passwords. Share them only with your faculty, never in the README or the repo.
3. The data online is the same made-up sample data (`.test` emails, fake addresses). Never seed real student details.
4. The seed **wipes** the database. Run it only on your laptop and this class Atlas database.
5. Check the **Actions** tab on GitHub: `ci.yml` already tests every push.
6. Check that `server/package-lock.json` and `client/package-lock.json` are committed (`git ls-files | grep package-lock`). The Dockerfile's `npm ci` and Render need them.
7. Order: deploy the server → then the client → then put the client's address in `CLIENT_ORIGIN`.

---

## 2 · Your part

### F1 · Catalogue → `server/Dockerfile` · `server/.dockerignore`

1. Write the Dockerfile, and a `.dockerignore` with `node_modules` and `.env`.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

2. `docker build -t campuskart-api .` then `docker run -p 5000:5000 --env-file .env campuskart-api`
3. Check `/api/health` answers from the container.

### F2 · Cart & Checkout → `client/` on Vercel

1. Vercel → New project → your repo → Root directory `client`.
2. Environment variable `VITE_API_URL` = your Render address.
3. Test the whole journey on your phone with a **new** shopper account.

### F3 · Orders → `server/` on Render

1. Render → New Web Service → your repo → Root directory `server`, start command `npm start`.
2. Environment: `MONGODB_URI`, a **new** `JWT_SECRET`, `ADMIN_PASSWORD`, `DEMO_SHOPPER_PASSWORD`, `CLIENT_ORIGIN` (your Vercel address), `NODE_ENV=production`.
3. Health check path `/api/health`. Watch your log lines in the **Logs** tab.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Same code, different settings

| Variable | Laptop (`.env`) | Online | Set in |
| --- | --- | --- | --- |
| MONGODB_URI | local MongoDB | Atlas address (secret) | Render |
| JWT_SECRET | your own random text | a new one (secret) | Render |
| CLIENT_ORIGIN | http://localhost:5173 | your Vercel address | Render |
| ADMIN_PASSWORD | not needed (Campus@123) | a strong secret | Render, and the one-time seed |
| DEMO_SHOPPER_PASSWORD | not needed (Campus@123) | another strong secret | Render, and the one-time seed |
| VITE_API_URL | http://localhost:5000 | your Render address | Vercel |

## 4 · Supplied for you

`.github/workflows/ci.yml`, `server/test/health.test.js`, `client/vercel.json`. `withDemoPasswords()` already reads `ADMIN_PASSWORD` and `DEMO_SHOPPER_PASSWORD` online.

---

## 5 · Done when

Freshly seeded Atlas database.

- [ ] The live address works on a phone
- [ ] A new shopper signs up and places an order online; the admin marks it Delivered
- [ ] Online, neither the admin nor Priya can log in with Campus@123
- [ ] No password is in the README or the repo
- [ ] Render shows `/api/health` healthy with your log lines
- [ ] GitHub Actions is green; your container answers locally

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app
```

Start from: your live addresses. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 6 · Viva

1. What is the difference between your `.env` and the settings on Render?
2. What does your CI check on every push?

## 7 · Before you leave

- [ ] Commit and push · [ ] live links in the README · [ ] one line in `docs/milestones.md`

Finished early? Add a CI badge to the README. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
