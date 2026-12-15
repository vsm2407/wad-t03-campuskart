// CampusKart seed script · supplied outline (Week 6). Run with: npm run seed
// It EMPTIES each collection and loads the sample data again.
// Use it only on your laptop and the class Atlas database. Never on real data.
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");

const products = require("../data/products.json");
const users = require("../data/users.json");
const orders = require("../data/orders.json");

async function seed() {
  await connectDB();

  // ---- GAP 1 · F1 · products ----
  // const Product = require("../models/Product");
  // await Product.deleteMany({});
  // await Product.insertMany(products);
  // console.log("Products added: " + (await Product.countDocuments()));

  // ---- GAP 2 · F2 · users ----
  // const User = require("../models/User");
  // await User.deleteMany({});
  // await User.insertMany(users);
  //   Week 11: replace the line above with
  //   const { withDemoPasswords } = require("../utils/demoPasswords");
  //   await User.insertMany(await withDemoPasswords(users));
  // console.log("Users added: " + (await User.countDocuments()));

  // ---- GAP 3 · F3 · orders ----
  // const Order = require("../models/Order");
  // await Order.deleteMany({});
  // await Order.insertMany(orders);
  // console.log("Orders added: " + (await Order.countDocuments()));

  await disconnectDB();
}

seed().catch((error) => {
  console.error("Seed failed: " + error.message);
  process.exit(1);
});
