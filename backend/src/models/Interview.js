const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobApplicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JobApplication',
      required: true,
    },
    date: {
      type: Date,
      required: [true, 'Please provide an interview date'],
    },
    time: {
      type: String,
      required: [true, 'Please provide an interview time'],
    },
    mode: {
      type: String,
      enum: ['Online', 'Offline'],
      required: true,
    },
    locationOrLink: {
      type: String,
      required: [true, 'Please provide a location or meeting link'],
    },
    reminderOffsets: {
      type: [Number],
      default: [1440, 120], // 24 hours and 2 hours in minutes
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Interview', interviewSchema);
