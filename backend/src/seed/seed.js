require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Student = require('../models/Student');
const { getCategory } = require('../utils/performance');

(async () => {
  await connectDB();
  await User.deleteMany({});
  await Student.deleteMany({});

  const hashed = await bcrypt.hash('password123', 10);
  await User.insertMany([
    { name: 'Admin One', identifier: 'admin01', password: hashed, role: 'admin' },
    { name: 'Faculty One', identifier: 'FAC1001', password: hashed, role: 'faculty' },
    { name: 'Student One', identifier: '2024CS001', password: hashed, role: 'student' }
  ]);

  const subjects = { math: 82, physics: 44, chemistry: 65, english: 73, programming: 90, electronics: 33 };
  await Student.create({
    rollNumber: '2024CS001',
    name: 'Student One',
    attendance: 71,
    subjects,
    performanceCategory: getCategory(subjects)
  });

  console.log('Seed complete');
  process.exit(0);
})();
