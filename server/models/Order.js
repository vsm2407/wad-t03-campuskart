// F3 · Orders · Week 6 · the Order model
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  _id: { type: String } // "CK-1001"
  // TODO: userId (required)
  // TODO: items: [{ productId, name, price, qty }]
  // TODO: itemsTotal, deliveryFee, total (Numbers)
  // TODO: address: { name, phone, line }
  // TODO: status (enum ["PLACED", "SHIPPED", "DELIVERED"], default "PLACED")
  // TODO: createdAt (Date, default Date.now)
});

// TODO: orderSchema.index({ userId: 1 });

module.exports = mongoose.model("Order", orderSchema);
