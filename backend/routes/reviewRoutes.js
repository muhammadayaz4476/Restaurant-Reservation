const express = require("express");
const { createReview, getMyReviews } = require("../controllers/reviewController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createReview);
router.get("/me", getMyReviews);

module.exports = router;