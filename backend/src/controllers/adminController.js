const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Student = require('../models/Student');

const createFaculty = async (req, res) => {
  const { name, identifier, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const faculty = await User.create({ name, identifier, password: hashed, role: 'faculty' });
  res.status(201).json(faculty);
};

const listFaculty = async (_req, res) => {
  const faculty = await User.find({ role: 'faculty' }).select('-password');
  res.json(faculty);
};

const analytics = async (_req, res) => {
  const students = await Student.find();
  const total = students.length || 1;
  const passCount = students.filter((s) => Object.values(s.subjects || {}).every((score) => score >= 35)).length;

  const failureBySubject = ['math', 'physics', 'chemistry', 'english', 'programming', 'electronics'].map((subject) => ({
    subject,
    failures: students.filter((s) => (s.subjects?.[subject] ?? 0) < 35).length
  }));

  const attendanceAverage =
    students.reduce((sum, student) => sum + (student.attendance || 0), 0) / total;

  res.json({
    passPercentage: Number(((passCount / total) * 100).toFixed(2)),
    failureBySubject,
    attendanceAverage: Number(attendanceAverage.toFixed(2)),
    totalStudents: students.length
  });
};

module.exports = { createFaculty, listFaculty, analytics };
