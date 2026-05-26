const express = require("express");
const { me, updateMe, changePassword } = require("../../controllers/user/profileController");
const protect = require("../../middleware/auth");

const router = express.Router();

router.use(protect);

router.get("/me", me);
router.patch("/me", updateMe);
router.post("/change-password", changePassword);

module.exports = router;
