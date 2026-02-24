const fs = require('fs');
const csv = require('csv-parser');
const PDFDocument = require('pdfkit');
const Student = require('../models/Student');
const { getCategory } = require('../utils/performance');

const searchStudents = async (req, res) => {
  const { rollNumber, minAttendance, maxAttendance, minMark, failedOnly } = req.query;
  const query = {};

  if (rollNumber) query.rollNumber = rollNumber;
  if (minAttendance || maxAttendance) {
    query.attendance = {};
    if (minAttendance) query.attendance.$gte = Number(minAttendance);
    if (maxAttendance) query.attendance.$lte = Number(maxAttendance);
  }

  const students = await Student.find(query);
  const filtered = students.filter((student) => {
    const marks = Object.values(student.subjects || {});
    const hasFailed = marks.some((m) => m < 35);
    if (minMark && marks.every((m) => m < Number(minMark))) return false;
    if (failedOnly === 'true' && !hasFailed) return false;
    return true;
  });

  res.json(filtered);
};

const deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
};

const exportPdf = async (req, res) => {
  const students = await Student.find();
  const doc = new PDFDocument();
  res.setHeader('Content-Disposition', 'attachment; filename=students-report.pdf');
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);
  doc.fontSize(18).text('EduBot AI Student Report', { underline: true });
  students.forEach((s) => {
    doc
      .moveDown(0.5)
      .fontSize(12)
      .text(`${s.rollNumber} | ${s.name} | Attendance: ${s.attendance}% | Category: ${s.performanceCategory}`);
  });
  doc.end();
};

const bulkUpload = async (req, res) => {
  const file = req.file?.path;
  if (!file) return res.status(400).json({ message: 'CSV file required' });

  const students = [];
  fs.createReadStream(file)
    .pipe(csv())
    .on('data', (row) => {
      const subjects = {
        math: Number(row.math),
        physics: Number(row.physics),
        chemistry: Number(row.chemistry),
        english: Number(row.english),
        programming: Number(row.programming),
        electronics: Number(row.electronics)
      };
      students.push({
        rollNumber: row.rollNumber,
        name: row.name,
        attendance: Number(row.attendance),
        subjects,
        performanceCategory: getCategory(subjects)
      });
    })
    .on('end', async () => {
      for (const student of students) {
        await Student.findOneAndUpdate({ rollNumber: student.rollNumber }, student, { upsert: true });
      }
      fs.unlinkSync(file);
      res.json({ message: 'Bulk upload complete', count: students.length });
    });
};

module.exports = { searchStudents, deleteStudent, exportPdf, bulkUpload };
