
const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    platform: {
      type: String,
      default: "LeetCode",
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Solved", "Attempting", "To Do"],
      default: "To Do",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Problem", problemSchema);
