const Review = require("../models/Review");
const MenuItem = require("../models/MenuItem");

const createReview = async (req, res) => {
  try {
    const { menuItem, rating, comment } = req.body;

    if (!menuItem || !rating || !comment) {
      return res.status(400).json({ success: false, message: "menuItem, rating, and comment are required." });
    }

    const menuRecord = await MenuItem.findById(menuItem);

    if (!menuRecord) {
      return res.status(404).json({ success: false, message: "Menu item not found." });
    }

    const review = await Review.create({
      user: req.user._id,
      menuItem: menuRecord._id,
      menuItemName: menuRecord.name,
      rating: Number(rating),
      comment: String(comment).trim(),
    });

    res.status(201).json({ success: true, message: "Review submitted.", review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createReview,
  getMyReviews,
};