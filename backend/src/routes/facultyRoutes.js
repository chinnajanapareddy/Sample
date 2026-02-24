const router = require('express').Router();
const multer = require('multer');
const auth = require('../middleware/authMiddleware');
const { searchStudents, deleteStudent, exportPdf, bulkUpload } = require('../controllers/facultyController');

const upload = multer({ dest: 'tmp/' });

router.get('/students', auth(['faculty', 'admin']), searchStudents);
router.delete('/students/:id', auth(['faculty', 'admin']), deleteStudent);
router.get('/students/export/pdf', auth(['faculty', 'admin']), exportPdf);
router.post('/students/bulk-upload', auth(['faculty', 'admin']), upload.single('file'), bulkUpload);

module.exports = router;
