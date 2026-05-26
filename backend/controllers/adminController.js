const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Reservation = require("../models/Reservation");
const User = require("../models/User");
const MenuItem = require("../models/MenuItem");
const Review = require("../models/Review");
const Notification = require("../models/Notification");
const GalleryItem = require("../models/GalleryItem");
const sendEmail = require("../utils/sendEmail");
const uploadBufferToCloudinary = require("../utils/uploadToCloudinary");

const ADMIN_REV_STATUSES = ["pending", "confirmed", "rejected", "cancelled", "completed"];

const toObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  avatar: user.avatar,
  role: user.role,
  isBanned: user.isBanned,
});

const getAnalytics = async (req, res) => {
  try {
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

    return res.status(200).json({
      success: true,
      analytics: {
        reservationCount,
        userCount,
        menuCount,
        reviewCount,
        galleryCount,
        revenue: revenueAgg[0]?.revenue || 0,
        reservationBreakdown,
        reviewBreakdown,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().populate("user", "name email role isBanned").sort({ createdAt: -1 });
    return res.status(200).json({ success: true, reservations });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid reservation id." });
    }

    if (!ADMIN_REV_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid reservation status." });
    }

    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: "Reservation not found." });
    }

    reservation.status = status;
    await reservation.save();

    await Notification.create({
      user: reservation.user,
      reservation: reservation._id,
      type: `reservation_${status}`,
      title: `Reservation ${status}`,
      message: `Your reservation for ${reservation.date} at ${reservation.time} has been ${status}.`,
    });

    await sendEmail({
      to: reservation.email,
      subject: `Reservation ${status}`,
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>Reservation ${status}</h2><p>Your reservation for ${reservation.date} at ${reservation.time} is now <strong>${status}</strong>.</p></div>`,
    });

    return res.status(200).json({ success: true, message: "Reservation status updated.", reservation });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteReservation = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid reservation id." });
    }

    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (!reservation) {
      return res.status(404).json({ success: false, message: "Reservation not found." });
    }

    return res.status(200).json({ success: true, message: "Reservation deleted." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, users: users.map(sanitizeUser) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const toggleUserBan = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid user id." });
    }

    const { isBanned } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    user.isBanned = Boolean(isBanned);
    await user.save();

    return res.status(200).json({ success: true, message: `User ${user.isBanned ? "banned" : "unbanned"}.`, user: sanitizeUser(user) });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, menuItems });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const { name, category, description, price, rating, featured, available } = req.body;
    const imageFile = req.file;

    if (!name || !category || !description || price === undefined) {
      return res.status(400).json({ success: false, message: "name, category, description, and price are required." });
    }

    let image = "";
    if (imageFile) {
      const uploaded = await uploadBufferToCloudinary(imageFile.buffer, "restaurant/menu");
      image = uploaded.secure_url;
    }

    const menuItem = await MenuItem.create({
      name,
      category,
      description,
      price: Number(price),
      rating: rating !== undefined ? Number(rating) : 4.8,
      featured: featured === true || featured === "true",
      available: available === false || available === "false" ? false : true,
      image,
    });

    return res.status(201).json({ success: true, message: "Menu item created.", menuItem });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid menu item id." });
    }

    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ success: false, message: "Menu item not found." });
    }

    const fields = ["name", "category", "description", "price", "rating", "featured", "available"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === "price" || field === "rating") {
          menuItem[field] = Number(req.body[field]);
        } else if (field === "featured" || field === "available") {
          menuItem[field] = req.body[field] === true || req.body[field] === "true";
        } else {
          menuItem[field] = req.body[field];
        }
      }
    });

    if (req.file) {
      const uploaded = await uploadBufferToCloudinary(req.file.buffer, "restaurant/menu");
      menuItem.image = uploaded.secure_url;
    }

    await menuItem.save();
    return res.status(200).json({ success: true, message: "Menu item updated.", menuItem });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid menu item id." });
    }

    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ success: false, message: "Menu item not found." });
    }

    return res.status(200).json({ success: true, message: "Menu item deleted." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getGalleryItems = async (req, res) => {
  try {
    const galleryItems = await GalleryItem.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, galleryItems });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createGalleryItem = async (req, res) => {
  try {
    const { title, category, caption } = req.body;

    if (!title || !req.file) {
      return res.status(400).json({ success: false, message: "title and image are required." });
    }

    const uploaded = await uploadBufferToCloudinary(req.file.buffer, "restaurant/gallery");

    const galleryItem = await GalleryItem.create({
      title,
      category: category || "Gallery",
      caption: caption || "",
      imageUrl: uploaded.secure_url,
      publicId: uploaded.public_id,
    });

    return res.status(201).json({ success: true, message: "Gallery item created.", galleryItem });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteGalleryItem = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid gallery item id." });
    }

    const galleryItem = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!galleryItem) {
      return res.status(404).json({ success: false, message: "Gallery item not found." });
    }

    return res.status(200).json({ success: true, message: "Gallery item deleted." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate("user", "name email isBanned").sort({ createdAt: -1 });
    return res.status(200).json({ success: true, reviews });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateReviewStatus = async (req, res) => {
  try {
    if (!toObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid review id." });
    }

    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found." });
    }

    const { published } = req.body;
    review.published = Boolean(published);
    await review.save();

    return res.status(200).json({ success: true, message: `Review ${review.published ? "approved" : "rejected"}.`, review });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const sendPromotionalEmail = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({ success: false, message: "subject and message are required." });
    }

    const users = await User.find({ isBanned: false }).select("email name");

    await Promise.all(
      users.map((user) =>
        sendEmail({
          to: user.email,
          subject,
          html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><p>Hi ${user.name},</p><div>${message}</div></div>`,
        })
      )
    );

    return res.status(200).json({ success: true, message: "Promotional emails sent.", recipients: users.length });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};