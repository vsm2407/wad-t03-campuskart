# Week 14 · Demo day

**This week:** show the complete app live in 7 minutes, then explain your own feature in the viva.
**Pictures:** [demo day](screens/demo-day.png) (handbook page 38)

---

## The 7-minute demo: everyone speaks

| Time | Who | What to show |
| --- | --- | --- |
| 0:00 | Whole team | The story: Priya at 11 pm, the store is closed. Open the live CampusKart on a phone. |
| 1:00 | F1 · Catalogue | Search "note", filter Gadgets, open a product page. Clear both filters, show page 2. As admin, add a product. |
| 2:30 | F2 · Cart & Checkout | Sign up a new shopper. Fill the cart: delivery turns free at ₹500. Try 3 calculators. Place the order. |
| 4:00 | F3 · Orders | The order shows Placed. As admin: Shipped, then Delivered. Show a shopper being refused an admin page. |
| 5:30 | Whole team | Vercel → Render → Atlas; the Swagger page; the green CI tick; the logs. |
| 6:30 | Whole team | One limitation and how you'd fix it. What each of you learnt. |

Squad of 2: the lead presents F1 and F3, member 2 presents F2.

---

## Submit

- [ ] Repo tagged **v1.0** (`git tag v1.0` then `git push --tags`)
- [ ] README updated: what it does, live links, screenshots, how to run, demo **shopper** emails (e.g. `priya@campuskart.test`; the passwords go to your faculty privately, never in the README; never admin details), who built what, known limits
- [ ] `docs/milestones.md` complete for 14 weeks
- [ ] Postman collections in `postman/`; Swagger live; CI green
- [ ] Your `wad-labs` repo up to date

## Your feature in four sentences

> My feature is ______. A user can ______. The server checks that ______. The data lives in ______.

Good answers sound like: "Let me show you in the code." and "One weakness is …, and I'd fix it by …"

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 14
```

Start from: your finished repo. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## On the day

Open the live site 15 minutes early, log in once in each window, and keep a backup screen recording. If something breaks, stay calm and switch to it.

---

## The handbook pages for this week

![demo-day](screens/demo-day.png)
