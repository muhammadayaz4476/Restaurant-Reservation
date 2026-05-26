const jwt = require("jsonwebtoken");

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: String(process.env.NODE_ENV || "development") === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const setAuthCookie = (res, token) => {
  res.cookie("authToken", token, cookieOptions);
};

const clearAuthCookie = (res) => {
  res.clearCookie("authToken", {
    ...cookieOptions,
    maxAge: undefined,
  });
};

module.exports = {
  signToken,
  verifyToken,
  cookieOptions,
  setAuthCookie,
  clearAuthCookie,
};
