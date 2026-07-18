import "./WardenRegister.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import Card from "../../../components/common/Card/Card";
import Input from "../../../components/common/Input/Input";
import Button from "../../../components/common/Button/Button";


function WardenRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="warden-register-container">
      {/* Left Section */}
      <div className="warden-left">
        <div className="warden-overlay">
          <h1 className="warden-brand">
            Hostel<span>Sync</span>
          </h1>

          <h2>
            Secure Hostel
            <br />
            Administration
            <br />
            Starts Here.
          </h2>

          <p>
            Register as a hostel warden to securely manage student leave
            requests, QR verification, approvals, notifications and hostel
            records from one place.
          </p>

          <ul className="warden-features">
            <li>✅ Leave Approval Dashboard</li>
            <li>✅ QR Verification System</li>
            <li>✅ Student Monitoring</li>
            <li>✅ Secure Administration</li>
          </ul>

         
        </div>
      </div>

      {/* Right Section */}
      <div className="warden-right">
        <Card>
          <h1 className="register-title">Create Warden Account</h1>

          <p className="register-subtitle">
            Register to manage your hostel through HostelSync.
          </p>

          <form className="warden-form">
            <div className="input-row">
              <div className="form-group">
                <label>Warden Name</label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label>Employee ID</label>
                <Input
                  type="text"
                  placeholder="Enter employee ID"
                />
              </div>
            </div>

            <div className="input-row">
              <div className="form-group">
                <label>Official Email</label>
                <Input
                  type="email"
                  placeholder="Enter official email"
                />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <Input
                  type="tel"
                  placeholder="Enter mobile number"
                />
              </div>
            </div>

            <div className="input-row">
              <div className="form-group">
                <label>Hostel Name</label>

                <select className="select-field">
                  <option>Select Hostel</option>
                  <option>Boys Hostel</option>
                  <option>Girls Hostel</option>
                </select>
              </div>

              <div className="form-group">
                <label>Designation</label>

                <select className="select-field">
                  <option>Select Designation</option>
                  <option>Chief Warden</option>
                  <option>Deputy Warden</option>
                  <option>Assistant Warden</option>
                </select>
              </div>
            </div>

            <div className="input-row">
              <div className="form-group password-group">
                <label>Password</label>

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                />

                <span
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              <div className="form-group password-group">
                <label>Confirm Password</label>

                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm password"
                />

                <span
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div className="upload-section">
              <label>Upload Warden ID Card</label>

              <div className="upload-box">
                <p>📄 Click to upload ID Card</p>

                <input type="file" />
              </div>
            </div>

            <Button text="Create Warden Account" />

            <div className="register-links">
              <p>
                Already have an account?
                <Link to="/"> Login</Link>
              </p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default WardenRegister;