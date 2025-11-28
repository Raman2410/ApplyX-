import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const InterviewListPage = () => {
  const { token } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/interviews/all', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setInterviews(data);
    } catch (error) {
      console.error('Error fetching interviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/interviews/${id}/complete`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchInterviews();
      }
    } catch (error) {
      console.error('Error completing interview:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this interview?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/interviews/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchInterviews();
      }
    } catch (error) {
      console.error('Error deleting interview:', error);
    }
  };

  const upcomingInterviews = interviews.filter(
    (interview) => !interview.completed && new Date(interview.date) >= new Date()
  );
  const pastInterviews = interviews.filter(
    (interview) => interview.completed || new Date(interview.date) < new Date()
  );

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
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Interviews</h1>
          <Link to="/interviews/schedule" className="btn-primary">
            Schedule Interview
          </Link>
        </div>

        {/* Upcoming Interviews */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Interviews</h2>
          {upcomingInterviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingInterviews.map((interview) => (
                <div key={interview._id} className="card border-l-4 border-primary-500">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {interview.jobApplicationId?.title}
                      </h3>
                      <p className="text-gray-600">{interview.jobApplicationId?.company}</p>
                    </div>
                    <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2 py-1 rounded-full">
                      {interview.mode}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-700">
                      <span className="mr-2">📅</span>
                      <span>{new Date(interview.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <span className="mr-2">🕐</span>
                      <span>{interview.time}</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <span className="mr-2">{interview.mode === 'Online' ? '🔗' : '📍'}</span>
                      <span className="truncate">{interview.locationOrLink}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleComplete(interview._id)}
                      className="btn-primary flex-1"
                    >
                      Mark Complete
                    </button>
                    <button
                      onClick={() => handleDelete(interview._id)}
                      className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming interviews</h3>
              <p className="text-gray-600 mb-6">Schedule your interviews to keep track of them</p>
              <Link to="/interviews/schedule" className="btn-primary inline-block">
                Schedule Interview
              </Link>
            </div>
          )}
        </div>

        {/* Past Interviews */}
        {pastInterviews.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Past Interviews</h2>
            <div className="card space-y-3">
              {pastInterviews.map((interview) => (
                <div
                  key={interview._id}
                  className="p-4 bg-gray-50 rounded-lg flex justify-between items-center opacity-75"
                >
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {interview.jobApplicationId?.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {interview.jobApplicationId?.company} •{' '}
                      {new Date(interview.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-green-600 font-medium">✓ Completed</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default InterviewListPage;
