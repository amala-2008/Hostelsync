const Outpass = require("../models/Outpass");
const Student = require("../models/Student");

const crypto = require("crypto");
// ======================================
// Student View Own Outpass
// ======================================
exports.getMyOutpass = async (req, res) => {

  try {

    const studentId = req.user.id;

    const outpasses = await Outpass.find({
      studentId
    })
      .populate(
        "leaveId",
        "reason fromDate toDate status wardenComment"
      )
      .sort({
        createdAt: -1
      });

    res.status(200).json({
      success: true,
      total: outpasses.length,
      outpasses
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// ======================================
// Warden View Students Outpasses
// ======================================
exports.getAssignedOutpasses = async (req, res) => {

  try {

    const students = await Student.find({
      wardenId: req.user.id
    }).select("_id");

    const studentIds = students.map(student => student._id);

    const outpasses = await Outpass.find({
      studentId: {
        $in: studentIds
      }
    })
      .populate(
        "studentId",
        "name email rollNumber department year collegeName hostelName roomNumber"
      )
      .populate(
        "leaveId",
        "reason fromDate toDate status"
      )
      .sort({
        createdAt: -1
      });

    res.status(200).json({
      success: true,
      total: outpasses.length,
      outpasses
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// ======================================
// Get Single Outpass
// ======================================
exports.getOutpassById = async (req, res) => {

  try {

    const outpass = await Outpass.findById(req.params.id)
      .populate(
        "studentId",
        "name email rollNumber department year collegeName hostelName roomNumber"
      )
      .populate(
        "leaveId"
      );

    if (!outpass) {

      return res.status(404).json({
        success: false,
        message: "Outpass not found"
      });

    }

    res.status(200).json({
      success: true,
      outpass
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
// ======================================
// Generate Outpass QR Token
// ======================================
exports.generateOutpassQR = async (req, res) => {

  try {

    const outpassId = req.params.id;

    const outpass = await Outpass.findById(outpassId);

    if (!outpass) {
      return res.status(404).json({
        success: false,
        message: "Outpass not found"
      });
    }


    const token = crypto
      .randomBytes(32)
      .toString("hex");


    outpass.qrToken = token;
    outpass.qrGeneratedAt = new Date();

    await outpass.save();


    res.status(200).json({
      success: true,
      message: "QR token generated successfully",
      qrData: {
        token: outpass.qrToken,
        outpassId: outpass._id
      }
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};