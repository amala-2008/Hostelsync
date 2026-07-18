const mongoose = require("mongoose");

const academicCalendarSchema = new mongoose.Schema(
  {
    collegeName: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    type: {
      type: String,
      enum: ["Holiday", "Exam", "Working Day", "Event"],
      required: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.AcademicCalendar ||
  mongoose.model("AcademicCalendar", academicCalendarSchema);