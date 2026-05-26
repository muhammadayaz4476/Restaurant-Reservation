const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("../models/User");
const connectDB = require("../config/db");

dotenv.config();

const seedAdmin = async () => {
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;
  const name = process.env.ADMIN_SEED_NAME || "Restaurant Admin";

  if (!email || !password) {
    return;
  }

  const existingAdmin = await User.findOne({ email: email.toLowerCase() });
  if (existingAdmin) {
    if (existingAdmin.role !== "admin") {
      existingAdmin.role = "admin";
      await existingAdmin.save();
    }
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role: "admin",
    isBanned: false,
  });
};

module.exports = seedAdmin;

if (require.main === module) {
  (async () => {
    try {
      await connectDB();
      await seedAdmin();
      console.log("Admin seed completed.");
      process.exit(0);
    } catch (error) {
      console.error("Admin seed failed:", error.message);
      process.exit(1);
    }
  })();
}