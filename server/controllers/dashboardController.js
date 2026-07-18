const Leave = require("../models/Leave");
const Student = require("../models/Student");
const Outpass = require("../models/Outpass");

// ======================================
// Student Dashboard
// ======================================
exports.getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.id;

    const [
      totalLeaves,
      pendingLeaves,
      approvedLeaves,
      rejectedLeaves,
      latestOutpass,
    ] = await Promise.all([
      Leave.countDocuments({ studentId }),
      Leave.countDocuments({ studentId, status: "Pending" }),
      Leave.countDocuments({ studentId, status: "Approved" }),
      Leave.countDocuments({ studentId, status: "Rejected" }),
      Outpass.findOne({ studentId })
        .sort({ createdAt: -1 })
        .populate("leaveId", "reason fromDate toDate status"),
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalLeaves,
        pendingLeaves,
        approvedLeaves,
        rejectedLeaves,
        latestOutpass,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Warden Dashboard
// ======================================
exports.getWardenDashboard = async (req, res) => {
  try {
    const wardenId = req.user.id;

    // Students assigned to this warden
    const students = await Student.find({ wardenId }).select("_id");

    const studentIds = students.map((student) => student._id);

    const [
      totalStudents,
      pendingLeaves,
      approvedLeaves,
      rejectedLeaves,
      activeOutpasses,
      recentRequests,
    ] = await Promise.all([
      Student.countDocuments({ wardenId }),

      Leave.countDocuments({
        studentId: { $in: studentIds },
        status: "Pending",
      }),

      Leave.countDocuments({
        studentId: { $in: studentIds },
        status: "Approved",
      }),

      Leave.countDocuments({
        studentId: { $in: studentIds },
        status: "Rejected",
      }),

      Outpass.countDocuments({
        studentId: { $in: studentIds },
        status: "Active",
      }),

      Leave.find({
        studentId: { $in: studentIds },
      })
        .populate(
          "studentId",
          "name rollNumber department year roomNumber"
        )
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalStudents,
        pendingLeaves,
        approvedLeaves,
        rejectedLeaves,
        activeOutpasses,
        recentRequests,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};