import { Outlet } from "react-router-dom";
import "./DashboardLayout.css";

import Sidebar from "../components/dashboard/Sidebar/Sidebar";
import Topbar from "../components/dashboard/Topbar/Topbar";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-main">

        <Topbar />

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;