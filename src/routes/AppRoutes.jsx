import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/login/Login";
import StudentRegister from "../pages/auth/StudentRegister";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerificationPending from "../pages/auth/VerificationPending";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<StudentRegister />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/verification-pending"
          element={<VerificationPending />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;