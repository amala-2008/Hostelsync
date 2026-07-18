import "./Announcements.css";
import { useState } from "react";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSearch,
  FiCalendar,
} from "react-icons/fi";

function Announcements() {

  const [search, setSearch] = useState("");

  const announcements = [
    {
      id: 1,
      title: "Hostel Maintenance Notice",
      message:
        "Water supply will be unavailable tomorrow from 10 AM to 2 PM.",
      category: "Hostel Rules",
      date: "13 July 2026",
      status: "Published",
    },
    {
      id: 2,
      title: "Semester Exam Schedule",
      message:
        "Students are requested to check the updated exam timetable.",
      category: "General Notice",
      date: "10 July 2026",
      status: "Published",
    },
    {
      id: 3,
      title: "Leave Guidelines Updated",
      message:
        "New leave approval rules have been added for students.",
      category: "Leave Related",
      date: "05 July 2026",
      status: "Published",
    },
  ];


  const filteredAnnouncements = announcements.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="announcements-page">


      {/* Header */}

      <div className="announcement-header">

        <div>

          <span className="page-badge">
            Warden Portal
          </span>

          <h1>
            Manage Announcements 📢
          </h1>

          <p>
            Send important updates and notifications
            to hostel students.
          </p>

        </div>


        <button className="create-btn">

          <FiPlus />

          Create Announcement

        </button>


      </div>



      {/* Search */}

      <div className="announcement-tools">

        <div className="search-box">

          <FiSearch />

          <input
            type="text"
            placeholder="Search announcements..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>


      </div>



      {/* Announcement Cards */}

      <div className="announcement-grid">


        {
          filteredAnnouncements.map((item)=>(
            
            <div
              className="announcement-card"
              key={item.id}
            >


              <div className="card-top">

                <span className="category">

                  {item.category}

                </span>


                <span className="status">

                  {item.status}

                </span>

              </div>



              <h2>
                {item.title}
              </h2>


              <p>
                {item.message}
              </p>



              <div className="announcement-date">

                <FiCalendar />

                {item.date}

              </div>



              <div className="card-actions">

                <button className="edit-btn">

                  <FiEdit />

                  Edit

                </button>


                <button className="delete-btn">

                  <FiTrash2 />

                  Delete

                </button>


              </div>


            </div>

          ))
        }


      </div>


    </div>
  );
}

export default Announcements;