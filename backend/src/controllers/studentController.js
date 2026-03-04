const Student = require('../models/Student');
const { getCategory, weakSubjects } = require('../utils/performance');
const { getAnalysis } = require('../services/aiClient');

const myProfile = async (req, res) => {
  const student = await Student.findOne({ rollNumber: req.user.identifier });
  if (!student) return res.status(404).json({ message: 'Student not found' });

  const ai = await getAnalysis(student);
  return res.json({
    ...student.toObject(),
    weakSubjects: weakSubjects(student.subjects),
    attendanceWarning: student.attendance < 75,
    ai
  });
};

const upsertStudent = async (req, res) => {
  const payload = req.body;
  payload.performanceCategory = getCategory(payload.subjects);

  const student = await Student.findOneAndUpdate(
    { rollNumber: payload.rollNumber },
    payload,
    { upsert: true, new: true }
  );

  return res.json(student);
};

module.exports = { myProfile, upsertStudent };
