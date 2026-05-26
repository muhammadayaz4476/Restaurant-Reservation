const express = require("express");
const {
  signup,
  login,
  me,
  updateMe,
  changePassword,
  forgotPassword,
  resetPassword,
  logout,
} = require("../controllers/authController");
const protect = require("../middleware/auth");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", protect, me);
router.patch("/me", protect, updateMe);
router.post("/change-password", protect, changePassword);

module.exports = router;