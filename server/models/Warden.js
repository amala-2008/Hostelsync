const mongoose = require("mongoose");

const wardenSchema = new mongoose.Schema(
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

    collegeName: {
      type: String,
      required: true,
      trim: true,
    },

    domain: {
      type: String,
      required: true,
      trim: true,
    },

    yearsHandled: {
      type: [Number],
      required: true,
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one year must be assigned.",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.models.Warden ||
  mongoose.model("Warden", wardenSchema);