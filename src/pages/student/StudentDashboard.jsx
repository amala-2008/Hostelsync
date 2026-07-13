import "./StudentDashboard.css";
import { Link } from "react-router-dom";
import {
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiCreditCard,
  FiFileText,
  FiBell,
  FiSend,
  FiUser,
  FiHome,
  FiShield,
} from "react-icons/fi";
import studentDashboardIllustration from "../../assets/illustrations/student-dashboard.jpg";
import StatCard from "../../components/dashboard/StatCard/StatCard";

function StudentDashboard() {
  const activities = [
    {
      day: "Today",
      title: "Leave Approved",
      detail: "Your recent leave request was approved by the warden.",
      icon: <FiCheckCircle />,
    },
    {
      day: "Yesterday",
      title: "Leave Submitted",
      detail: "Your leave application was successfully submitted.",
      icon: <FiSend />,
    },
    {
      day: "2 Days Ago",
      title: "QR Generated",
      detail: "Your latest hostel QR pass is ready for scanning.",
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

  return (
    <div className="student-dashboard">
      <section className="hero-card">
        <div className="hero-content">
          <span className="hero-badge">Student Portal</span>
          <h1>
            Welcome Back, Amala <span aria-label="wave">👋</span>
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
          value="02"
          subtitle="Waiting for approval"
          icon={<FiClock />}
          color="blue"
        />

        <StatCard
          title="Approved Leaves"
          value="08"
          subtitle="This Semester"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="Rejected Leaves"
          value="01"
          subtitle="Needs review"
          icon={<FiXCircle />}
          color="red"
        />

        <StatCard
          title="QR Pass"
          value="Active"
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