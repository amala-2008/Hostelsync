import "./StudentDashboard.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";

import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiCreditCard,
  FiFileText,
  FiSend,
  FiUser,
} from "react-icons/fi";

import studentDashboardIllustration from "../../assets/illustrations/student-dashboard.jpg";
import StatCard from "../../components/dashboard/StatCard/StatCard";

function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard/student");

      setDashboard(res.data.dashboard);

      const user = JSON.parse(localStorage.getItem("user"));

      if (user) {
        setStudentName(user.name);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const activities = [
    {
      day: "Latest",
      title: "Approved Leaves",
      detail: `${dashboard?.approvedLeaves || 0} leave(s) approved`,
      icon: <FiCheckCircle />,
    },
    {
      day: "Latest",
      title: "Pending Leaves",
      detail: `${dashboard?.pendingLeaves || 0} leave(s) pending`,
      icon: <FiSend />,
    },
    {
      day: "Latest",
      title: "Digital Outpass",
      detail: dashboard?.latestOutpass
        ? "Outpass Available"
        : "No Active Outpass",
      icon: <FiCreditCard />,
    },
  ];

  const actions = [
    {
      title: "Apply Leave",
      description: "Submit a new leave request quickly.",
      icon: <FiFileText />,
      link: "/student/apply-leave",
    },
    {
      title: "Leave History",
      description: "Track your past leave requests.",
      icon: <FiClock />,
      link: "/student/leave-history",
    },
    {
      title: "QR Pass",
      description: "Access your hostel verification pass.",
      icon: <FiCreditCard />,
      link: "/student/qr-pass",
    },
    {
      title: "Profile",
      description: "View and edit your account details.",
      icon: <FiUser />,
      link: "/student/profile",
    },
  ];

  if (loading) {
    return (
      <div className="student-dashboard">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="student-dashboard">
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-badge">Student Portal</span>
          <h1>
            Welcome Back, {studentName} <span aria-label="wave">👋</span>
          </h1>
          <p>Manage your hostel leave requests efficiently.</p>

          <div className="hero-actions">
            <Link to="/student/apply-leave" className="primary-btn">
              Apply Leave
            </Link>
            <Link to="/student/qr-pass" className="secondary-btn">
              View QR Pass
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={studentDashboardIllustration}
            alt="Student dashboard illustration"
            className="hero-image"
          />
        </div>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Pending Leaves"
          value={dashboard?.pendingLeaves || 0}
          subtitle="Waiting for approval"
          icon={<FiClock />}
          color="blue"
        />

        <StatCard
          title="Approved Leaves"
          value={dashboard?.approvedLeaves || 0}
          subtitle="This Semester"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="Rejected Leaves"
          value={dashboard?.rejectedLeaves || 0}
          subtitle="Needs review"
          icon={<FiXCircle />}
          color="red"
        />

        <StatCard
          title="QR Pass"
          value={
            dashboard?.latestOutpass
              ? dashboard.latestOutpass.status
              : "Inactive"
          }
          subtitle="Ready to scan"
          icon={<FiCreditCard />}
          color="orange"
        />
      </section>

      <div className="dashboard-grid">
        <section className="panel activity-panel">
          <div className="panel-heading">
            <h2>Recent Activity</h2>
            <span>Live updates</span>
          </div>

          <div className="timeline">
            {activities.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-icon">{item.icon}</div>
                <div className="timeline-body">
                  <div className="timeline-top">
                    <h3>{item.day}</h3>
                    <span>{item.title}</span>
                  </div>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel actions-panel">
          <div className="panel-heading">
            <h2>Quick Actions</h2>
            <span>Fast access</span>
          </div>

          <div className="action-cards">
            {actions.map((action, index) => (
              <Link to={action.link} className="action-card" key={index}>
                <div className="action-icon">{action.icon}</div>
                <div className="action-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default StudentDashboard;