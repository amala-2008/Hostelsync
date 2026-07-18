const express = require("express");
const router = express.Router();

const {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");

// ======================================
// Get My Notifications
// ======================================
router.get(
  "/my",
  authMiddleware,
  getMyNotifications
);

// ======================================
// Mark Single Notification as Read
// ======================================
router.put(
  "/read/:id",
  authMiddleware,
  markAsRead
);

// ======================================
// Mark All Notifications as Read
// ======================================
router.put(
  "/read-all",
  authMiddleware,
  markAllAsRead
);

// ======================================
// Delete Notification
// ======================================
router.delete(
  "/:id",
  authMiddleware,
  deleteNotification
);

module.exports = router;