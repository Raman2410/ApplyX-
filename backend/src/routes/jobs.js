const express = require('express');
const router = express.Router();
const JobApplication = require('../models/JobApplication');
const { protect } = require('../middleware/auth');

// @route   POST /api/jobs
// @desc    Create new job application
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, company, description, link, resumeId, appliedAt, status, notes } =
      req.body;

    const jobApplication = await JobApplication.create({
      userId: req.user._id,
      title,
      company,
      description,
      link,
      resumeId,
      appliedAt,
      status,
      notes,
    });

    res.status(201).json(jobApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/jobs
// @desc    Get all user job applications with filters
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = { userId: req.user._id };

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await JobApplication.find(query)
      .populate('resumeId', 'fileName')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get single job application
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id).populate(
      'resumeId',
      'fileName'
    );

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    if (job.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PATCH /api/jobs/:id
// @desc    Update job application
// @access  Private
router.patch('/:id', protect, async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    if (job.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedJob = await JobApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete job application
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    if (job.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await JobApplication.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job application deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
