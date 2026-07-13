const mongoose = require("mongoose");

const schoolSchema = new mongoose.Schema(
  {
    schoolId: {
      type: String,
      required: [true, "School ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
    },

    schoolName: {
      type: String,
      required: [true, "School Name is required"],
      trim: true,
    },

    principalName: {
      type: String,
      required: [true, "Principal Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "School Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone Number is required"],
      trim: true,
    },

    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    schoolType: {
      type: String,
      enum: ["Government", "Private", "Semi-Government"],
      default: "Government",
    },

    board: {
      type: String,
      enum: ["CBSE", "ICSE", "State Board", "IB"],
      default: "CBSE",
    },

    website: {
      type: String,
      default: "",
      trim: true,
    },

    logo: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("School", schoolSchema);