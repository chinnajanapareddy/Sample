const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    rollNumber: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    profilePhoto: { type: String, default: '' },
    attendance: { type: Number, default: 0 },
    subjects: {
      math: Number,
      physics: Number,
      chemistry: Number,
      english: Number,
      programming: Number,
      electronics: Number
    },
    performanceCategory: {
      type: String,
      enum: ['Excellent', 'Average', 'Weak'],
      default: 'Average'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
