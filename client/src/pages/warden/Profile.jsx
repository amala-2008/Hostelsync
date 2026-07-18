import "./Profile.css";
import { useState } from "react";
import {
  FiEdit,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiCamera,
} from "react-icons/fi";

import defaultAvatar from "../../assets/illustrations/default-avatar.webp";

function Profile() {
  const [profileImage, setProfileImage] = useState(defaultAvatar);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="warden-profile">

      <div className="profile-card">

        <div className="profile-image-section">

          <img
            src={profileImage}
            alt="Warden"
            className="profile-image"
          />

          <label
            htmlFor="profile-upload"
            className="change-photo-btn"
          >
            <FiCamera />
            Change Photo
          </label>

          <input
            id="profile-upload"
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />

        </div>

        <div className="profile-details">

          <h1>Mr. Rajesh Kumar</h1>

          <span className="designation">
            Chief Hostel Warden
          </span>

          <div className="details-grid">

            <div className="detail-card">

              <FiMail />

              <div>
                <h4>Email</h4>
                <p>warden@hostelsync.com</p>
              </div>

            </div>

            <div className="detail-card">

              <FiPhone />

              <div>
                <h4>Phone</h4>
                <p>+91 9876543210</p>
              </div>

            </div>

            <div className="detail-card">

              <FiMapPin />

              <div>
                <h4>Hostel Block</h4>
                <p>Block A</p>
              </div>

            </div>

            <div className="detail-card">

              <FiBriefcase />

              <div>
                <h4>Experience</h4>
                <p>8 Years</p>
              </div>

            </div>

          </div>

          <button className="edit-profile-btn">

            <FiEdit />

            Update Profile

          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;