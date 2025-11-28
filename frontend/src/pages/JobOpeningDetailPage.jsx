import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const JobOpeningDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);

  useEffect(() => {
    fetchJobOpening();
    if (token) {
      fetchResumes();
    }
  }, [id]);

  const fetchJobOpening = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/job-openings/${id}`);
      const data = await response.json();
      setJob(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching job opening:', error);
      setLoading(false);
    }
  };

  const fetchResumes = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/resumes', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setResumes(data);
      
      const primaryResume = data.find(r => r.isPrimary);
      if (primaryResume) {
        setSelectedResume(primaryResume._id);
      } else if (data.length > 0) {
        setSelectedResume(data[0]._id);
      }
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  const handleApply = () => {
    if (!token) {
      alert('Please login to apply for jobs');
      navigate('/login');
      return;
    }

    if (resumes.length === 0) {
      alert('Please upload a resume first');
      navigate('/resumes/upload');
      return;
    }

    setShowApplyModal(true);
  };

  const handleApplySubmit = async () => {
    if (!selectedResume) {
      alert('Please select a resume');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/job-openings/${id}/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ resumeId: selectedResume }),
      });

      if (response.ok) {
        alert('Job added to your applications!');
        setShowApplyModal(false);
        navigate('/jobs');
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to apply');
      }
    } catch (error) {
      console.error('Error applying to job:', error);
      alert('An error occurred while applying');
    }
  };

  const formatSalary = (salary) => {
    if (!salary || !salary.min) return 'Salary not disclosed';
    
    const formatNumber = (num) => {
      return num.toLocaleString();
    };

    if (salary.max) {
      return `$${formatNumber(salary.min)} - $${formatNumber(salary.max)} ${salary.currency || 'USD'}`;
    }
    return `$${formatNumber(salary.min)}+ ${salary.currency || 'USD'}`;
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading job details...</p>
        </div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-red-600">Job opening not found</p>
          <Link to="/job-openings" className="text-primary-600 hover:underline mt-4 inline-block">
            Back to Job Openings
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/job-openings"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Job Openings
        </Link>

        <div className="card">
          {/* Header */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
            <p className="text-xl text-gray-700 mb-4">{job.company}</p>
            
            <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {job.location}
              </div>
              
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {job.type}
              </div>

              {job.experienceLevel && (
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {job.experienceLevel}
                </div>
              )}
            </div>

            <div className="text-2xl font-bold text-primary-600 mb-4">
              {formatSalary(job.salary)}
            </div>

            {job.tags && job.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Job Description</h2>
            <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
          </div>

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Requirements</h2>
              <ul className="list-disc list-inside space-y-2">
                {job.requirements.map((req, index) => (
                  <li key={index} className="text-gray-700">{req}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Benefits</h2>
              <ul className="list-disc list-inside space-y-2">
                {job.benefits.map((benefit, index) => (
                  <li key={index} className="text-gray-700">{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Apply Button */}
          <div className="border-t border-gray-200 pt-6 mt-6">
            <div className="flex space-x-4">
              <button onClick={handleApply} className="btn-primary flex-1">
                Apply Now
              </button>
              {job.applicationUrl && (
                <a
                  href={job.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-center"
                >
                  Apply on Company Website
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold mb-4">Apply to {job.company}</h2>
              <p className="text-gray-600 mb-4">{job.title}</p>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Resume
                </label>
                <select
                  value={selectedResume}
                  onChange={(e) => setSelectedResume(e.target.value)}
                  className="input-field"
                >
                  {resumes.map((resume) => (
                    <option key={resume._id} value={resume._id}>
                      {resume.filename} {resume.isPrimary && '(Primary)'}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-2">
                  This will add the job to your tracked applications
                </p>
              </div>

              <div className="flex space-x-2">
                <button onClick={handleApplySubmit} className="btn-primary flex-1">
                  Confirm Application
                </button>
                <button
                  onClick={() => setShowApplyModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default JobOpeningDetailPage;
