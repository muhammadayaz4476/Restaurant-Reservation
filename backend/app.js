const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/auth/authRoutes");
const reservationRoutes = require("./routes/user/reservationRoutes");
const reviewRoutes = require("./routes/user/reviewRoutes");
const profileRoutes = require("./routes/user/profileRoutes");
const adminReservationRoutes = require("./routes/admin/adminReservationRoutes");
const adminMenuRoutes = require("./routes/admin/adminMenuRoutes");
const adminUserRoutes = require("./routes/admin/adminUserRoutes");
const adminReviewRoutes = require("./routes/admin/adminReviewRoutes");
const analyticsRoutes = require("./routes/admin/analyticsRoutes");
const menuRoutes = require("./routes/menuRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/user/profile", profileRoutes);
app.use("/api/admin/reservations", adminReservationRoutes);
app.use("/api/admin/menu", adminMenuRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/reviews", adminReviewRoutes);
app.use("/api/admin", analyticsRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/notifications", notificationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
