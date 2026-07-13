import "./WardenDashboard.css";
import { Link } from "react-router-dom";
import {
  FiUsers,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiUpload,
  FiBell,
  FiBarChart2,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";
import StatCard from "../../components/dashboard/StatCard/StatCard";

function WardenDashboard() {

  const requests = [
    {
      name: "Amala Dinusha",
      regNo: "23IT001",
      reason: "Medical Leave",
      status: "Pending",
    },
    {
      name: "Rahul Kumar",
      regNo: "23CSE014",
      reason: "Family Function",
      status: "Approved",
    },
    {
      name: "Priya S",
      regNo: "23ECE022",
      reason: "Personal",
      status: "Pending",
    },
  ];

  const actions = [
    {
      title: "Leave Requests",
      description: "Review pending leave applications",
      icon: <FiClock />,
      link: "/warden/leave-requests",
    },
    {
      title: "Academic Calendar",
      description: "Upload semester calendar",
      icon: <FiUpload />,
      link: "/warden/academic-calendar",
    },
    {
      title: "Announcements",
      description: "Send notification to students",
      icon: <FiBell />,
      link: "/warden/announcements",
    },
    {
      title: "Reports",
      description: "View hostel analytics",
      icon: <FiBarChart2 />,
      link: "/warden/reports",
    },
  ];

  return (
    <div className="warden-dashboard">

      <section className="warden-hero">

        <div className="hero-left">

          <span className="hero-badge">
            Warden Portal
          </span>

          <h1>
            Hostel Management Dashboard 👮
          </h1>

          <p>
            Manage leave requests, announcements,
            academic calendar and student activities
            from one place.
          </p>

          <div className="hero-buttons">

            <Link
              to="/warden/leave-requests"
              className="primary-btn"
            >
              Review Requests
            </Link>

            <Link
              to="/warden/announcements"
              className="secondary-btn"
            >
              Send Announcement
            </Link>

          </div>

        </div>

        <div className="hero-right">

          <div className="summary-box">

            <FiCalendar />

            <div>

              <h3>Today's Summary</h3>

              <p>
                18 Pending Requests
              </p>

            </div>

          </div>

        </div>

      </section>

      <section className="stats-grid">

        <StatCard
          title="Total Students"
          value="520"
          subtitle="Registered"
          icon={<FiUsers />}
          color="green"
        />

        <StatCard
          title="Pending"
          value="18"
          subtitle="Needs Approval"
          icon={<FiClock />}
          color="blue"
        />

        <StatCard
          title="Approved"
          value="245"
          subtitle="This Semester"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="Rejected"
          value="12"
          subtitle="This Semester"
          icon={<FiXCircle />}
          color="red"
        />

      </section>
      <div className="warden-grid">

        {/* Recent Leave Requests */}

        <section className="warden-panel">

          <div className="panel-header">

            <h2>Recent Leave Requests</h2>

            <Link to="/warden/leave-requests">
              View All
            </Link>

          </div>

          <div className="request-list">

            {requests.map((request, index) => (

              <div
                className="request-card"
                key={index}
              >

                <div>

                  <h3>{request.name}</h3>

                  <p>{request.regNo}</p>

                  <small>{request.reason}</small>

                </div>

                <span
                  className={`status ${request.status.toLowerCase()}`}
                >
                  {request.status}
                </span>

              </div>

            ))}

          </div>

        </section>

        {/* Quick Actions */}

        <section className="warden-panel">

          <div className="panel-header">

            <h2>Quick Actions</h2>

            <span>One Click Access</span>

          </div>

          <div className="action-grid">

            {actions.map((action, index) => (

              <Link
                key={index}
                to={action.link}
                className="action-card"
              >

                <div className="action-icon">

                  {action.icon}

                </div>

                <div className="action-content">

                  <h3>{action.title}</h3>

                  <p>{action.description}</p>

                </div>

                <FiArrowRight className="arrow-icon" />

              </Link>

            ))}

          </div>

        </section>

      </div>

      <section className="warden-panel">

        <div className="panel-header">

          <h2>Today's Activity</h2>

          <span>Hostel Overview</span>

        </div>

        <div className="activity-grid">

          <div className="activity-box">

            <h3>Leave Requests</h3>

            <strong>18</strong>

            <p>Pending Approval</p>

          </div>

          <div className="activity-box">

            <h3>Announcements</h3>

            <strong>04</strong>

            <p>Published Today</p>

          </div>

          <div className="activity-box">

            <h3>Calendar</h3>

            <strong>Updated</strong>

            <p>Academic Calendar</p>

          </div>

          <div className="activity-box">

            <h3>Students</h3>

            <strong>520</strong>

            <p>Hostel Strength</p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default WardenDashboard;