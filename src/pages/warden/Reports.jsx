import "./Reports.css";
import {
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiBarChart2,
  FiTrendingUp,
} from "react-icons/fi";

function Reports() {

  const monthlyData = [
    { month: "Jan", leaves: 45 },
    { month: "Feb", leaves: 38 },
    { month: "Mar", leaves: 60 },
    { month: "Apr", leaves: 30 },
    { month: "May", leaves: 72 },
    { month: "Jun", leaves: 55 },
  ];

  const departmentData = [
    { department: "Information Technology", requests: 62 },
    { department: "Computer Science", requests: 54 },
    { department: "Electronics & Communication", requests: 41 },
    { department: "Mechanical", requests: 28 },
    { department: "Civil", requests: 19 },
  ];

  return (
    <div className="reports-page">

      <div className="reports-header">

        <span className="page-badge">
          Analytics Dashboard
        </span>

        <h1>
          Hostel Reports & Analytics 📊
        </h1>

        <p>
          View hostel statistics, leave trends and department-wise reports.
        </p>

      </div>


      {/* Statistics */}

      <div className="stats-grid">

        <div className="stat-card">

          <FiUsers className="stat-icon" />

          <h2>520</h2>

          <p>Total Students</p>

        </div>

        <div className="stat-card">

          <FiClock className="stat-icon" />

          <h2>18</h2>

          <p>Pending Requests</p>

        </div>

        <div className="stat-card">

          <FiCheckCircle className="stat-icon" />

          <h2>245</h2>

          <p>Approved Leaves</p>

        </div>

        <div className="stat-card">

          <FiXCircle className="stat-icon" />

          <h2>12</h2>

          <p>Rejected Leaves</p>

        </div>

      </div>


      <div className="report-grid">

        {/* Monthly Trend */}

        <div className="report-card">

          <div className="card-title">

            <FiTrendingUp />

            <h2>Monthly Leave Requests</h2>

          </div>

          <div className="month-list">

            {monthlyData.map((item, index) => (

              <div
                key={index}
                className="month-item"
              >

                <span>{item.month}</span>

                <div className="progress">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${item.leaves}%`,
                    }}
                  />

                </div>

                <strong>{item.leaves}</strong>

              </div>

            ))}

          </div>

        </div>


        {/* Department Report */}

        <div className="report-card">

          <div className="card-title">

            <FiBarChart2 />

            <h2>Department-wise Requests</h2>

          </div>

          <div className="department-list">

            {departmentData.map((item, index) => (

              <div
                key={index}
                className="department-item"
              >

                <div>

                  <h3>{item.department}</h3>

                  <small>
                    Leave Requests
                  </small>

                </div>

                <span>
                  {item.requests}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;