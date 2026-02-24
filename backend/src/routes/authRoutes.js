const router = require('express').Router();
const { body } = require('express-validator');
const { login, register } = require('../controllers/authController');

router.post('/login', login);
router.post(
  '/register',
  [body('identifier').notEmpty(), body('password').isLength({ min: 4 }), body('role').isIn(['student', 'faculty', 'admin'])],
  register
);

module.exports = router;
