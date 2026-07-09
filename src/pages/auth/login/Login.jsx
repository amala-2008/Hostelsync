import "./Login.css";
import Card from "../../../components/common/Card/Card";

function Login() {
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
      </div>

      {/* Right Section */}
      <div className="login-right">
        <Card>
          <h1 className="welcome">Welcome Back 👋</h1>

          <p className="subtitle">
            Login to continue to HostelSync
          </p>

          {/* Form will come in Part 2 */}
        </Card>
      </div>
    </div>
  );
}

export default Login;