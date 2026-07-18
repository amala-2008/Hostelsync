  import "./LeaveRequests.css";
import { useState } from "react";
import {
  FiSearch,
  FiEye,
  FiCheckCircle,
  FiXCircle,
  FiMessageSquare,
} from "react-icons/fi";

function LeaveRequests() {

  const [search, setSearch] = useState("");

  const requests = [
    {
      id: 1,
      name: "Amala Dinusha",
      registerNo: "23IT001",
      department: "Information Technology",
      from: "15 Jul 2026",
      to: "17 Jul 2026",
      reason: "Medical Leave",
      status: "Pending",
    },
    {
      id: 2,
      name: "Rahul Kumar",
      registerNo: "23CSE014",
      department: "Computer Science",
      from: "18 Jul 2026",
      to: "20 Jul 2026",
      reason: "Family Function",
      status: "Approved",
    },
    {
      id: 3,
      name: "Priya",
      registerNo: "23ECE021",
      department: "Electronics",
      from: "22 Jul 2026",
      to: "23 Jul 2026",
      reason: "Personal Work",
      status: "Pending",
    },
  ];

  const filteredRequests = requests.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.registerNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="leave-page">

      <div className="leave-header">

        <div>

          <h1>Leave Requests</h1>

          <p>
            Review and manage all student leave applications.
          </p>

        </div>

        <div className="search-box">

          <FiSearch />

          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="leave-table">

        <div className="table-head">

          <span>Student</span>

          <span>Department</span>

          <span>Leave Dates</span>

          <span>Status</span>

          <span>Actions</span>

        </div>     
       {filteredRequests.map((student) => (

          <div
            className="table-row"
            key={student.id}
          >

            <div className="student-info">

              <h3>{student.name}</h3>

              <p>{student.registerNo}</p>

            </div>

            <div>
              {student.department}
            </div>

            <div>

              <strong>{student.from}</strong>

              <br />

              <small>to {student.to}</small>

            </div>

            <div>

              <span
                className={`status ${student.status.toLowerCase()}`}
              >
                {student.status}
              </span>

            </div>

            <div className="action-buttons">

              <button
                className="view-btn"
                title="View Details"
              >
                <FiEye />
              </button>

              <button
                className="approve-btn"
                title="Approve"
              >
                <FiCheckCircle />
              </button>

              <button
                className="reject-btn"
                title="Reject"
              >
                <FiXCircle />
              </button>

              <button
                className="comment-btn"
                title="Add Comment"
              >
                <FiMessageSquare />
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default LeaveRequests;