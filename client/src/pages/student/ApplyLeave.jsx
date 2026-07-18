import "./ApplyLeave.css";
import { useEffect, useState } from "react";
import api from "../../services/api";

function ApplyLeave() {
  const initialData = {
    studentName: "",
    registerNumber: "",
    department: "",
    year: "",
    hostelBlock: "",
    roomNumber: "",

    leaveType: "",
    destination: "",
    fromDate: "",
    toDate: "",
    outTime: "",
    returnTime: "",

    parentName: "",
    parentPhone: "",
    emergencyPhone: "",

    reason: "",
    proof: null,
    declaration: false,
  };

  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setFormData((prev) => ({
        ...prev,
        studentName: user.name,
        registerNumber: user.rollNumber,
        department: user.department,
        year: user.year,
        hostelBlock: user.hostelName,
        roomNumber: user.roomNumber,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value,
    }));
  };

  const calculateDays = () => {
    if (!formData.fromDate || !formData.toDate) return 0;

    const from = new Date(formData.fromDate);
    const to = new Date(formData.toDate);

    const diff = Math.ceil(
      (to - from) / (1000 * 60 * 60 * 24)
    );

    return diff >= 0 ? diff + 1 : 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
     await api.post("/leaves/apply", {
  leaveType: formData.leaveType,
  destination: formData.destination,
  reason: formData.reason,

  fromDate: formData.fromDate,
  toDate: formData.toDate,

  outTime: formData.outTime,
  returnTime: formData.returnTime,

  parentName: formData.parentName,
  parentPhone: formData.parentPhone,
  emergencyPhone: formData.emergencyPhone,

  proof: formData.proof ? formData.proof.name : "",
});

      alert("Leave Applied Successfully");

      handleReset();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to Apply Leave");
    }
  };

  const handleReset = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    setFormData({
      studentName: user.name,
      registerNumber: user.rollNumber,
      department: user.department,
      year: user.year,
      hostelBlock: user.hostelName,
      roomNumber: user.roomNumber,

      leaveType: "",
      destination: "",
      fromDate: "",
      toDate: "",
      outTime: "",
      returnTime: "",

      parentName: "",
      parentPhone: "",
      emergencyPhone: "",

      reason: "",
      proof: null,
      declaration: false,
    });
  };

  return (
    <div className="apply-leave-page">

      <div className="page-header">
        <h1>Apply Leave</h1>
        <p>Submit your hostel leave request.</p>
      </div>

      <div className="leave-container">

        {/* LEFT SIDE */}

        <form className="leave-form" onSubmit={handleSubmit}>

          {/* Student Information */}

          <div className="form-card">

            <h2>Student Information</h2>

            <div className="grid">

              <div className="form-group">
                <label>Student Name</label>
                <input value={formData.studentName} readOnly />
              </div>

              <div className="form-group">
                <label>Register Number</label>
                <input value={formData.registerNumber} readOnly />
              </div>

              <div className="form-group">
                <label>Department</label>
                <input value={formData.department} readOnly />
              </div>

              <div className="form-group">
                <label>Year</label>
                <input value={formData.year} readOnly />
              </div>

              <div className="form-group">
                <label>Hostel Block</label>
                <input value={formData.hostelBlock} readOnly />
              </div>

              <div className="form-group">
                <label>Room Number</label>
                <input value={formData.roomNumber} readOnly />
              </div>

            </div>

          </div>

          {/* Leave Details */}

          <div className="form-card">

            <h2>Leave Details</h2>

            <div className="grid">

              <div className="form-group">

                <label>Leave Type</label>

                <select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                >
                  <option value="">Select Leave Type</option>
                  <option value="Home Leave">Home Leave</option>
                  <option value="Medical Leave">Medical Leave</option>
                  <option value="Emergency Leave">Emergency Leave</option>
                  <option value="Permission">Permission</option>
                </select>

              </div>

              <div className="form-group">

                <label>Destination</label>

                <input
                  type="text"
                  name="destination"
                  placeholder="Enter destination"
                  value={formData.destination}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>From Date</label>

                <input
                  type="date"
                  name="fromDate"
                  value={formData.fromDate}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>To Date</label>

                <input
                  type="date"
                  name="toDate"
                  value={formData.toDate}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>Out Time</label>

                <input
                  type="time"
                  name="outTime"
                  value={formData.outTime}
                  onChange={handleChange}
                />

              </div>

              <div className="form-group">

                <label>Expected Return Time</label>

                <input
                  type="time"
                  name="returnTime"
                  value={formData.returnTime}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>
                    {/* Contact Details */}

          <div className="form-card">

            <h2>Contact Details</h2>

            <div className="grid">

              <div className="form-group">
                <label>Parent Name</label>

                <input
                  type="text"
                  name="parentName"
                  placeholder="Enter Parent Name"
                  value={formData.parentName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Parent Mobile Number</label>

                <input
                  type="tel"
                  name="parentPhone"
                  placeholder="Enter Mobile Number"
                  value={formData.parentPhone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact</label>

                <input
                  type="tel"
                  name="emergencyPhone"
                  placeholder="Enter Emergency Contact"
                  value={formData.emergencyPhone}
                  onChange={handleChange}
                />
              </div>

            </div>

          </div>

          {/* Leave Reason */}

          <div className="form-card">

            <h2>Leave Reason</h2>

            <div className="form-group">

              <label>Reason</label>

              <textarea
                name="reason"
                rows="6"
                placeholder="Explain your leave reason..."
                value={formData.reason}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* Attachment */}

          <div className="form-card">

            <h2>Supporting Document</h2>

            <div className="form-group">

              <label>Upload Proof (Optional)</label>

              <input
                type="file"
                name="proof"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleChange}
              />

            </div>

          </div>

          {/* Declaration */}

          <div className="form-card">

            <label className="checkbox-container">

              <input
                type="checkbox"
                name="declaration"
                checked={formData.declaration}
                onChange={handleChange}
              />

              <span>
                I confirm that the above information is correct.
              </span>

            </label>

          </div>

          {/* Buttons */}

          <div className="button-group">

            <button
              type="submit"
              className="submit-btn"
            >
              Submit Leave
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>

          </div>

        </form>

        {/* RIGHT SIDE */}

        <div className="summary-card">

          <h2>Leave Summary</h2>

          <div className="summary-item">
            <span>Leave Type</span>
            <strong>{formData.leaveType || "-"}</strong>
          </div>

          <div className="summary-item">
            <span>Destination</span>
            <strong>{formData.destination || "-"}</strong>
          </div>

          <div className="summary-item">
            <span>Total Days</span>
            <strong>{calculateDays()}</strong>
          </div>

          <div className="summary-item">
            <span>Parent Contact</span>
            <strong>{formData.parentPhone || "-"}</strong>
          </div>

          <div className="summary-item">
            <span>Status</span>
            <strong>Draft</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ApplyLeave;