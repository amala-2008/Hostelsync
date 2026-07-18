const express = require("express");
const router = express.Router();

const {
  getMyOutpass,
  getAssignedOutpasses,
  getOutpassById,
  generateOutpassQR,
  verifyOutpassQR,
} = require("../controllers/outpassController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// ======================================
// Student - View Own Outpasses
// ======================================
router.get(
  "/my-outpasses",
  authMiddleware,
  roleMiddleware(["student"]),
  getMyOutpass
);


// ======================================
// Warden - View Assigned Students Outpasses
// ======================================
router.get(
  "/all",
  authMiddleware,
  roleMiddleware(["warden"]),
  getAssignedOutpasses
);


// ======================================
// Generate QR Token
// ======================================
router.post(
  "/generate-qr/:id",
  authMiddleware,
  roleMiddleware(["student", "warden"]),
  generateOutpassQR
);


// ======================================
// Verify QR Pass (Scanner)
// ======================================
router.get(
  "/verify-qr/:token",
  verifyOutpassQR
);


// ======================================
// View Single Outpass
// ======================================
router.get(
  "/:id",
  authMiddleware,
  getOutpassById
);


module.exports = router;