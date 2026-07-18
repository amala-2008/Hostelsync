const AcademicCalendar = require("../models/AcademicCalendar");

// ======================================
// Add Calendar Event
// ======================================
exports.addEvent = async (req, res) => {
  try {
    const {
      collegeName,
      title,
      date,
      type,
      description,
    } = req.body;

    if (!collegeName || !title || !date || !type) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const existingEvent = await AcademicCalendar.findOne({
      collegeName,
      title,
      date,
      type,
    });

    if (existingEvent) {
      return res.status(400).json({
        success: false,
        message: "Event already exists",
      });
    }

    const event = await AcademicCalendar.create({
      collegeName,
      title,
      date,
      type,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Academic calendar event added successfully",
      event,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ======================================
// Get All Events
// ======================================
exports.getAllEvents = async (req, res) => {

  try {

    const events = await AcademicCalendar.find()
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      total: events.length,
      events,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ======================================
// Get Events By College
// ======================================
exports.getCollegeEvents = async (req, res) => {

  try {

    const events = await AcademicCalendar.find({
      collegeName: req.params.collegeName,
    }).sort({
      date: 1,
    });

    res.status(200).json({
      success: true,
      total: events.length,
      events,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ======================================
// Delete Event
// ======================================
exports.deleteEvent = async (req, res) => {

  try {

    const event = await AcademicCalendar.findByIdAndDelete(
      req.params.id
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};