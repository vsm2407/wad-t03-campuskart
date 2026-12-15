// F3 · Orders · GET /api/orders and PUT /api/orders/:id/status
// Week 4: arrays in memory. Week 7: MongoDB (Order model).
const express = require("express");
const orders = require("../data/orders");

const router = express.Router();

// The only allowed order of statuses.
const NEXT_STATUS = { PLACED: "SHIPPED", SHIPPED: "DELIVERED" };

// F3, Week 4 · step 1: GET "/"
//   ?userId=u1 -> only that user's orders, newest first (sort by createdAt).

// F3, Week 4 · step 2: PUT "/:id/status"
//   Find the order (404 if missing).
//   next = NEXT_STATUS[order.status]
//   No next (already DELIVERED)? -> 409 { message: "This order is already delivered" }
//   Otherwise set order.status = next and reply with the order.

module.exports = router;
