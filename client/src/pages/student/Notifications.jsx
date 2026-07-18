import "./Notifications.css";
import { useState } from "react";

function Notifications() {

  // Temporary sample data
  // Backend integration time-la API data replace pannuvom
  const initialNotifications = [
    {
      id: 1,
      title: "Leave Approved",
      message: "Your home leave request has been approved by warden.",
      category: "Leave",
      date: "12 July 2026",
      time: "10:30 AM",
      status: "unread",
    },
    {
      id: 2,
      title: "Leave Rejected",
      message: "Your emergency leave request has been rejected.",
      category: "Leave",
      date: "10 July 2026",
      time: "04:15 PM",
      status: "read",
    },
    {
      id: 3,
      title: "Hostel Announcement",
      message: "Hostel inspection will be conducted tomorrow.",
      category: "Announcement",
      date: "09 July 2026",
      time: "06:00 PM",
      status: "unread",
    },
    {
      id: 4,
      title: "Profile Updated",
      message: "Your hostel profile details were updated successfully.",
      category: "System",
      date: "08 July 2026",
      time: "11:20 AM",
      status: "read",
    },
  ];


  const [notifications, setNotifications] =
    useState(initialNotifications);


  const [search, setSearch] = useState("");


  const markAsRead = (id) => {

    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, status: "read" }
          : notification
      )
    );

  };


  const filteredNotifications =
    notifications.filter((notification) =>
      notification.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );


  return (

    <div className="notifications-page">


      <div className="page-header">

        <h1>Notifications</h1>

        <p>
          Stay updated with hostel activities and leave updates.
        </p>

      </div>



      <div className="notification-top">


        <input
          type="text"
          placeholder="Search notifications..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />


      </div>



      <div className="notification-list">


        {
          filteredNotifications.map((notification)=>(

            <div
              key={notification.id}
              className={
                notification.status === "unread"
                ? "notification-card unread"
                : "notification-card"
              }
            >


              <div className="notification-content">


                <div className="notification-title">

                  <h2>
                    {notification.title}
                  </h2>

                  <span className={`badge ${notification.category}`}>
                    {notification.category}
                  </span>

                </div>


                <p>
                  {notification.message}
                </p>


                <div className="notification-time">

                  📅 {notification.date}

                  <span>
                    ⏰ {notification.time}
                  </span>

                </div>


              </div>



              {
                notification.status === "unread" && (

                  <button
                    onClick={() => markAsRead(notification.id)}
                  >
                    Mark Read
                  </button>

                )
              }



            </div>

          ))
        }


      </div>


    </div>

  );

}


export default Notifications;