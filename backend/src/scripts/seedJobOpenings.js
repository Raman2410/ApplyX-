require('dotenv').config();
const mongoose = require('mongoose');
const JobOpening = require('../models/JobOpening');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const sampleJobOpenings = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Full-time',
    salary: { min: 150000, max: 200000, currency: 'USD' },
    description: 'We are looking for a Senior Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
    requirements: [
      '5+ years of experience in full-stack development',
      'Strong proficiency in JavaScript, React, and Node.js',
      'Experience with cloud platforms (GCP, AWS)',
      'Excellent problem-solving skills',
      'Bachelor\'s degree in Computer Science or related field',
    ],
    benefits: [
      'Competitive salary and equity',
      'Health, dental, and vision insurance',
      '401(k) matching',
      'Unlimited PTO',
      'Remote work options',
    ],
    applicationUrl: 'https://careers.google.com/jobs/apply',
    tags: ['JavaScript', 'React', 'Node.js', 'Full Stack', 'Cloud'],
    experienceLevel: 'Senior Level',
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
  },
  {
    title: 'Frontend Developer',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Full-time',
    salary: { min: 120000, max: 160000, currency: 'USD' },
    description: 'Join our frontend team to build amazing user experiences for billions of users worldwide. Work with cutting-edge technologies and collaborate with talented engineers.',
    requirements: [
      '3+ years of frontend development experience',
      'Expert knowledge of React and modern JavaScript',
      'Experience with state management (Redux, MobX)',
      'Strong CSS and responsive design skills',
      'Portfolio of previous work',
    ],
    benefits: [
      'Competitive compensation',
      'Comprehensive health benefits',
      'Free meals and snacks',
      'Gym membership',
      'Professional development budget',
    ],
    applicationUrl: 'https://www.metacareers.com/jobs',
    tags: ['React', 'JavaScript', 'CSS', 'Frontend', 'UI/UX'],
    experienceLevel: 'Mid Level',
    expiryDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Backend Engineer',
    company: 'Amazon',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: { min: 130000, max: 180000, currency: 'USD' },
    description: 'Build scalable backend systems that power Amazon\'s e-commerce platform. Work on distributed systems, microservices, and cloud infrastructure.',
    requirements: [
      '4+ years of backend development experience',
      'Strong knowledge of Java, Python, or Go',
      'Experience with microservices architecture',
      'Database design and optimization skills',
      'AWS experience preferred',
    ],
    benefits: [
      'Stock options',
      'Relocation assistance',
      'Health and wellness programs',
      'Career growth opportunities',
      'Employee discounts',
    ],
    applicationUrl: 'https://www.amazon.jobs',
    tags: ['Java', 'Python', 'AWS', 'Microservices', 'Backend'],
    experienceLevel: 'Mid Level',
    expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'DevOps Engineer',
    company: 'Microsoft',
    location: 'Redmond, WA',
    type: 'Full-time',
    salary: { min: 140000, max: 190000, currency: 'USD' },
    description: 'Join our DevOps team to build and maintain CI/CD pipelines, infrastructure automation, and cloud solutions for Microsoft products.',
    requirements: [
      '3+ years of DevOps experience',
      'Strong knowledge of Azure, Docker, Kubernetes',
      'Experience with infrastructure as code (Terraform, ARM)',
      'Scripting skills (Python, Bash, PowerShell)',
      'CI/CD pipeline experience',
    ],
    benefits: [
      'Excellent compensation package',
      'Comprehensive benefits',
      'Work-life balance',
      'Learning and development opportunities',
      'Hybrid work model',
    ],
    applicationUrl: 'https://careers.microsoft.com',
    tags: ['DevOps', 'Azure', 'Kubernetes', 'Docker', 'CI/CD'],
    experienceLevel: 'Mid Level',
    expiryDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Software Engineering Intern',
    company: 'Apple',
    location: 'Cupertino, CA',
    type: 'Internship',
    salary: { min: 40, max: 50, currency: 'USD' },
    description: 'Summer internship opportunity for talented students to work on real projects that impact millions of users. Learn from the best engineers in the industry.',
    requirements: [
      'Currently pursuing a degree in Computer Science or related field',
      'Strong programming skills in Swift, Objective-C, or C++',
      'Passion for technology and innovation',
      'Good communication skills',
      'Available for 12-week summer internship',
    ],
    benefits: [
      'Competitive hourly rate',
      'Housing stipend',
      'Free transportation',
      'Networking opportunities',
      'Mentorship program',
    ],
    applicationUrl: 'https://jobs.apple.com/internships',
    tags: ['Swift', 'iOS', 'Internship', 'Mobile', 'Entry Level'],
    experienceLevel: 'Entry Level',
    expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Data Scientist',
    company: 'Netflix',
    location: 'Los Gatos, CA',
    type: 'Full-time',
    salary: { min: 160000, max: 220000, currency: 'USD' },
    description: 'Use data science and machine learning to improve content recommendations, optimize streaming quality, and drive business decisions.',
    requirements: [
      'PhD or Master\'s in Computer Science, Statistics, or related field',
      '5+ years of data science experience',
      'Strong Python and R skills',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Excellent analytical and communication skills',
    ],
    benefits: [
      'Top-tier compensation',
      'Unlimited vacation',
      'Free Netflix subscription',
      'Parental leave',
      'Stock options',
    ],
    applicationUrl: 'https://jobs.netflix.com',
    tags: ['Python', 'Machine Learning', 'Data Science', 'AI', 'Analytics'],
    experienceLevel: 'Senior Level',
    expiryDate: new Date(Date.now() + 50 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Mobile Developer (React Native)',
    company: 'Airbnb',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: { min: 140000, max: 180000, currency: 'USD' },
    description: 'Build and maintain Airbnb\'s mobile applications using React Native. Create seamless experiences for travelers and hosts worldwide.',
    requirements: [
      '3+ years of mobile development experience',
      'Strong React Native skills',
      'Experience with iOS and Android platforms',
      'Knowledge of mobile UI/UX best practices',
      'API integration experience',
    ],
    benefits: [
      'Competitive salary and equity',
      'Annual travel credit',
      'Health and wellness benefits',
      'Flexible work arrangements',
      'Learning stipend',
    ],
    applicationUrl: 'https://careers.airbnb.com',
    tags: ['React Native', 'Mobile', 'iOS', 'Android', 'JavaScript'],
    experienceLevel: 'Mid Level',
    expiryDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Cloud Solutions Architect',
    company: 'Salesforce',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: { min: 170000, max: 230000, currency: 'USD' },
    description: 'Design and implement cloud solutions for enterprise clients. Work with cutting-edge cloud technologies and help businesses transform digitally.',
    requirements: [
      '7+ years of cloud architecture experience',
      'AWS/Azure/GCP certifications',
      'Strong understanding of cloud security',
      'Experience with enterprise solutions',
      'Excellent client-facing skills',
    ],
    benefits: [
      'Excellent compensation',
      'Comprehensive benefits package',
      'Professional certifications',
      'Work from anywhere',
      'Volunteer time off',
    ],
    applicationUrl: 'https://www.salesforce.com/company/careers',
    tags: ['Cloud', 'AWS', 'Azure', 'Architecture', 'Enterprise'],
    experienceLevel: 'Senior Level',
    expiryDate: new Date(Date.now() + 55 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'UI/UX Designer',
    company: 'Adobe',
    location: 'San Jose, CA',
    type: 'Full-time',
    salary: { min: 110000, max: 150000, currency: 'USD' },
    description: 'Create beautiful and intuitive user interfaces for Adobe\'s creative products. Work with product managers and engineers to deliver exceptional user experiences.',
    requirements: [
      '4+ years of UI/UX design experience',
      'Expert in Figma, Sketch, or Adobe XD',
      'Strong portfolio demonstrating design skills',
      'Understanding of design systems',
      'Excellent communication skills',
    ],
    benefits: [
      'Creative work environment',
      'Free Adobe Creative Cloud',
      'Health and wellness programs',
      'Professional development',
      'Flexible schedule',
    ],
    applicationUrl: 'https://adobe.wd5.myworkdayjobs.com',
    tags: ['UI/UX', 'Design', 'Figma', 'Creative', 'Product Design'],
    experienceLevel: 'Mid Level',
    expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000),
  },
  {
    title: 'Security Engineer',
    company: 'Stripe',
    location: 'Remote',
    type: 'Full-time',
    salary: { min: 150000, max: 210000, currency: 'USD' },
    description: 'Protect Stripe\'s infrastructure and customer data. Build security tools, conduct security reviews, and respond to security incidents.',
    requirements: [
      '5+ years of security engineering experience',
      'Strong knowledge of application security',
      'Experience with penetration testing',
      'Understanding of cryptography',
      'Incident response experience',
    ],
    benefits: [
      'Remote-first culture',
      'Competitive compensation',
      'Home office setup budget',
      'Health and dental coverage',
      'Learning and development budget',
    ],
    applicationUrl: 'https://stripe.com/jobs',
    tags: ['Security', 'Cybersecurity', 'Penetration Testing', 'Remote'],
    experienceLevel: 'Senior Level',
    expiryDate: new Date(Date.now() + 48 * 24 * 60 * 60 * 1000),
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing job openings
    await JobOpening.deleteMany({});
    console.log('Cleared existing job openings');

    // Insert sample data
    const result = await JobOpening.insertMany(sampleJobOpenings);
    console.log(`✅ Successfully seeded ${result.length} job openings`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
