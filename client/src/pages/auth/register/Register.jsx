import "./Register.css";
import Card from "../../../components/common/Card/Card";
import Button from "../../../components/common/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import loginIllustration from "../../../assets/illustrations/login-illustration.jpeg";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleContinue = () => {
    if (role === "student") {
      navigate("/register/student");
    } else if (role === "warden") {
      navigate("/register/warden");
    } else {
      alert("Please select a role.");
    }
  };

  return (
    <div className="register-container">
      {/* Left Section */}
      <div className="register-left">
        <div className="overlay">
          <h1 className="brand">
            Hostel<span>Sync</span>
          </h1>

          <h2>
            Join HostelSync
          </h2>

          <p>
            Create your account to access hostel services,
            leave management, QR verification, and more.
          </p>
        </div>

        <img
          src={loginIllustration}
          alt="Hostel Illustration"
          className="register-illustration"
        />
      </div>

      {/* Right Section */}
      <div className="register-right">
        <Card>
          <h1 className="register-title">
            Create an Account
          </h1>

          <p className="register-subtitle">
            Select your role to continue
          </p>

          <div className="role-cards">
            <div
              className={`role-card ${
                role === "student" ? "selected" : ""
              }`}
              onClick={() => setRole("student")}
            >
              <span className="role-icon">🎓</span>
              <h3>Student</h3>
              <p>Register as a hostel student</p>
            </div>

            <div
              className={`role-card ${
                role === "warden" ? "selected" : ""
              }`}
              onClick={() => setRole("warden")}
            >
              <span className="role-icon">🛡️</span>
              <h3>Warden</h3>
              <p>Register as a hostel warden</p>
            </div>
          </div>

          <Button text="Continue" onClick={handleContinue} />

          <div className="register-links">
            <p>
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Register;