const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getMyStudents,
} = require("../controllers/studentController");

// Warden -> View only assigned students
router.get(
  "/my-students",
  authMiddleware,
  roleMiddleware(["warden"]),
  getMyStudents
);

module.exports = router;