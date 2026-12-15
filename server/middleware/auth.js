// F3 · Orders · Week 11 · requireAuth and requireRole
// Real login checks. Replaces demoAuth on every route.
const jwt = require("jsonwebtoken"); // Week 11: npm install jsonwebtoken

// Reads "Authorization: Bearer <token>", checks it, sets req.user = { _id, role, name }, else 401.
function requireAuth(req, res, next) {
  // TODO (code shape in weekly-tasks/week-11-authentication/README.md)
  next();
}

// requireRole("ADMIN") -> 403 for anyone else.
function requireRole(role) {
  return function (req, res, next) {
    // TODO: req.user.role !== role -> res.status(403).json({ message: "Only the store admin can do this" })
    next();
  };
}

module.exports = { requireAuth, requireRole };
