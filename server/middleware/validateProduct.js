// F1 · Catalogue · Week 5 · validateProduct
// Refuses bad product data with 400 before it reaches the route.
// Rules: name 3+ characters · category one of the four · price a whole number, 1 or more · stock 0 or more.
// The full shape is on handbook page 21.

const CATEGORIES = ["STATIONERY", "BOOKS", "GADGETS", "MERCH"];

function validateProduct(req, res, next) {
  const { name, category, price, stock } = req.body;

  // TODO: name     -> "Name needs at least 3 characters"
  // TODO: category -> "Category must be one of " + CATEGORIES.join(", ")
  // TODO: price    -> "Price must be a whole number of rupees"
  // TODO: stock    -> "Stock must be 0 or more"
  // Each one: return res.status(400).json({ message: ... });

  next();
}

module.exports = validateProduct;
