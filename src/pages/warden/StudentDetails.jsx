import "./StudentDetails.css";
import { useState } from "react";
import {
  FiSearch,
  FiEye,
  FiPhone,
  FiMail,
} from "react-icons/fi";

function StudentDetails() {
  const [search, setSearch] = useState("");

  const students = [
    {
      id: 1,
      name: "Amala Dinusha",
      regNo: "23IT001",
      department: "B.Tech Information Technology",
      year: "II Year",
      room: "A-101",
      phone: "+91 9876543210",
      email: "amala@gmail.com",
      status: "In Hostel",
    },
    {
      id: 2,
      name: "Rahul Kumar",
      regNo: "23CSE014",
      department: "B.E Computer Science",
      year: "II Year",
      room: "B-204",
      phone: "+91 9123456780",
      email: "rahul@gmail.com",
      status: "On Leave",
    },
    {
      id: 3,
      name: "Priya S",
      regNo: "23ECE022",
      department: "B.E Electronics",
      year: "III Year",
      room: "C-109",
      phone: "+91 9988776655",
      email: "priya@gmail.com",
      status: "In Hostel",
    },
  ];

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.regNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="student-details">

      <div className="student-header">

        <div>
          <h1>Student Details 👨‍🎓</h1>
          <p>View and manage hostel students.</p>
        </div>

      </div>

      <div className="student-search">

        <FiSearch />

        <input
          type="text"
          placeholder="Search by name or register number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="student-table">

        <table>

          <thead>

            <tr>
              <th>Name</th>
              <th>Register No</th>
              <th>Department</th>
              <th>Room</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {filteredStudents.map((student) => (

              <tr key={student.id}>

                <td>
                  <strong>{student.name}</strong>
                  <br />
                  <small>{student.year}</small>
                </td>

                <td>{student.regNo}</td>

                <td>{student.department}</td>

                <td>{student.room}</td>

                <td>
                  <span
                    className={
                      student.status === "In Hostel"
                        ? "status in-hostel"
                        : "status on-leave"
                    }
                  >
                    {student.status}
                  </span>
                </td>

                <td>

                  <button className="view-btn">
                    <FiEye /> View
                  </button>

                  <button className="contact-btn">
                    <FiPhone />
                  </button>

                  <button className="contact-btn">
                    <FiMail />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentDetails;