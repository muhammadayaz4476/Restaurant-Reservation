const express = require("express");
const { getAnalytics } = require("../../controllers/admin/analyticsController");
const protect = require("../../middleware/auth");
const { requireRole } = require("../../middleware/auth");

const router = express.Router();

router.use(protect, requireRole("admin"));

router.get("/analytics", getAnalytics);

module.exports = router;
