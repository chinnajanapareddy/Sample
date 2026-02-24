const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { myProfile, upsertStudent } = require('../controllers/studentController');

router.get('/me', auth(['student']), myProfile);
router.post('/', auth(['faculty', 'admin']), upsertStudent);

module.exports = router;
