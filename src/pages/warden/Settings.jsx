import "./Settings.css";
import { useState } from "react";
import {
  FiBell,
  FiLock,
  FiMoon,
  FiSave,
  FiLogOut,
} from "react-icons/fi";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="warden-settings">

      <div className="settings-header">

        <h1>Settings ⚙️</h1>

        <p>
          Manage your account preferences and application settings.
        </p>

      </div>

      <div className="settings-container">

        {/* Notifications */}

        <div className="setting-card">

          <div className="setting-info">

            <FiBell className="setting-icon" />

            <div>

              <h3>Notifications</h3>

              <p>
                Receive leave request and announcement alerts.
              </p>

            </div>

          </div>

          <label className="switch">

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

            <span className="slider"></span>

          </label>

        </div>

        {/* Dark Mode */}

        <div className="setting-card">

          <div className="setting-info">

            <FiMoon className="setting-icon" />

            <div>

              <h3>Dark Mode</h3>

              <p>
                Enable dark appearance for the dashboard.
              </p>

            </div>

          </div>

          <label className="switch">

            <input
              type="checkbox"
              checked={darkMode}
              onChange={() =>
                setDarkMode(!darkMode)
              }
            />

            <span className="slider"></span>

          </label>

        </div>

        {/* Password */}

        <div className="setting-card">

          <div className="setting-info">

            <FiLock className="setting-icon" />

            <div>

              <h3>Change Password</h3>

              <p>
                Update your account password regularly.
              </p>

            </div>

          </div>

          <button className="action-btn">
            Change
          </button>

        </div>

        {/* Logout */}

        <div className="setting-card">

          <div className="setting-info">

            <FiLogOut className="setting-icon" />

            <div>

              <h3>Logout</h3>

              <p>
                Sign out from your HostelSync account.
              </p>

            </div>

          </div>

          <button className="logout-btn">
            Logout
          </button>

        </div>

      </div>

      <div className="save-section">

        <button className="save-btn">

          <FiSave />

          Save Changes

        </button>

      </div>

    </div>
  );
}

export default Settings;