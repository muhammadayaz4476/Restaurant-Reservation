const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const seedAdmin = require("./utils/seedAdmin");
const app = require("./app");

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
	await connectDB();
	await seedAdmin();

	app.listen(PORT, () => {
	  console.log(`Server running on port ${PORT}`);
	});
  } catch (error) {
	console.error("Server startup failed:", error.message);
	process.exit(1);
  }
};

startServer();