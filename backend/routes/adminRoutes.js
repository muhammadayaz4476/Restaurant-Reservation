const express = require("express");
const protect = require("../middleware/auth");
const { requireRole } = require("../middleware/auth");
const upload = require("../middleware/upload");
const {
  getAnalytics,
  getReservations,
  updateReservationStatus,
  deleteReservation,
  getUsers,
  toggleUserBan,
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getGalleryItems,
  createGalleryItem,
  deleteGalleryItem,
  getReviews,
  updateReviewStatus,
  sendPromotionalEmail,
} = require("../controllers/adminController");

const router = express.Router();

router.use(protect, requireRole("admin"));

router.get("/analytics", getAnalytics);

router.get("/reservations", getReservations);
router.patch("/reservations/:id/status", updateReservationStatus);
router.delete("/reservations/:id", deleteReservation);

router.get("/users", getUsers);
router.patch("/users/:id/ban", toggleUserBan);

router.get("/menu", getMenuItems);
router.post("/menu", upload.single("image"), createMenuItem);
router.patch("/menu/:id", upload.single("image"), updateMenuItem);
router.delete("/menu/:id", deleteMenuItem);

router.get("/gallery", getGalleryItems);
router.post("/gallery", upload.single("image"), createGalleryItem);
router.delete("/gallery/:id", deleteGalleryItem);

router.get("/reviews", getReviews);
router.patch("/reviews/:id/approval", updateReviewStatus);

router.post("/emails/promotional", sendPromotionalEmail);

module.exports = router;