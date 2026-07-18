const Student = require("../models/Student");

// Warden -> View only assigned students
exports.getMyStudents = async (req, res) => {

  try {

    const students = await Student.find({
      wardenId: req.user.id,
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(students);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};