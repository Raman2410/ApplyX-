const express = require('express');
const router = express.Router();
const PDFDocument = require('pdfkit');
const JobApplication = require('../models/JobApplication');
const { protect } = require('../middleware/auth');

// @route   GET /api/export/jobs/csv
// @desc    Export job applications to CSV
// @access  Private
router.get('/jobs/csv', protect, async (req, res) => {
  try {
    const jobs = await JobApplication.find({ userId: req.user._id }).sort({ createdAt: -1 });

    const fields = ['Title', 'Company', 'Status', 'Applied Date', 'Link', 'Notes'];
    const csvRows = [fields.join(',')];

    jobs.forEach(job => {
      const row = [
        `"${job.title.replace(/"/g, '""')}"`,
        `"${job.company.replace(/"/g, '""')}"`,
        job.status,
        new Date(job.appliedAt).toLocaleDateString(),
        `"${(job.link || '').replace(/"/g, '""')}"`,
        `"${(job.notes || '').replace(/"/g, '""')}"`
      ];
      csvRows.push(row.join(','));
    });

    const csvString = csvRows.join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=job-applications.csv');
    res.send(csvString);
  } catch (error) {
    console.error('Export CSV error:', error);
    res.status(500).json({ message: 'Server error exporting CSV' });
  }
});

// @route   GET /api/export/jobs/pdf
// @desc    Export job applications to PDF
// @access  Private
router.get('/jobs/pdf', protect, async (req, res) => {
  try {
    const jobs = await JobApplication.find({ userId: req.user._id }).sort({ createdAt: -1 });

    const doc = new PDFDocument();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=job-applications.pdf');
    
    doc.pipe(res);

    // Header
    doc.fontSize(20).text('Job Application Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' });
    doc.moveDown(2);

    // Table Header
    const tableTop = 150;
    const titleX = 50;
    const companyX = 200;
    const statusX = 350;
    const dateX = 450;

    doc.font('Helvetica-Bold');
    doc.text('Job Title', titleX, tableTop);
    doc.text('Company', companyX, tableTop);
    doc.text('Status', statusX, tableTop);
    doc.text('Applied Date', dateX, tableTop);
    
    doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

    // Table Rows
    let y = tableTop + 30;
    doc.font('Helvetica');

    jobs.forEach(job => {
      if (y > 700) {
        doc.addPage();
        y = 50;
      }

      doc.text(job.title.substring(0, 25) + (job.title.length > 25 ? '...' : ''), titleX, y);
      doc.text(job.company.substring(0, 20) + (job.company.length > 20 ? '...' : ''), companyX, y);
      doc.text(job.status, statusX, y);
      doc.text(new Date(job.appliedAt).toLocaleDateString(), dateX, y);
      
      y += 30;
    });

    doc.end();
  } catch (error) {
    console.error('Export PDF error:', error);
    res.status(500).json({ message: 'Server error exporting PDF' });
  }
});

module.exports = router;
