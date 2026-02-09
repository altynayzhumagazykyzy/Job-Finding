const express = require('express');
const router = express.Router();
const {
  createJob,
  getJobs,
  searchJobs,
  getJobById,
  updateJob,
  deleteJob,
  getLocationSuggestions
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const { validate, jobSchema } = require('../middleware/validation');

router.post('/', protect, validate(jobSchema), createJob);

router.get('/', protect, getJobs);

router.get('/search', protect, searchJobs);

router.get('/location-suggestions', protect, getLocationSuggestions);

router.get('/:id', protect, getJobById);

router.put('/:id', protect, validate(jobSchema), updateJob);

router.delete('/:id', protect, deleteJob);

module.exports = router;
