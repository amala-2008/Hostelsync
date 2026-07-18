const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getStudentLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Student Apply Leave
router.post(
  "/apply",
  authMiddleware,
  roleMiddleware(["student"]),
  applyLeave
);


// Student View Own Leaves
router.get(
  "/my-leaves",
  authMiddleware,
  roleMiddleware(["student"]),
  getStudentLeaves
);


// Warden View Assigned Students Leaves
router.get(
  "/all",
  authMiddleware,
  roleMiddleware(["warden"]),
  getAllLeaves
);


// Warden Approve / Reject Leave
router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware(["warden"]),
  updateLeaveStatus
);

module.exports = router;