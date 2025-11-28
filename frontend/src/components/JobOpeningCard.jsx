import { Link } from 'react-router-dom';

const JobOpeningCard = ({ job, onQuickApply }) => {
  const formatSalary = (salary) => {
    if (!salary || !salary.min) return 'Salary not disclosed';
    
    const formatNumber = (num) => {
      if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
      return num;
    };

    if (salary.max) {
      return `$${formatNumber(salary.min)} - $${formatNumber(salary.max)}`;
    }
    return `$${formatNumber(salary.min)}+`;
  };

  const formatDate = (date) => {
    const now = new Date();
    const posted = new Date(date);
    const diffTime = Math.abs(now - posted);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-300 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Link to={`/job-openings/${job._id}`}>
            <h3 className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition-colors">
              {job.title}
            </h3>
          </Link>
          <p className="text-lg text-gray-700 mt-1">{job.company}</p>
        </div>
        {job.companyLogo && (
          <img src={job.companyLogo} alt={job.company} className="w-12 h-12 rounded" />
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{job.location}</span>
        </div>

        <div className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{job.type}</span>
          {job.experienceLevel && (
            <>
              <span className="mx-2">•</span>
              <span>{job.experienceLevel}</span>
            </>
          )}
        </div>

        <div className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium text-primary-600">{formatSalary(job.salary)}</span>
        </div>
      </div>

      {job.tags && job.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 5).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
          {job.tags.length > 5 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              +{job.tags.length - 5} more
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">{formatDate(job.postedDate)}</span>
        <div className="flex space-x-2">
          <Link
            to={`/job-openings/${job._id}`}
            className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() => onQuickApply(job)}
            className="btn-primary text-sm"
          >
            Quick Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobOpeningCard;
