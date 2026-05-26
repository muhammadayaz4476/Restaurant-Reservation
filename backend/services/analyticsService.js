const Reservation = require("../models/Reservation");
const User = require("../models/User");
const MenuItem = require("../models/MenuItem");
const Review = require("../models/Review");
const GalleryItem = require("../models/GalleryItem");

const buildAnalyticsSnapshot = async () => {
  const [reservationCount, userCount, menuCount, reviewCount, galleryCount, revenueAgg, reservationBreakdown, reviewBreakdown] = await Promise.all([
    Reservation.countDocuments(),
    User.countDocuments(),
    MenuItem.countDocuments(),
    Review.countDocuments(),
    GalleryItem.countDocuments(),
    Reservation.aggregate([
      { $match: { status: { $in: ["confirmed", "completed"] } } },
      { $group: { _id: null, revenue: { $sum: "$estimatedRevenue" } } },
    ]),
    Reservation.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Review.aggregate([{ $group: { _id: "$published", count: { $sum: 1 } } }]),
  ]);

  return {
    reservationCount,
    userCount,
    menuCount,
    reviewCount,
    galleryCount,
    revenue: revenueAgg[0]?.revenue || 0,
    reservationBreakdown,
    reviewBreakdown,
  };
};

module.exports = { buildAnalyticsSnapshot };
