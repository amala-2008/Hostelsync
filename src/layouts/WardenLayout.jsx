import { Outlet } from "react-router-dom";
import "./DashboardLayout.css";

import WardenSidebar from "../pages/warden/WardenSidebar";
import WardenTopbar from "../pages/warden/WardenTopbar";

function WardenLayout() {
  return (
    <div className="dashboard-layout">

      <WardenSidebar />

      <div className="dashboard-main">

        <WardenTopbar />

        <div className="dashboard-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default WardenLayout;