const protect = require("./auth");

const adminOnly = require("./auth").requireRole("admin");

module.exports = adminOnly;
module.exports.protect = protect;
module.exports.requireRole = require("./auth").requireRole;
