import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';

const DashboardPage = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalApplications: 0,
    totalResumes: 0,
    upcomingInterviews: 0,
    statusCounts: {
      Applied: 0,
      Screening: 0,
      Shortlisted: 0,
      Rejected: 0,
      'Interview Scheduled': 0,
    },
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // Fetch jobs
      const jobsRes = await fetch('http://localhost:5000/api/jobs', { headers });
      const jobs = await jobsRes.json();

      // Fetch resumes
      const resumesRes = await fetch('http://localhost:5000/api/resumes', { headers });
      const resumes = await resumesRes.json();

      // Fetch interviews
      const interviewsRes = await fetch('http://localhost:5000/api/interviews', { headers });
      const interviews = await interviewsRes.json();

      // Calculate stats
      const statusCounts = jobs.reduce((acc, job) => {
        acc[job.status] = (acc[job.status] || 0) + 1;
        return acc;
      }, {});

      setStats({
        totalApplications: jobs.length,
        totalResumes: resumes.length,
        upcomingInterviews: interviews.length,
        statusCounts: {
          Applied: 0,
          Screening: 0,
          Shortlisted: 0,
          Rejected: 0,
          'Interview Scheduled': 0,
          ...statusCounts,
        },
      });

      setRecentJobs(jobs.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your job search overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Applications"
            value={stats.totalApplications}
            icon="💼"
            color="primary"
          />
          <StatCard
            title="Resumes Uploaded"
            value={stats.totalResumes}
            icon="📄"
            color="green"
          />
          <StatCard
            title="Upcoming Interviews"
            value={stats.upcomingInterviews}
            icon="📅"
            color="yellow"
          />
          <StatCard
            title="Shortlisted"
            value={stats.statusCounts.Shortlisted}
            icon="⭐"
            color="green"
          />
        </div>

        {/* Status Summary */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Application Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(stats.statusCounts).map(([status, count]) => (
              <div key={status} className="text-center">
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-sm text-gray-600">{status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
            <Link to="/jobs" className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>

          {recentJobs.length > 0 ? (
            <div className="space-y-3">
              {recentJobs.map((job) => (
                <div
                  key={job._id}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      job.status === 'Shortlisted'
                        ? 'bg-green-100 text-green-700'
                        : job.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>No applications yet.</p>
              <Link to="/jobs/new" className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block">
                Add your first application
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/jobs/new" className="card hover:shadow-lg transition-shadow text-center">
            <div className="text-4xl mb-2">➕</div>
            <h3 className="font-semibold text-gray-900">Add Application</h3>
            <p className="text-sm text-gray-600 mt-1">Track a new job application</p>
          </Link>

          <Link to="/resumes/upload" className="card hover:shadow-lg transition-shadow text-center">
            <div className="text-4xl mb-2">📤</div>
            <h3 className="font-semibold text-gray-900">Upload Resume</h3>
            <p className="text-sm text-gray-600 mt-1">Add a new resume</p>
          </Link>

          <Link to="/interviews/schedule" className="card hover:shadow-lg transition-shadow text-center">
            <div className="text-4xl mb-2">🗓️</div>
            <h3 className="font-semibold text-gray-900">Schedule Interview</h3>
            <p className="text-sm text-gray-600 mt-1">Set up an interview</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
