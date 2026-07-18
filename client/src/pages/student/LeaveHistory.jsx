import "./LeaveHistory.css";
import { useEffect, useState } from "react";
import api from "../../services/api";

function LeaveHistory() {
  const [leaveData, setLeaveData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLeave, setSelectedLeave] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get("/leaves/my-leaves");

      const formatted = res.data.leaves.map((leave) => {
        const from = new Date(leave.fromDate);
        const to = new Date(leave.toDate);

        const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;

        return {
          id: leave._id,
          type: leave.leaveType || "-",
          destination: leave.destination || "-",
          from: from.toLocaleDateString(),
          to: to.toLocaleDateString(),
          days,
          status: leave.status,
          reason: leave.reason,
          parentName: leave.parentName || "-",
          parent: leave.parentPhone || "-",
          remarks: leave.wardenComment || "-",
        };
      });

      setLeaveData(formatted);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLeaves = leaveData.filter((leave) => {
    const matchesSearch =
      leave.destination.toLowerCase().includes(search.toLowerCase()) ||
      leave.type.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || leave.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="leave-history-page">

      <div className="page-header">
        <h1>Leave History</h1>
        <p>View all your submitted leave requests.</p>
      </div>

      <div className="history-controls">

        <input
          type="text"
          placeholder="Search by Leave Type or Destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

      </div>

      <div className="table-card">

        <table>

          <thead>

            <tr>
              <th>Leave Type</th>
              <th>Destination</th>
              <th>From</th>
              <th>To</th>
              <th>Days</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  Loading...
                </td>
              </tr>
            ) : filteredLeaves.length > 0 ? (
              filteredLeaves.map((leave) => (

                <tr key={leave.id}>

                  <td>{leave.type}</td>

                  <td>{leave.destination}</td>

                  <td>{leave.from}</td>

                  <td>{leave.to}</td>

                  <td>{leave.days}</td>

                  <td>
                    <span
                      className={`status ${leave.status.toLowerCase()}`}
                    >
                      {leave.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className="view-btn"
                      onClick={() => setSelectedLeave(leave)}
                    >
                      View
                    </button>

                  </td>

                </tr>

              ))
            ) : (

              <tr>

                <td colSpan="7" className="empty-state">

                  <h3>No Leave Requests Yet</h3>

                  <p>
                    You haven't applied for any leave.
                  </p>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {selectedLeave && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedLeave(null)}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>Leave Details</h2>

            <div className="modal-content">
              <p>
                <strong>Leave Type :</strong> {selectedLeave.type}
              </p>

              <p>
                <strong>Destination :</strong> {selectedLeave.destination}
              </p>

              <p>
                <strong>From Date :</strong> {selectedLeave.from}
              </p>

              <p>
                <strong>To Date :</strong> {selectedLeave.to}
              </p>

              <p>
                <strong>Total Days :</strong> {selectedLeave.days}
              </p>

              <p>
                <strong>Reason :</strong> {selectedLeave.reason}
              </p>

              <p>
                <strong>Parent Name :</strong> {selectedLeave.parentName}
              </p>

              <p>
                <strong>Parent Contact :</strong> {selectedLeave.parent}
              </p>

              <p>
                <strong>Status :</strong>

                <span
                  className={`status ${selectedLeave.status.toLowerCase()}`}
                  style={{ marginLeft: "10px" }}
                >
                  {selectedLeave.status}
                </span>
              </p>

              <p>
                <strong>Warden Remarks :</strong> {selectedLeave.remarks}
              </p>
            </div>

            <button
              className="close-btn"
              onClick={() => setSelectedLeave(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default LeaveHistory;