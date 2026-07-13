import "./Sidebar.css";
import { NavLink, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const isStudent = location.pathname.startsWith("/student");
  const isWarden = location.pathname.startsWith("/warden");

  const studentMenu = [
    {
      path: "/student/dashboard",
      icon: "🏠",
      title: "Dashboard",
    },
    {
      path: "/student/apply-leave",
      icon: "📝",
      title: "Apply Leave",
    },
    {
      path: "/student/leave-history",
      icon: "📋",
      title: "Leave History",
    },
    {
      path: "/student/qr-pass",
      icon: "📱",
      title: "QR Pass",
    },
    {
      path: "/student/notifications",
      icon: "🔔",
      title: "Notifications",
    },
    {
      path: "/student/profile",
      icon: "👤",
      title: "Profile",
    },
  ];

  const wardenMenu = [
    {
      path: "/warden/dashboard",
      icon: "🏠",
      title: "Dashboard",
    },
    {
      path: "/warden/leave-requests",
      icon: "📝",
      title: "Leave Requests",
    },
    {
      path: "/warden/academic-calendar",
      icon: "📅",
      title: "Academic Calendar",
    },
    {
      path: "/warden/announcements",
      icon: "📢",
      title: "Announcements",
    },
    {
      path: "/warden/reports",
      icon: "📊",
      title: "Reports",
    },
  ];

  const menu = isWarden ? wardenMenu : studentMenu;

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>
          Hostel<span>Sync</span>
        </h2>
      </div>

      <nav className="sidebar-menu">

        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            {item.icon}
            <span>{item.title}</span>
          </NavLink>
        ))}

      </nav>

      <div className="sidebar-footer">

        <NavLink
          to="/"
          className="menu-item logout"
        >
          🚪
          <span>Logout</span>
        </NavLink>

      </div>

    </aside>
  );
}

export default Sidebar;