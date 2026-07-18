const Leave = require("../models/Leave");
const Student = require("../models/Student");
const Outpass = require("../models/Outpass");
const crypto = require("crypto");
exports.applyLeave = async (req, res) => {
  try {
    const studentId = req.user.id;
    const {
      leaveType,
      destination,
      reason,
      fromDate,
      toDate,
      outTime,
      returnTime,
      parentName,
      parentPhone,
      emergencyPhone,
      proof,
    } = req.body;

    if (
      !leaveType ||
      !destination ||
      !reason ||
      !fromDate ||
      !toDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Leave type, destination, reason, from date and to date are required",
      });
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);

    if (isNaN(from) || isNaN(to)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format",
      });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const leave = await Leave.create({
      studentId,
      leaveType,
      destination,
      reason,
      fromDate: from,
      toDate: to,
      outTime,
      returnTime,
      parentName,
      parentPhone,
      emergencyPhone,
      proof,
    });

    res.status(201).json({
      success: true,
      message: "Leave applied successfully",
      leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getStudentLeaves = async (req, res) => {
  try {
    const studentId = req.user.id;

    const leaves = await Leave.find({ studentId }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate("studentId", "name rollNumber department year roomNumber").sort({ createdAt: -1 });

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {

    const { id } = req.params;
    const { status, wardenComment } = req.body;


    const leave = await Leave.findByIdAndUpdate(
      id,
      { 
        status, 
        wardenComment 
      },
      { new: true }
    );


    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave request not found"
      });
    }



    // ==============================
    // Create Outpass after Approval
    // ==============================

    if (status === "Approved" && !leave.outpassGenerated) {
      const qrToken = crypto.randomBytes(32).toString("hex");

      await Outpass.create({
        outpassNumber: "OUT-" + Date.now(),
        leaveId: leave._id,
        studentId: leave.studentId,
        wardenId: req.user.id,
        validFrom: leave.fromDate,
        validTo: leave.toDate,
        status: "Active",
        qrToken,
        qrGeneratedAt: new Date(),
      });

      leave = await Leave.findByIdAndUpdate(
        leave._id,
        {
          outpassGenerated: true,
        },
        { new: true }
      );
    }



    res.status(200).json({

      success: true,

      message: "Leave status updated",

      leave

    });


  } catch (error) {

    res.status(500).json({

      success:false,

      message:error.message

    });

  }
};