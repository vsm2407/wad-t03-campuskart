// CampusKart · supplied try-template (Week 6). Copy it to try-products.js, try-users.js or try-orders.js.
// It shows the four basic database steps: create, find, update, delete.
// Run your copy with: node scripts/try-products.js
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");
const Product = require("../models/Product"); // change to your model

async function main() {
  await connectDB();

  // 1. Create
  const created = await Product.create({
    _id: "p99",
    name: "Test Pencil",
    category: "STATIONERY",
    price: 10,
    stock: 5
  });
  console.log("1. Created:", created.name);

  // 2. Find
  const found = await Product.findById("p99");
  console.log("2. Found:", found.name, "₹" + found.price);

  // 3. Update (runValidators makes Mongoose check your schema rules on updates too)
  const updated = await Product.findByIdAndUpdate(
    "p99",
    { price: 12 },
    { new: true, runValidators: true }
  );
  console.log("3. Updated price:", "₹" + updated.price);

  // 4. Delete
  await Product.findByIdAndDelete("p99");
  console.log("4. Deleted. Still there?", (await Product.findById("p99")) !== null);

  await disconnectDB();
}

main().catch(async (error) => {
  console.error("Failed:", error.message);
  await disconnectDB();
});
