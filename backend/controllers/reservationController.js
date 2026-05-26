const Reservation = require("../models/Reservation");
const Notification = require("../models/Notification");
const mongoose = require("mongoose");
const sendEmail = require("../utils/sendEmail");


// CREATE RESERVATION
const createReservation = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      guests,
      date,
      time,
      specialRequests,
      tablePreference,
    } = req.body;

    if (!fullName || !email || !phone || guests === undefined || !date || !time) {
      return res.status(400).json({
        success: false,
        message: "fullName, email, phone, guests, date, and time are required.",
      });
    }

    const parsedGuests = Number(guests);

    if (!Number.isFinite(parsedGuests) || parsedGuests < 1) {
      return res.status(400).json({
        success: false,
        message: "guests must be a valid number greater than 0.",
      });
    }

    const reservation = await Reservation.create({
      user: req.user._id,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      guests: parsedGuests,
      estimatedRevenue: parsedGuests * 45,
      date: String(date).trim(),
      time: String(time).trim(),
      tablePreference: tablePreference ? String(tablePreference).trim() : "Standard",
      specialRequests: specialRequests ? String(specialRequests).trim() : "",
      status: "pending",
    });

    await Notification.create({
      user: req.user._id,
      reservation: reservation._id,
      type: "reservation_confirmed",
      title: "Reservation received",
      message: `Your table request for ${reservation.date} at ${reservation.time} is pending review.`,
    });

    await sendEmail({
      to: reservation.email,
      subject: "Reservation Request Received",
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>Your reservation request was received</h2><p>Hi ${reservation.fullName},</p><p>Your table request for ${reservation.guests} guest(s) on ${reservation.date} at ${reservation.time} is pending admin approval.</p><p>Preference: ${reservation.tablePreference}</p><p>Status: pending</p></div>`,
    });

    reservation.confirmationEmailSent = true;
    await reservation.save();

    res.status(201).json({
      success: true,
      message: "Reservation Created",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL RESERVATIONS
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getReservationHistory = getReservations;


const cancelReservation = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation id.",
      });
    }

    const reservation = await Reservation.findOne({ _id: req.params.id, user: req.user._id });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    reservation.status = "cancelled";
    await reservation.save();

    await Notification.create({
      user: req.user._id,
      reservation: reservation._id,
      type: "reservation_cancelled",
      title: "Reservation cancelled",
      message: `Your reservation on ${reservation.date} at ${reservation.time} has been cancelled.`,
    });

    await sendEmail({
      to: reservation.email,
      subject: "Reservation Cancelled",
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>Your reservation was cancelled</h2><p>Hi ${reservation.fullName},</p><p>Your reservation for ${reservation.date} at ${reservation.time} has been cancelled.</p></div>`,
    });

    res.status(200).json({
      success: true,
      message: "Reservation Cancelled",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE RESERVATION
const deleteReservation = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation id.",
      });
    }

    const reservation = await Reservation.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Reservation Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  createReservation,
  getReservations,
  getReservationHistory,
  cancelReservation,
  deleteReservation,
};