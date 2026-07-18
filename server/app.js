const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const outpassRoutes = require("./routes/outpassRoutes");
const academicCalendarRoutes = require("./routes/academicCalendarRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();
console.log({
  authRoutes,
  leaveRoutes,
  outpassRoutes,
  academicCalendarRoutes,
  dashboardRoutes,
  notificationRoutes,
});
// ==============================
// Middlewares
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// API Routes
// ==============================
app.use("/api/auth", authRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/outpasses", outpassRoutes);
app.use("/api/calendar", academicCalendarRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/notifications", notificationRoutes);

// ==============================
// Home Route
// ==============================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to HostelSync Backend 🚀",
  });
});

// ==============================
// 404 Route
// ==============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

module.exports = app;