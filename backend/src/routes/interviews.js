const express = require('express');
const router = express.Router();
const Interview = require('../models/Interview');
const { protect } = require('../middleware/auth');

// @route   POST /api/interviews
// @desc    Schedule new interview
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { jobApplicationId, date, time, mode, locationOrLink, reminderOffsets } =
      req.body;

    const interview = await Interview.create({
      userId: req.user._id,
      jobApplicationId,
      date,
      time,
      mode,
      locationOrLink,
      reminderOffsets,
    });

    const populatedInterview = await Interview.findById(interview._id).populate(
      'jobApplicationId',
      'title company'
    );

    res.status(201).json(populatedInterview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/interviews
// @desc    Get all upcoming interviews
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const interviews = await Interview.find({
      userId: req.user._id,
      date: { $gte: new Date() },
      completed: false,
    })
      .populate('jobApplicationId', 'title company')
      .sort({ date: 1 });

    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/interviews/all
// @desc    Get all interviews (including past)
// @access  Private
router.get('/all', protect, async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.user._id })
      .populate('jobApplicationId', 'title company')
      .sort({ date: -1 });

    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PATCH /api/interviews/:id/complete
// @desc    Mark interview as completed
// @access  Private
router.patch('/:id/complete', protect, async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    if (interview.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    interview.completed = true;
    await interview.save();

    res.json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/interviews/:id
// @desc    Delete interview
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    if (interview.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Interview.findByIdAndDelete(req.params.id);
    res.json({ message: 'Interview deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
