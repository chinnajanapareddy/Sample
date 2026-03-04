const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { createFaculty, listFaculty, analytics } = require('../controllers/adminController');

router.post('/faculty', auth(['admin']), createFaculty);
router.get('/faculty', auth(['admin']), listFaculty);
router.get('/analytics', auth(['admin']), analytics);

module.exports = router;
