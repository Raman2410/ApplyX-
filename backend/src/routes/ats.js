const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { filterJobsByATS } = require('../services/atsService');

// @route   POST /api/ats/filter
// @desc    Run ATS filtering on user's job applications
// @access  Private
router.post('/filter', protect, async (req, res) => {
  try {
    const result = await filterJobsByATS(req.user._id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
