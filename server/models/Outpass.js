const mongoose = require("mongoose");

const outpassSchema = new mongoose.Schema(
  {
    outpassNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    leaveId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Leave",
      required: true,
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    wardenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warden",
      required: true,
    },

    validFrom: {
      type: Date,
      required: true,
    },

    validTo: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Active", "Expired"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Outpass ||
  mongoose.model("Outpass", outpassSchema);