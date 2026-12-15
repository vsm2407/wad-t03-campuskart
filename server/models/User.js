// F2 · Cart & Checkout · Week 6 · the User model
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  _id: { type: String } // "u1"
  // TODO: name (required)
  // TODO: email (required, unique: true, lowercase: true)
  // TODO: role (enum ["SHOPPER", "ADMIN"], default "SHOPPER")
  // Week 11: passwordHash (String)
});

module.exports = mongoose.model("User", userSchema);
