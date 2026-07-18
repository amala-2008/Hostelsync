const express = require("express");
const router = express.Router();

const {
  addEvent,
  getAllEvents,
  getCollegeEvents,
  deleteEvent,
} = require("../controllers/academicCalendarController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// ======================================
// Add Academic Calendar Event
// (Admin/Warden)
// ======================================
router.post(
  "/add",
  authMiddleware,
  roleMiddleware(["warden"]),
  addEvent
);


// ======================================
// Get All Calendar Events
// ======================================
router.get(
  "/",
  authMiddleware,
  getAllEvents
);


// ======================================
// Get Events By College
// ======================================
router.get(
  "/college/:collegeName",
  authMiddleware,
  getCollegeEvents
);


// ======================================
// Delete Calendar Event
// ======================================
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["warden"]),
  deleteEvent
);

module.exports = router;