import "./Topbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FiBell,
  FiSearch,
} from "react-icons/fi";

function Topbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const isStudent = location.pathname.startsWith("/student");
  const isWarden = location.pathname.startsWith("/warden");

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const title = isStudent
    ? "Welcome Back,"
    : "Welcome,";

  const name = isStudent
    ? "Amala 👋"
    : "Warden 👮";

  const notificationPath = isStudent
    ? "/student/notifications"
    : "/warden/announcements";

  const placeholder = isStudent
    ? "Search..."
    : "Search students, requests...";

  return (
    <header className="topbar">

      <div className="topbar-left">

        <div className="welcome-section">

          <h2>
            {title}
            <span> {name}</span>
          </h2>

          <p>{today}</p>

        </div>

      </div>

      <div className="topbar-center">

        <div className="search-box">

          <FiSearch className="search-icon" />

          <input
            type="text"
            placeholder={placeholder}
          />

        </div>

      </div>

      <div className="topbar-right">

        <button
          className="notification-btn"
          onClick={() => navigate(notificationPath)}
          title="Notifications"
        >
          <FiBell />

          <span className="notification-badge">
            3
          </span>

        </button>

      </div>

    </header>
  );
}

export default Topbar;