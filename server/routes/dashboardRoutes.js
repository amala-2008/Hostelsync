const express = require("express");
const router = express.Router();

const {
  getStudentDashboard,
  getWardenDashboard,
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ======================================
// Student Dashboard
// ======================================
router.get(
  "/student",
  authMiddleware,
  roleMiddleware(["student"]),
  getStudentDashboard
);

// ======================================
// Warden Dashboard
// ======================================
router.get(
  "/warden",
  authMiddleware,
  roleMiddleware(["warden"]),
  getWardenDashboard
);

module.exports = router;