import "./StudentRegister.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import Card from "../../../components/common/Card/Card";
import Input from "../../../components/common/Input/Input";
import Button from "../../../components/common/Button/Button";

import studentIllustration from "../../../assets/illustrations/login-illustration.jpeg";

function StudentRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="student-register-container">

      {/* LEFT SECTION */}

      <div className="student-register-left">

        <div className="student-overlay">

          <h1 className="student-brand">
            Hostel<span>Sync</span>
          </h1>

          <h2>
            Begin Your
            <br />
            Hostel Journey
          </h2>

          <p>
            Register your student account to apply for hostel leave,
            track approvals, QR verification and access secure
            hostel services.
          </p>

          <ul className="student-features">
            <li>✅ Easy Leave Applications</li>
            <li>✅ QR Entry & Exit</li>
            <li>✅ Leave History Tracking</li>
            <li>✅ Secure Student Portal</li>
          </ul>

        </div>

        <img
          src={studentIllustration}
          alt="Student"
          className="student-register-illustration"
        />

      </div>

      {/* RIGHT SECTION */}

      <div className="student-register-right">

        <Card>

          <h1 className="student-title">
            Create Student Account
          </h1>

          <p className="student-subtitle">
            Fill in your details to continue
          </p>

          <form className="student-form">

            {/* Row 1 */}

            <div className="input-row">

              <div className="form-group">
                <label>Full Name</label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label>Register Number</label>
                <Input
                  type="text"
                  placeholder="Enter register number"
                />
              </div>

            </div>

            {/* Row 2 */}

            <div className="input-row">

              <div className="form-group">
                <label>College Email</label>
                <Input
                  type="email"
                  placeholder="Enter college email"
                />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <Input
                  type="text"
                  placeholder="Enter mobile number"
                />
              </div>

            </div>

            {/* Row 3 */}

            <div className="input-row">

              <div className="form-group">
                <label>Parent Mobile Number</label>
                <Input
                  type="text"
                  placeholder="Enter parent mobile"
                />
              </div>

              <div className="form-group">
                <label>Department</label>

                <select className="select-field">
                  <option>Select Department</option>
                  <option>Information Technology</option>
                  <option>Computer Science</option>
                  <option>ECE</option>
                  <option>EEE</option>
                  <option>Mechanical</option>
                  <option>Civil</option>
                </select>

              </div>

            </div>

            {/* Row 4 */}

            <div className="input-row">

              <div className="form-group">

                <label>Year</label>

                <select className="select-field">
                  <option>Select Year</option>
                  <option>I Year</option>
                  <option>II Year</option>
                  <option>III Year</option>
                  <option>IV Year</option>
                </select>

              </div>

              <div className="form-group">
                <label>Section</label>
                <Input
                  type="text"
                  placeholder="Enter section"
                />
              </div>

            </div>
            {/* Row 5 */}

            <div className="input-row">

              <div className="form-group">

                <label>Hostel Block</label>

                <select className="select-field">
                  <option>Select Hostel Block</option>
                  <option>Block A</option>
                  <option>Block B</option>
                  <option>Block C</option>
                  <option>Block D</option>
                </select>

              </div>

              <div className="form-group">
                <label>Room Number</label>
                <Input
                  type="text"
                  placeholder="Enter room number"
                />
              </div>

            </div>

            {/* Row 6 */}

            <div className="input-row">

              <div className="form-group password-group">

                <label>Password</label>

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                />

                <span
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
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
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </span>

              </div>

            </div>

            {/* Upload */}

            <div className="upload-section">

              <label>Upload Student ID Card</label>

              <div className="upload-box">

                <p>📄 Click to upload ID Card</p>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                />

              </div>

            </div>

            {/* Terms */}

            <div className="terms">

              <input type="checkbox" id="terms" />

              <label htmlFor="terms">
                I agree to the
                <Link to="/terms"> Terms & Conditions</Link>
              </label>

            </div>

            <Button text="Create Student Account" />

          </form>

          <div className="student-links">

            <p>
              Already have an account?
              <Link to="/"> Login</Link>
            </p>

          </div>

        </Card>

      </div>

    </div>
  );
}

export default StudentRegister;