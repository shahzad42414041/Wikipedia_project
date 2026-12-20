const router = require('express').Router();
const { login, me } = require('../controller/authController');
const { protect } = require('../middlewares/auth');

router.post('/login', login);
router.get('/me', protect, me);
module.exports = router;
