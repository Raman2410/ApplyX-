const express = require('express');
const router = express.Router();
const JobOpening = require('../models/JobOpening');
const JobApplication = require('../models/JobApplication');
const { protect } = require('../middleware/auth');

// @route   GET /api/job-openings
// @desc    Get all active job openings with filters and pagination
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      search,
      location,
      type,
      experienceLevel,
      minSalary,
      maxSalary,
      tags,
      page = 1,
      limit = 12,
    } = req.query;

    // Build query
    const query = { isActive: true };

    // Search in title, company, description
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by location (case-insensitive partial match)
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by job type
    if (type) {
      query.type = type;
    }

    // Filter by experience level
    if (experienceLevel) {
      query.experienceLevel = experienceLevel;
    }

    // Filter by salary range
    if (minSalary || maxSalary) {
      query['salary.min'] = {};
      if (minSalary) query['salary.min'].$gte = Number(minSalary);
      if (maxSalary) query['salary.max'].$lte = Number(maxSalary);
    }

    // Filter by tags
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      query.tags = { $in: tagArray };
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    // Execute query
    const jobOpenings = await JobOpening.find(query)
      .sort({ postedDate: -1 })
      .skip(skip)
      .limit(Number(limit));

    // Get total count for pagination
    const total = await JobOpening.countDocuments(query);

    res.json({
      jobOpenings,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error('Error fetching job openings:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/job-openings/:id
// @desc    Get single job opening by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const jobOpening = await JobOpening.findById(req.params.id);

    if (!jobOpening) {
      return res.status(404).json({ message: 'Job opening not found' });
    }

    res.json(jobOpening);
  } catch (error) {
    console.error('Error fetching job opening:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/job-openings/:id/apply
// @desc    Quick apply - add job opening to user's tracked applications
// @access  Private
router.post('/:id/apply', protect, async (req, res) => {
  try {
    const { resumeId, notes } = req.body;

    // Get job opening
    const jobOpening = await JobOpening.findById(req.params.id);

    if (!jobOpening) {
      return res.status(404).json({ message: 'Job opening not found' });
    }

    // Check if user already applied to this job
    const existingApplication = await JobApplication.findOne({
      userId: req.user._id,
      title: jobOpening.title,
      company: jobOpening.company,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    // Create new job application
    const jobApplication = await JobApplication.create({
      userId: req.user._id,
      title: jobOpening.title,
      company: jobOpening.company,
      description: jobOpening.description,
      link: jobOpening.applicationUrl || '',
      status: 'Applied',
      resumeId,
      notes: notes || `Applied through JobTrackPro job board on ${new Date().toLocaleDateString()}`,
      appliedAt: new Date(),
    });

    res.status(201).json({
      message: 'Job added to your applications',
      application: jobApplication,
    });
  } catch (error) {
    console.error('Error applying to job:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/job-openings
// @desc    Create new job opening (admin only for now)
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const jobOpening = await JobOpening.create(req.body);
    res.status(201).json(jobOpening);
  } catch (error) {
    console.error('Error creating job opening:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/job-openings/:id
// @desc    Update job opening
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const jobOpening = await JobOpening.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!jobOpening) {
      return res.status(404).json({ message: 'Job opening not found' });
    }

    res.json(jobOpening);
  } catch (error) {
    console.error('Error updating job opening:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/job-openings/:id
// @desc    Delete job opening
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const jobOpening = await JobOpening.findByIdAndDelete(req.params.id);

    if (!jobOpening) {
      return res.status(404).json({ message: 'Job opening not found' });
    }

    res.json({ message: 'Job opening deleted' });
  } catch (error) {
    console.error('Error deleting job opening:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
