const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    collegeName: {
      type: String,
      required: true,
      trim: true,
    },

    domain: {
      type: String,
      required: true,
      enum: [
        "Engineering",
        "Arts & Science",
        "Polytechnic",
        "Nursing",
        "Medical",
        "Dental",
        "Pharmacy",
        "Agriculture",
        "Law",
        "Management",
        "Commerce",
        "Education",
        "Architecture",
        "Computer Applications",
        "Hotel Management",
        "Allied Health Sciences",
        "Physiotherapy",
        "Veterinary",
        "Aviation",
        "Fashion Technology",
        "Fine Arts",
        "Other",
      ],
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    year: {
      type: String,
      required: true,
      enum: ["I", "II", "III", "IV"],
    },

    hostelName: {
      type: String,
      required: true,
      trim: true,
    },

    roomNumber: {
      type: String,
      required: true,
      trim: true,
    },

    wardenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warden",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Student ||
  mongoose.model("Student", studentSchema);