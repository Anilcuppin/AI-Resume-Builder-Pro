const express = require('express');
const router = express.Router();
const {
  generateSummary,
  generateBullets,
  generateCoverLetter,
  matchJobDescription,
  suggestSkills,
  improveText,
} = require('../controllers/ai.controller');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/generate-summary', generateSummary);
router.post('/generate-bullets', generateBullets);
router.post('/generate-cover-letter', generateCoverLetter);
router.post('/match-job-description', matchJobDescription);
router.post('/suggest-skills', suggestSkills);
router.post('/improve-text', improveText);

module.exports = router;
