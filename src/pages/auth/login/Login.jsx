import "./Login.css";
import Card from "../../../components/common/Card/Card";
import Input from "../../../components/common/Input/Input";
import Button from "../../../components/common/Button/Button";
import { Link } from "react-router-dom";
import loginIllustration from "../../../assets/illustrations/login-illustration.jpeg";
import { useState } from "react";

function Login() {
  const [role, setRole] = useState("student");

  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="login-left">
        <div className="overlay">
          <h1 className="brand">
            Hostel<span>Sync</span>
          </h1>

          <h2>
            Smart Hostel <br />
            Management <br />
            Simplified.
          </h2>

          <p>
            Manage hostel leaves, approvals, QR verification,
            and student records in one secure platform.
          </p>
        </div>

        <img
          src={loginIllustration}
          alt="Hostel Illustration"
          className="login-illustration"
        />
      </div>

      {/* Right Section */}
      <div className="login-right">
        <Card>
          <h1 className="welcome">Welcome Back 👋</h1>

          <p className="subtitle">
            Login to continue to HostelSync
          </p>

          <div className="form-group">
            <label>Email / Register Number</label>
            <Input
              type="text"
              placeholder="Enter your email or register number"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <Input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <div className="remember-forgot">
            <label className="remember">
              <input type="checkbox" />
              <span>Remember Me</span>
            </label>

            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <div className="role-selection">
            <button
              type="button"
              className={`role-btn ${
                role === "student" ? "active" : ""
              }`}
              onClick={() => setRole("student")}
            >
              👨‍🎓 Student
            </button>

            <button
              type="button"
              className={`role-btn ${
                role === "warden" ? "active" : ""
              }`}
              onClick={() => setRole("warden")}
            >
              👮 Warden
            </button>
          </div>

          <Button text="Login" />

          <div className="register-link">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Login;