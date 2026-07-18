const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Student = require("../models/Student");
const Warden = require("../models/Warden");

// =======================
// Register Student
// =======================
exports.registerStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      rollNumber,
      collegeName,
      domain,
      department,
      year,
      hostelName,
      roomNumber,
    } = req.body;

    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already exists",
      });
    }

    // Convert Year String -> Number
    const yearMap = {
      I: 1,
      II: 2,
      III: 3,
      IV: 4,
    };

    const yearNumber = yearMap[year];

    if (!yearNumber) {
      return res.status(400).json({
        message: "Invalid year. Use I, II, III or IV.",
      });
    }

    // Find matching warden
    const warden = await Warden.findOne({
      collegeName,
      domain,
      yearsHandled: yearNumber,
    });

    if (!warden) {
      return res.status(404).json({
        message:
          "No warden assigned for your college, domain and year.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      name,
      email,
      password: hashedPassword,
      rollNumber,
      collegeName,
      domain,
      department,
      year,
      hostelName,
      roomNumber,
      wardenId: warden._id,
    });

    res.status(201).json({
      message: "Student registered successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Register Warden
// =======================
exports.registerWarden = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      collegeName,
      domain,
      yearsHandled,
    } = req.body;

    const existingWarden = await Warden.findOne({ email });

    if (existingWarden) {
      return res.status(400).json({
        message: "Warden already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const warden = await Warden.create({
      name,
      email,
      password: hashedPassword,
      collegeName,
      domain,
      yearsHandled: Number(yearsHandled),
    });

    res.status(201).json({
      message: "Warden registered successfully",
      warden,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Login Student / Warden
// =======================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await Student.findOne({ email });
    let role = "student";

    if (!user) {
      user = await Warden.findOne({ email });
      role = "warden";
    }

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      role,
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};