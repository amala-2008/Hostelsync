import "./VerificationPending.css";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../../components/common/Card/Card";
import Button from "../../../components/common/Button/Button";

import verificationIllustration from "../../../assets/illustrations/verification-illustration.jpg";

function VerificationPending() {
  const navigate = useNavigate();

  return (
    <div className="verification-container">

      {/* LEFT SECTION */}
      <div className="verification-left">

        <div className="verification-overlay">

          <h1 className="verification-brand">
            Hostel<span>Sync</span>
          </h1>

          <h2>
            Registration
            <br />
            Submitted!
          </h2>

          <p>
            Your registration has been received successfully.
            Our hostel administration team will verify your
            details before activating your account.
          </p>

          <ul className="verification-features">
            <li>✅ Student details verification</li>
            <li>✅ ID card validation</li>
            <li>✅ Secure account activation</li>
            <li>✅ Email notification after approval</li>
          </ul>

        </div>

        <img
          src={verificationIllustration}
          alt="Verification"
          className="verification-illustration"
        />

      </div>

      {/* RIGHT SECTION */}

      <div className="verification-right">

        <Card>

          <div className="success-icon">
            ✅
          </div>

          <h1 className="verification-title">
            Registration Submitted Successfully
          </h1>

          <p className="verification-subtitle">
            Your account is currently under verification.
            Please wait until the hostel warden approves your request.
          </p>

          <div className="status-box">

            <h3>Current Status</h3>

            <span className="status pending">
              🟡 Pending Warden Approval
            </span>

          </div>

          <div className="timeline-box">

            <h3>What Happens Next?</h3>

            <ul>
              <li>✔ Warden reviews your registration.</li>
              <li>✔ Student ID is verified.</li>
              <li>✔ Account will be activated.</li>
              <li>✔ You can then log in to HostelSync.</li>
            </ul>

          </div>

          <div className="approval-time">
            ⏰ Estimated Approval Time:
            <strong> Within 24 Hours</strong>
          </div>

          <Button
            text="Go to Login"
            onClick={() => navigate("/")}
          />

          <div className="verification-links">
            <p>
              Need Help?{" "}
              <Link to="/contact">
                Contact Hostel Office
              </Link>
            </p>
          </div>

        </Card>

      </div>

    </div>
  );
}

export default VerificationPending;