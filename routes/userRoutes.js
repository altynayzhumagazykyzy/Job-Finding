const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { validate, updateProfileSchema } = require('../middleware/validation');

router.get('/profile', protect, getProfile);

router.put('/profile', protect, validate(updateProfileSchema), updateProfile);

module.exports = router;
