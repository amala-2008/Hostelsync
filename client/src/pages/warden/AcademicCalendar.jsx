import "./AcademicCalendar.css";
import { useState } from "react";
import {
  FiUpload,
  FiFileText,
  FiDownload,
  FiTrash2,
} from "react-icons/fi";

function AcademicCalendar() {

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (file) {
      setSelectedFile(file);
    }

  };

  return (

    <div className="calendar-page">

      <div className="calendar-header">

        <div>

          <h1>Academic Calendar</h1>

          <p>

            Upload the latest academic calendar PDF for
            AI leave suggestion and student reference.

          </p>

        </div>

      </div>

      <div className="upload-card">

        <div className="upload-icon">

          <FiUpload />

        </div>

        <h2>Upload Academic Calendar</h2>

        <p>

          Supported format :
          <strong> PDF</strong>

        </p>

        <label className="upload-btn">

          Choose PDF

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
          />

        </label>
        {selectedFile && (

          <div className="file-preview">

            <div className="file-info">

              <FiFileText className="file-icon" />

              <div>

                <h3>{selectedFile.name}</h3>

                <p>
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>

              </div>

            </div>

            <div className="file-actions">

              <button className="download-btn">

                <FiDownload />

                Download

              </button>

              <button
                className="replace-btn"
                onClick={() =>
                  document
                    .getElementById("calendar-upload")
                    ?.click()
                }
              >

                <FiUpload />

                Replace

              </button>

              <button
                className="delete-btn"
                onClick={() => setSelectedFile(null)}
              >

                <FiTrash2 />

                Remove

              </button>

            </div>

          </div>

        )}

        <input
          id="calendar-upload"
          type="file"
          accept=".pdf"
          hidden
          onChange={handleFileChange}
        />

      </div>

      <div className="calendar-note">

        <h2>How it works</h2>

        <div className="note-grid">

          <div className="note-card">

            <span>1️⃣</span>

            <h3>Upload PDF</h3>

            <p>
              Warden uploads the latest academic calendar.
            </p>

          </div>

          <div className="note-card">

            <span>2️⃣</span>

            <h3>AI Analysis</h3>

            <p>
              HostelSync analyzes holidays, exams and semester schedule.
            </p>

          </div>

          <div className="note-card">

            <span>3️⃣</span>

            <h3>Leave Suggestions</h3>

            <p>
              Students receive smart leave recommendations automatically.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default AcademicCalendar;