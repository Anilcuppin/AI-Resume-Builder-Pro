const express = require('express');
const router = express.Router();
const {
  getResumes,
  createResume,
  getResume,
  updateResume,
  deleteResume,
  saveVersion,
  getVersions,
  generateShareLink,
  getPublicResume,
} = require('../controllers/resume.controller');
const { protect } = require('../middleware/auth');

// Public route (must be before :id routes)
router.get('/public/:token', getPublicResume);

// Protected routes
router.use(protect);
router.get('/', getResumes);
router.post('/', createResume);
router.get('/:id', getResume);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);
router.post('/:id/save-version', saveVersion);
router.get('/:id/versions', getVersions);
router.post('/:id/share', generateShareLink);

module.exports = router;
