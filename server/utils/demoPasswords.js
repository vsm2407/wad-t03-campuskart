// CampusKart · supplied helper for the Week 11 seed. You don't need to change this file.
// The sample users have no passwords. This adds a bcrypt hash to each one before seeding:
//
//   laptop (NODE_ENV is not "production"):
//     everyone gets Campus@123, so the class can test quickly.
//
//   online (NODE_ENV=production, set on Render or for the one-time Atlas seed):
//     the admin gets ADMIN_PASSWORD, the demo shoppers get DEMO_SHOPPER_PASSWORD.
//     Both are required, must be 10+ characters and must NOT be Campus@123.
//     Share them only with your faculty. Never put them in the README or the repo.
const bcrypt = require("bcrypt");

const LAPTOP_PASSWORD = "Campus@123";

function onlinePassword(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error("Set " + name + " before seeding an online database");
  }
  if (value === LAPTOP_PASSWORD || value.length < 10) {
    throw new Error(name + " must be 10+ characters and not the laptop password");
  }
  return value;
}

async function withDemoPasswords(users) {
  const online = process.env.NODE_ENV === "production";
  const result = [];
  for (const user of users) {
    let password = LAPTOP_PASSWORD;
    if (online) {
      password = onlinePassword(user.role === "ADMIN" ? "ADMIN_PASSWORD" : "DEMO_SHOPPER_PASSWORD");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    result.push({ ...user, passwordHash: passwordHash });
  }
  return result;
}

module.exports = { withDemoPasswords };
// In seed.js (Week 11):  await User.insertMany(await withDemoPasswords(users));
