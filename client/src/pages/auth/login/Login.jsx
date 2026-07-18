import "./Login.css";
import Card from "../../../components/common/Card/Card";
import Input from "../../../components/common/Input/Input";
import Button from "../../../components/common/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import loginIllustration from "../../../assets/illustrations/login-illustration.jpeg";
import { useState } from "react";
import api from "../../../services/api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      const data = res.data;

      if (data.role !== role) {
        alert(`Please login as ${data.role}`);
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.role === "student") {
        navigate("/student/dashboard");
      } else {
        navigate("/warden/dashboard");
      }

    } catch (error) {
      alert(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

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

      <div className="login-right">
        <Card>

          <h1 className="welcome">
            Welcome Back 👋
          </h1>

          <p className="subtitle">
            Login to continue to HostelSync
          </p>

          <div className="form-group">
            <label>Email</label>

            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </div>

          <div className="remember-forgot">
            <label className="remember">
              <input type="checkbox" />
              <span>Remember Me</span>
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>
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

          <Button
            text={loading ? "Logging in..." : "Login"}
            onClick={handleLogin}
          />

          <div className="register-link">
            Don't have an account?
            <Link to="/register">
              Register
            </Link>
          </div>

        </Card>
      </div>

    </div>
  );
}

export default Login;