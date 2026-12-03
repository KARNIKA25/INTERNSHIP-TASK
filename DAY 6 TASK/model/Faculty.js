const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema(
  {
    name: 
    {
      type: String, 
      required: true, 
      trim: true
    },
    age: 
    {
      type: Number, 
      required: true,
      min: 0 
    },
    email: 
    {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phoneNumber: 
    { 
      type: String,
      required: true, 
      trim: true 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faculty", facultySchema);
