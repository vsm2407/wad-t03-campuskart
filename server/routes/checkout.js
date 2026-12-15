// F2 · Cart & Checkout · POST /api/orders
// Week 4: arrays in memory. Week 7: MongoDB (check stock first, then reduce it).
const express = require("express");
const products = require("../data/products");
const orders = require("../data/orders");

const router = express.Router();

const DELIVERY_FEE = 40;       // under ₹500
const FREE_DELIVERY_FROM = 500;

// F2, Week 4: write POST "/" here.
//  1. Read userId, items and address from req.body (sample body in weekly-tasks/week-04-rest-api).
//  2. For each item, find the product's price. Never trust a price sent by the browser.
//  3. itemsTotal = sum of price × qty
//     deliveryFee = itemsTotal < FREE_DELIVERY_FROM ? DELIVERY_FEE : 0
//     total = itemsTotal + deliveryFee
//  4. New id: "CK-" + (highest number + 1), e.g. CK-1011. status "PLACED", createdAt now.
//  5. orders.push(newOrder) and reply res.status(201).json(newOrder)

module.exports = router;
