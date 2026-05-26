const jwt = require("jsonwebtoken");
const User = require("../models/User");

const parseCookies = (cookieHeader = "") =>
  cookieHeader.split(";").reduce((accumulator, part) => {
    const [rawKey, ...rawValue] = part.trim().split("=");

    if (!rawKey) {
      return accumulator;
    }

    accumulator[rawKey] = decodeURIComponent(rawValue.join("="));
    return accumulator;
  }, {});

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token && req.headers.cookie) {
    const cookies = parseCookies(req.headers.cookie);
    token = cookies.authToken;
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, token missing.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, user not found.",
      });
    }

    if (user.isBanned) {
      return res.status(403).json({
        success: false,
        message: "This account is banned.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, token invalid.",
    });
  }
};

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "Not authorized." });
  }

  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Admin access required." });
  }

  return next();
};

module.exports = protect;
module.exports.requireRole = requireRole;