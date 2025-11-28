import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const ResumeListPage = () => {
  const { token } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/resumes', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setResumes(data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/resumes/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchResumes();
      }
    } catch (error) {
      console.error('Error deleting resume:', error);
    }
  };

  const handleSetPrimary = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/resumes/${id}/primary`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchResumes();
      }
    } catch (error) {
      console.error('Error setting primary resume:', error);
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
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
          <Link to="/resumes/upload" className="btn-primary">
            Upload New Resume
          </Link>
        </div>

        {resumes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div key={resume._id} className="card relative">
                {resume.isPrimary && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                      Primary
                    </span>
                  </div>
                )}

                <div className="text-center mb-4">
                  <div className="text-6xl mb-4">📄</div>
                  <h3 className="font-semibold text-gray-900 truncate">{resume.fileName}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(resume.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="space-y-2">
                  <a
                    href={`http://localhost:5000/${resume.filePath.replace(/\\/g, '/')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full text-center block"
                  >
                    View
                  </a>

                  {!resume.isPrimary && (
                    <button
                      onClick={() => handleSetPrimary(resume._id)}
                      className="btn-primary w-full"
                    >
                      Set as Primary
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(resume._id)}
                    className="w-full px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No resumes yet</h3>
            <p className="text-gray-600 mb-6">Upload your first resume to get started</p>
            <Link to="/resumes/upload" className="btn-primary inline-block">
              Upload Resume
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ResumeListPage;
