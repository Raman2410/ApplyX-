const nodemailer = require('nodemailer');

// Create reusable transporter object using the default SMTP transport
// For development, we use Ethereal Email (a fake SMTP service)
let transporter;

const createTransporter = async () => {
  if (transporter) return transporter;

  // Generate test SMTP service account from ethereal.email
  // Only needed if you don't have a real mail account for testing
  const testAccount = await nodemailer.createTestAccount();

  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    },
  });

  return transporter;
};

const sendEmail = async (to, subject, html) => {
  try {
    const emailTransporter = await createTransporter();

    const info = await emailTransporter.sendMail({
      from: '"JobTrackPro" <noreply@jobtrackpro.com>',
      to,
      subject,
      html,
    });

    console.log('Message sent: %s', info.messageId);
    // Preview only available when sending through an Ethereal account
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    // Don't throw error to avoid breaking the main flow if email fails
    return null;
  }
};

const sendWelcomeEmail = async (user) => {
  const subject = 'Welcome to JobTrackPro! 🚀';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h1 style="color: #2563eb;">Welcome to JobTrackPro!</h1>
      <p>Hi ${user.name},</p>
      <p>We're excited to have you on board. JobTrackPro is your all-in-one solution for managing your job search journey.</p>
      <p>Here's what you can do next:</p>
      <ul>
        <li>Upload your resume</li>
        <li>Track your first job application</li>
        <li>Explore our job board</li>
      </ul>
      <p>Good luck with your job search!</p>
      <p>Best regards,<br>The JobTrackPro Team</p>
    </div>
  `;
  return sendEmail(user.email, subject, html);
};

const sendApplicationStatusEmail = async (user, job) => {
  const subject = `Update on your application for ${job.title}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Application Status Update</h2>
      <p>Hi ${user.name},</p>
      <p>The status of your application for <strong>${job.title}</strong> at <strong>${job.company}</strong> has been updated.</p>
      <p>New Status: <span style="background-color: #f3f4f6; padding: 4px 8px; border-radius: 4px; font-weight: bold;">${job.status}</span></p>
      <p>Keep up the great work!</p>
      <p>Best regards,<br>The JobTrackPro Team</p>
    </div>
  `;
  return sendEmail(user.email, subject, html);
};

module.exports = {
  sendWelcomeEmail,
  sendApplicationStatusEmail,
};
