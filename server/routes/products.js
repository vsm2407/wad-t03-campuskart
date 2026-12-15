// F1 · Catalogue · /api/products
// Week 4: arrays in memory. Week 7: switch every route to MongoDB (Product model).
const express = require("express");
const products = require("../data/products");
const { nextProductIdFromArray } = require("../utils/ids");

const router = express.Router();

// ---- Worked example (supplied) ----
// GET /api/products  ->  all 24 products
router.get("/", (req, res) => {
  let result = products;

  // F1, Week 4 · step 1: support ?category=BOOKS
  // const category = req.query.category;
  // if (category) {
  //   result = result.filter((p) => p.category === category);
  // }

  res.json(result);
});

// F1, Week 4 · step 2: write these four routes yourself.
// GET    /api/products/:id   -> one product, or 404 { message: "Product not found" }
// POST   /api/products       -> add a product (new id from nextProductIdFromArray(products)), reply 201
// PUT    /api/products/:id   -> change a product, or 404
// DELETE /api/products/:id   -> delete a product, or 404

module.exports = router;
