const JobApplication = require('../models/JobApplication');
const Resume = require('../models/Resume');

const { analyzeResume } = require('./aiService');
const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

/**
 * Enhanced ATS filtering logic using Mock AI Service
 */
const filterJobsByATS = async (userId) => {
  try {
    // Get user's primary resume or most recent resume
    const resume = await Resume.findOne({ userId, isPrimary: true }) ||
                   await Resume.findOne({ userId }).sort({ createdAt: -1 });

    if (!resume) {
      return { shortlisted: [], message: 'No resume found' };
    }

    // Extract text from PDF resume
    let resumeText = '';
    try {
      const resumePath = path.join(__dirname, '../../', resume.filePath);
      if (fs.existsSync(resumePath)) {
        const dataBuffer = fs.readFileSync(resumePath);
        const data = await pdfParse(dataBuffer);
        resumeText = data.text;
      }
    } catch (err) {
      console.error('Error reading resume PDF:', err);
      // Fallback if PDF reading fails
      resumeText = 'javascript react node full stack developer'; 
    }

    // Get all user's job applications
    const jobs = await JobApplication.find({ userId });

    // Analyze each job using AI service
    const scoredJobs = await Promise.all(jobs.map(async (job) => {
      // Combine title and description for analysis
      // If description is empty (legacy data), use title as fallback
      const jobDescription = job.description || job.title;
      
      const analysis = await analyzeResume(resumeText, jobDescription);

      return {
        job,
        score: analysis.score,
        matchPercentage: analysis.score, // Using score as percentage directly
        analysis // Include full analysis details
      };
    }));

    // Filter jobs with score > 50%
    const shortlisted = scoredJobs
      .filter((item) => item.score >= 50)
      .sort((a, b) => b.score - a.score)
      .map((item) => ({
        ...item.job.toObject(),
        atsScore: item.score,
        matchPercentage: item.matchPercentage,
        aiAnalysis: item.analysis
      }));

    return {
      shortlisted,
      totalJobs: jobs.length,
      shortlistedCount: shortlisted.length,
    };
  } catch (error) {
    throw new Error(`ATS filtering failed: ${error.message}`);
  }
};

module.exports = { filterJobsByATS };
