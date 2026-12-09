
const mongoose = require("mongoose");

const interviewSessionSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      unique: true
    },

    title: {
      type: String,
      default: "Coding Interview"
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],

    status: {
      type: String,
      enum: ["scheduled", "active", "ended"],
      default: "scheduled"
    },

    startedAt: Date,
    endedAt: Date,

    recording: {
      url: {
        type: String,
        default: null
      },
      duration: {
        type: Number,
        default: 0
      },
      uploadedAt: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "InterviewSession",
  interviewSessionSchema
);
