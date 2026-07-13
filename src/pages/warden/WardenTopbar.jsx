import "./WardenTopbar.css";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiSearch,
} from "react-icons/fi";

function WardenTopbar() {

  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="warden-topbar">

      <div className="warden-topbar-left">

        <h2>
          Welcome Back,
          <span> Warden 👋</span>
        </h2>

        <p>{today}</p>

      </div>

      <div className="warden-topbar-center">

        <div className="warden-search-box">

          <FiSearch className="warden-search-icon" />

          <input
            type="text"
            placeholder="Search students, leave requests..."
          />

        </div>

      </div>

      <div className="warden-topbar-right">

        <button
          className="warden-notification-btn"
          onClick={() => navigate("/warden/announcements")}
        >
          <FiBell />

          <span className="warden-notification-badge">
            8
          </span>

        </button>

      </div>

    </header>
  );
}

export default WardenTopbar;