// CampusKart · supplied helper (Week 7). You don't need to change this file.
// Product ids are text like "p24". The next id is one above the highest id that exists now.

// Weeks 4–5 (arrays): nextProductIdFromArray(products) -> "p25"
function nextProductIdFromArray(products) {
  let max = 0;
  for (const product of products) {
    max = Math.max(max, Number(product._id.slice(1)));
  }
  return "p" + String(max + 1).padStart(2, "0");
}

// Week 7 (MongoDB): await nextProductId(Product) -> "p25"
async function nextProductId(Product) {
  const products = await Product.find({}, { _id: 1 });
  return nextProductIdFromArray(products);
}

module.exports = { nextProductIdFromArray, nextProductId };
