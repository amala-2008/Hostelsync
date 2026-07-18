import "./Profile.css";
import { useState } from "react";

function Profile() {

  const [profileImage, setProfileImage] = useState("/student.webp");

  const [editMode, setEditMode] = useState(false);


  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if(file){
      setProfileImage(URL.createObjectURL(file));
    }

  };


  return (

    <div className="profile-page">


      <div className="page-header">

        <h1>My Profile</h1>

        <p>Manage your personal information</p>

      </div>



      <div className="profile-card">


        <div className="profile-top">


          <div className="image-upload">


            <img
              src={profileImage}
              alt="Student"
              className="profile-image"
            />


            <label className="upload-btn">

              Change Photo

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />

            </label>


          </div>




          <div>

            <h2>Amala Dinusha</h2>

            <p>B.Tech Information Technology</p>

            <span>II Year Student</span>

          </div>


        </div>




        <div className="details-grid">


          <div className="detail-box">

            <label>Name</label>

            {
              editMode ?
              <input value="Amala Dinusha" readOnly />
              :
              <strong>Amala Dinusha</strong>
            }

          </div>



          <div className="detail-box">

            <label>Register Number</label>

            {
              editMode ?
              <input value="23IT001" readOnly />
              :
              <strong>23IT001</strong>
            }

          </div>




          <div className="detail-box">

            <label>Department</label>

            {
              editMode ?
              <input value="B.Tech Information Technology" readOnly />
              :
              <strong>B.Tech Information Technology</strong>
            }

          </div>




          <div className="detail-box">

            <label>Hostel Block</label>

            {
              editMode ?
              <input value="A Block" readOnly />
              :
              <strong>A Block</strong>
            }

          </div>




          <div className="detail-box">

            <label>Room Number</label>

            {
              editMode ?
              <input value="101" readOnly />
              :
              <strong>101</strong>
            }

          </div>




          <div className="detail-box">

            <label>Email</label>

            {
              editMode ?
              <input value="amala@gmail.com" readOnly />
              :
              <strong>amala@gmail.com</strong>
            }

          </div>



        </div>




        <button
          className="edit-btn"
          onClick={()=>setEditMode(!editMode)}
        >

          {
            editMode ? "Save Profile" : "Edit Profile"
          }

        </button>



      </div>


    </div>

  );

}


export default Profile;