import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import JobOpeningCard from '../components/JobOpeningCard';

const JobOpeningsPage = () => {
  const { token } = useAuth();
  const [jobOpenings, setJobOpenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Filters
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchJobOpenings();
    fetchResumes();
  }, [currentPage, search, location, jobType, experienceLevel]);

  const fetchJobOpenings = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12,
      });

      if (search) params.append('search', search);
      if (location) params.append('location', location);
      if (jobType) params.append('type', jobType);
      if (experienceLevel) params.append('experienceLevel', experienceLevel);

      const response = await fetch(`http://localhost:5000/api/job-openings?${params}`);
      const data = await response.json();

      setJobOpenings(data.jobOpenings);
      setTotalPages(data.pagination.pages);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching job openings:', error);
      setError('Failed to load job openings');
      setLoading(false);
    }
  };

  const fetchResumes = async () => {
    if (!token) return;
    
    try {
      const response = await fetch('http://localhost:5000/api/resumes', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setResumes(data);
      
      // Auto-select primary resume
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

  const handleQuickApply = (job) => {
    if (!token) {
      alert('Please login to apply for jobs');
      return;
    }

    if (resumes.length === 0) {
      alert('Please upload a resume first before applying');
      return;
    }

    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleApplySubmit = async () => {
    if (!selectedResume) {
      alert('Please select a resume');
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/job-openings/${selectedJob._id}/apply`, {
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
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to apply');
      }
    } catch (error) {
      console.error('Error applying to job:', error);
      alert('An error occurred while applying');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchJobOpenings();
  };

  const handleReset = () => {
    setSearch('');
    setLocation('');
    setJobType('');
    setExperienceLevel('');
    setCurrentPage(1);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Openings</h1>
          <p className="text-gray-600">Discover your next career opportunity</p>
        </div>

        {/* Search and Filters */}
        <div className="card mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Search jobs, companies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
              />
              
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input-field"
              />

              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="input-field"
              >
                <option value="">All Job Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>

              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="input-field"
              >
                <option value="">All Experience Levels</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior Level">Senior Level</option>
                <option value="Lead">Lead</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            <div className="flex space-x-2">
              <button type="submit" className="btn-primary">
                Search
              </button>
              <button type="button" onClick={handleReset} className="btn-secondary">
                Reset Filters
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading job openings...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        ) : jobOpenings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No job openings found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {jobOpenings.map((job) => (
                <JobOpeningCard
                  key={job._id}
                  job={job}
                  onQuickApply={handleQuickApply}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                
                <span className="px-4 py-2 text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold mb-4">Apply to {selectedJob?.company}</h2>
              <p className="text-gray-600 mb-4">{selectedJob?.title}</p>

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
              </div>

              <div className="flex space-x-2">
                <button onClick={handleApplySubmit} className="btn-primary flex-1">
                  Apply Now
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

export default JobOpeningsPage;
