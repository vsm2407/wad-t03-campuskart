// F1 · Catalogue · Week 6 · the Product model
// The full schema is in weekly-tasks/week-06-mongodb/README.md
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  _id: { type: String } // our ids are text: "p04"
  // TODO: name, category (enum of four), price (min 1), stock (min 0), description, image
});

// TODO: productSchema.index({ category: 1 });

module.exports = mongoose.model("Product", productSchema);
