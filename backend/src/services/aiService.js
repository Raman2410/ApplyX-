/**
 * Mock AI Service for Resume Analysis
 * In a real application, this would connect to OpenAI or Gemini API
 */

const analyzeResume = async (resumeText, jobDescription) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Basic keyword extraction for mock logic
  const keywords = [
    'javascript', 'react', 'node', 'mongodb', 'express', 
    'python', 'java', 'aws', 'docker', 'kubernetes',
    'frontend', 'backend', 'full stack', 'api', 'database'
  ];

  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobDescription.toLowerCase();

  const matchingKeywords = keywords.filter(k => 
    resumeLower.includes(k) && jobLower.includes(k)
  );

  const missingKeywords = keywords.filter(k => 
    !resumeLower.includes(k) && jobLower.includes(k)
  );

  // Calculate a mock score based on keyword overlap
  const baseScore = 60; // Start with a decent baseline
  const keywordBonus = matchingKeywords.length * 5;
  const score = Math.min(95, baseScore + keywordBonus);

  return {
    score,
    summary: `Your resume is a ${score >= 80 ? 'great' : score >= 60 ? 'good' : 'fair'} match for this position. You have strong coverage of core technologies, but could improve by highlighting specific skills mentioned in the job description.`,
    matchingKeywords,
    missingKeywords,
    suggestions: [
      missingKeywords.length > 0 
        ? `Try to include these missing keywords in your resume: ${missingKeywords.slice(0, 3).join(', ')}`
        : 'Your keyword coverage is excellent!',
      'Quantify your achievements with metrics (e.g., "Improved performance by 20%").',
      'Ensure your experience section directly relates to the responsibilities listed.'
    ]
  };
};

module.exports = { analyzeResume };
