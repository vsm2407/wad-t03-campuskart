// F3 · Orders · Week 5 · logger
// Prints one line for every request:   10:15:09  POST /api/orders  user=u1
// Switch it on near the top of server.js.
// Tip: req.user is set later (by demoAuth), so print the line when the reply finishes:
//      res.on("finish", () => { ... });

function logger(req, res, next) {
  // TODO: time  -> new Date().toLocaleTimeString("en-GB")
  // TODO: user  -> req.user ? req.user._id : "-"
  // TODO: console.log(time + "  " + req.method + " " + req.originalUrl + "  user=" + user);
  next();
}

module.exports = logger;
