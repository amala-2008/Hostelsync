import "./WardenSidebar.css";
import { NavLink } from "react-router-dom";

function WardenSidebar() {
  return (
    <aside className="warden-sidebar">

      <div className="warden-sidebar-logo">
        <h2>
          Hostel<span>Sync</span>
        </h2>

        <p>Warden Portal</p>
      </div>

      <nav className="warden-sidebar-menu">

        <NavLink
          to="/warden/dashboard"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          🏠 <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/warden/leave-requests"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          📝 <span>Leave Requests</span>
        </NavLink>

        <NavLink
          to="/warden/students"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          👨‍🎓 <span>Students</span>
        </NavLink>

        <NavLink
          to="/warden/academic-calendar"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          📅 <span>Academic Calendar</span>
        </NavLink>

        <NavLink
          to="/warden/announcements"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          📢 <span>Announcements</span>
        </NavLink>

        <NavLink
          to="/warden/reports"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          📊 <span>Reports</span>
        </NavLink>

        <NavLink
          to="/warden/profile"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          👤 <span>Profile</span>
        </NavLink>

        <NavLink
          to="/warden/settings"
          className={({ isActive }) =>
            isActive ? "warden-menu-item active" : "warden-menu-item"
          }
        >
          ⚙️ <span>Settings</span>
        </NavLink>

      </nav>

      <div className="warden-sidebar-footer">

        <NavLink
          to="/"
          className="warden-menu-item logout"
        >
          🚪 <span>Logout</span>
        </NavLink>

      </div>

    </aside>
  );
}

export default WardenSidebar;