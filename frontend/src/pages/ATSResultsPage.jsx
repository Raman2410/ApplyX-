import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const ATSResultsPage = () => {
  const { token } = useAuth();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const runATSFilter = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/ats/filter', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error running ATS filter:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ATS Results</h1>
          <p className="text-gray-600">
            Analyze your job applications based on resume keyword matching
          </p>
        </div>

        <div className="card">
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Run ATS Analysis
            </h3>
            <p className="text-gray-600 mb-6">
              Our ATS system will analyze your applications and identify the best matches
            </p>
            <button
              onClick={runATSFilter}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Analyzing...' : 'Run ATS Filter'}
            </button>
          </div>
        </div>

        {results && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card text-center">
                <p className="text-gray-600 mb-1">Total Applications</p>
                <p className="text-3xl font-bold text-gray-900">{results.totalJobs}</p>
              </div>
              <div className="card text-center">
                <p className="text-gray-600 mb-1">Shortlisted</p>
                <p className="text-3xl font-bold text-green-600">{results.shortlistedCount}</p>
              </div>
              <div className="card text-center">
                <p className="text-gray-600 mb-1">Match Rate</p>
                <p className="text-3xl font-bold text-primary-600">
                  {results.totalJobs > 0
                    ? Math.round((results.shortlistedCount / results.totalJobs) * 100)
                    : 0}
                  %
                </p>
              </div>
            </div>

            {results.shortlisted.length > 0 ? (
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  High-Match Applications
                </h2>
                <div className="space-y-4">
                  {results.shortlisted.map((job) => (
                    <div
                      key={job._id}
                      className="p-4 bg-gray-50 rounded-lg flex justify-between items-center"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{job.title}</h3>
                        <p className="text-sm text-gray-600">{job.company}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <div className="text-right mr-4">
                            <p className="text-sm text-gray-600">Match Score</p>
                            <p className="text-2xl font-bold text-green-600">
                              {job.matchPercentage}%
                            </p>
                          </div>
                          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                            <span className="text-2xl">✓</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No High Matches Found
                </h3>
                <p className="text-gray-600">
                  Try adding more job applications or updating your resume with relevant keywords
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default ATSResultsPage;
