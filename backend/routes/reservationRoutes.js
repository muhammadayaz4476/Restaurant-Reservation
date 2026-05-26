const express = require("express");

const {
  createReservation,
  getReservations,
  getReservationHistory,
  cancelReservation,
  deleteReservation,
} = require("../controllers/reservationController");
const protect = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.post("/", createReservation);
router.get("/", getReservations);
router.get("/me", getReservationHistory);
router.patch("/:id/cancel", cancelReservation);

router.delete("/:id", deleteReservation);

module.exports = router;