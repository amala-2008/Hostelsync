import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

// Authentication Pages
import Login from "../pages/auth/login/Login";
import Register from "../pages/auth/register/Register";
import StudentRegister from "../pages/auth/register/StudentRegister";
import WardenRegister from "../pages/auth/register/WardenRegister";
import VerificationPending from "../pages/auth/verification/VerificationPending";

// Layouts
import DashboardLayout from "../layouts/DashboardLayout";
import WardenLayout from "../layouts/WardenLayout";

// Student Pages
import StudentDashboard from "../pages/student/StudentDashboard";
import ApplyLeave from "../pages/student/ApplyLeave";
import LeaveHistory from "../pages/student/LeaveHistory";
import QRPass from "../pages/student/QRPass";
import Notifications from "../pages/student/Notifications";
import Profile from "../pages/student/Profile";

// Warden Pages
import WardenDashboard from "../pages/warden/WardenDashboard";
import LeaveRequests from "../pages/warden/LeaveRequests";
import StudentDetails from "../pages/warden/StudentDetails";
import AcademicCalendar from "../pages/warden/AcademicCalendar";
import Announcements from "../pages/warden/Announcements";
import Reports from "../pages/warden/Reports";
import WardenProfile from "../pages/warden/Profile";
import Settings from "../pages/warden/Settings";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/student" element={<StudentRegister />} />
        <Route path="/register/warden" element={<WardenRegister />} />
        <Route
          path="/verification-pending"
          element={<VerificationPending />}
        />

        {/* Student Dashboard */}
        <Route path="/student" element={<DashboardLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="apply-leave"
            element={<ApplyLeave />}
          />

          <Route
            path="leave-history"
            element={<LeaveHistory />}
          />

          <Route
            path="qr-pass"
            element={<QRPass />}
          />

          <Route
            path="notifications"
            element={<Notifications />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />
        </Route>

        {/* Warden Dashboard */}
        <Route path="/warden" element={<WardenLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="dashboard"
            element={<WardenDashboard />}
          />

          <Route
            path="leave-requests"
            element={<LeaveRequests />}
          />

          <Route
            path="students"
            element={<StudentDetails />}
          />

          <Route
            path="academic-calendar"
            element={<AcademicCalendar />}
          />

          <Route
            path="announcements"
            element={<Announcements />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

          <Route
            path="profile"
            element={<WardenProfile />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;