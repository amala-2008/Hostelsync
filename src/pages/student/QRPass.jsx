import "./QRPass.css";


function QRPass() {
  return (
    <div className="qr-page">

      <div className="page-header">
        <h1>QR Pass</h1>
        <p>Your approved hostel leave gate pass.</p>
      </div>

      <div className="qr-card">

        <div className="status approved">
          Approved
        </div>

        <div className="student-profile">

         <img
  src="/student.webp"
  alt="Student"
  className="student-image"
/>

          <h2>Amala Dinusha</h2>

          <p>B.Tech Information Technology</p>

          <span>Register No : 23IT001</span>

        </div>

        <div className="qr-section">

         <img
  src="/qr-code.jpg"
  alt="QR Code"
  className="qr-image"
/>

        </div>

        <div className="pass-details">

          <div className="detail">
            <span>Leave Type</span>
            <strong>Home Leave</strong>
          </div>

          <div className="detail">
            <span>Destination</span>
            <strong>Chennai</strong>
          </div>

          <div className="detail">
            <span>From</span>
            <strong>10 Jul 2026</strong>
          </div>

          <div className="detail">
            <span>To</span>
            <strong>12 Jul 2026</strong>
          </div>

          <div className="detail">
            <span>Total Days</span>
            <strong>3</strong>
          </div>

          <div className="detail">
            <span>Approved By</span>
            <strong>Hostel Warden</strong>
          </div>

        </div>

        <div className="button-group">

          <button className="download-btn">
            Download Pass
          </button>

          <button className="print-btn">
            Print
          </button>

        </div>

      </div>

    </div>
  );
}

export default QRPass;