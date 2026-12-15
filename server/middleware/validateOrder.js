// F2 · Cart & Checkout · Week 5 · validateOrder
// Refuses a bad order with 400.
// Rules: at least one item · each product only once · each qty 1 to 5 ·
//        address.name, a 10-digit address.phone and address.line present.

function validateOrder(req, res, next) {
  const { items, address } = req.body;

  // TODO: !Array.isArray(items) || items.length === 0 -> "Your cart is empty"
  // TODO: the same productId twice                      -> "Each product only once"
  // TODO: qty not a whole number from 1 to 5            -> "You can buy 1 to 5 of one product"
  // TODO: address missing parts / phone not 10 digits    -> "Enter name, a 10-digit mobile and address"

  next();
}

module.exports = validateOrder;
