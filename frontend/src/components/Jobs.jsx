import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import JobCard from './JobCard';
import JobDetails from './JobDetails';
import { Briefcase } from 'lucide-react';

const LoadingOverlay = () => (
  <div className="fixed inset-0 bg-background/80 dark:bg-dark-background/80 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-background dark:bg-dark-background border border-secondary dark:border-dark-secondary rounded-xl p-8 flex items-center gap-4 shadow-lg">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary dark:border-dark-primary"></div>
      <p className="text-text dark:text-dark-text font-medium">Loading jobs...</p>
    </div>
  </div>
);

const Jobs = () => {
  const { auth } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    location: 'all',
    experience: 'all'
  });
  const [userApplications, setUserApplications] = useState({});

  const API_BASE = 'https://aseam.acm.org/LMS/jobs'; // Update with actual endpoint
  const userId = auth?.user?.rollno || auth?.user?.id;

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      // Replace this with actual API call when backend is ready
      // const response = await fetch(`${API_BASE}/list`);
      // const data = await response.json();
      
      // For now, use mock data
      const mockJobs = [
        {
          id: '1',
          title: 'Junior Frontend Developer',
          company: 'Tech Innovations Inc.',
          location: 'Remote',
          category: 'Development',
          experience: 'Entry Level',
          salary: '$50,000 - $70,000',
          description: 'We are looking for a talented frontend developer to join our growing team. You will work on modern web applications using React and TypeScript.',
          requirements: ['React', 'JavaScript', 'CSS', 'HTML', 'Git'],
          postedDate: '2024-05-01',
          deadline: '2024-06-01',
          applicants: 24,
          applied: false
        },
        {
          id: '2',
          title: 'Backend Developer',
          company: 'CloudSoft Systems',
          location: 'New York, NY',
          category: 'Development',
          experience: 'Mid Level',
          salary: '$80,000 - $120,000',
          description: 'Join our backend team to build scalable APIs and microservices. We use Node.js and Python extensively.',
          requirements: ['Node.js', 'Python', 'REST APIs', 'SQL', 'Docker'],
          postedDate: '2024-04-28',
          deadline: '2024-05-28',
          applicants: 18,
          applied: false
        },
        {
          id: '3',
          title: 'Full Stack Developer',
          company: 'StartUp Ventures',
          location: 'San Francisco, CA',
          category: 'Development',
          experience: 'Mid Level',
          salary: '$90,000 - $140,000',
          description: 'Help us build the next generation of productivity tools. Work across the entire stack.',
          requirements: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
          postedDate: '2024-04-25',
          deadline: '2024-05-25',
          applicants: 32,
          applied: false
        },
        {
          id: '4',
          title: 'UI/UX Designer',
          company: 'DesignPro Co.',
          location: 'Remote',
          category: 'Design',
          experience: 'Entry Level',
          salary: '$45,000 - $65,000',
          description: 'Create beautiful and intuitive user interfaces for web and mobile applications.',
          requirements: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'CSS'],
          postedDate: '2024-04-30',
          deadline: '2024-05-30',
          applicants: 15,
          applied: false
        },
        {
          id: '5',
          title: 'Data Scientist',
          company: 'Analytics Plus',
          location: 'Boston, MA',
          category: 'Data Science',
          experience: 'Senior',
          salary: '$120,000 - $160,000',
          description: 'Work with large datasets and build machine learning models to drive business insights.',
          requirements: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow'],
          postedDate: '2024-04-22',
          deadline: '2024-05-22',
          applicants: 28,
          applied: false
        },
        {
          id: '6',
          title: 'DevOps Engineer',
          company: 'CloudScale Inc.',
          location: 'Remote',
          category: 'Infrastructure',
          experience: 'Mid Level',
          salary: '$85,000 - $130,000',
          description: 'Manage and optimize cloud infrastructure. Deploy and maintain containerized applications.',
          requirements: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform'],
          postedDate: '2024-04-20',
          deadline: '2024-05-20',
          applicants: 12,
          applied: false
        }
      ];

      setJobs(mockJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's applications
  const fetchUserApplications = async () => {
    if (!userId) return;

    try {
      // Replace this with actual API call when backend is ready
      // const response = await fetch(`${API_BASE}/user-applications/${userId}`);
      // const data = await response.json();
      
      setUserApplications({});
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  // Apply for a job
  const handleApplyJob = async (jobId) => {
    if (!userId) {
      alert('Please log in to apply for jobs');
      return;
    }

    try {
      // Replace this with actual API call when backend is ready
      // const response = await fetch(`${API_BASE}/apply`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ job_id: jobId, user_id: userId })
      // });

      // For now, just update local state
      setUserApplications(prev => ({
        ...prev,
        [jobId]: true
      }));

      setJobs(prevJobs =>
        prevJobs.map(job =>
          job.id === jobId ? { ...job, applied: true, applicants: job.applicants + 1 } : job
        )
      );

      alert('Applied successfully! Good luck! 🎉');
    } catch (error) {
      console.error('Error applying for job:', error);
      alert('Failed to apply for job. Please try again.');
    }
  };

  // Filter jobs based on selected filters
  const filteredJobs = jobs.filter(job => {
    return (
      (filters.category === 'all' || job.category === filters.category) &&
      (filters.location === 'all' || job.location === filters.location) &&
      (filters.experience === 'all' || job.experience === filters.experience)
    );
  });

  useEffect(() => {
    fetchJobs();
    if (userId) {
      fetchUserApplications();
    } else if (auth === null) {
      setLoading(false);
    }
  }, [userId, auth]);

  const handleBackToJobs = () => {
    setSelectedJob(null);
  };

  const handleJobSelect = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    setSelectedJob(job);
  };

  if (loading && jobs.length === 0) {
    return <LoadingOverlay />;
  }

  if (!auth || !userId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text dark:text-dark-text mb-4">
            Authentication Required
          </h2>
          <p className="text-text dark:text-dark-text">
            Please log in to view and apply for job opportunities.
          </p>
        </div>
      </div>
    );
  }

  if (selectedJob) {
    return (
      <JobDetails
        job={selectedJob}
        onBack={handleBackToJobs}
        onApply={handleApplyJob}
        hasApplied={userApplications[selectedJob.id] || selectedJob.applied}
      />
    );
  }

  const categories = ['all', ...new Set(jobs.map(j => j.category))];
  const locations = ['all', ...new Set(jobs.map(j => j.location))];
  const experiences = ['all', ...new Set(jobs.map(j => j.experience))];

  return (
    <div className="min-h-screen bg-background dark:bg-dark-background text-text dark:text-dark-text p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-8 h-8 text-primary dark:text-dark-primary" />
            <h1 className="text-3xl sm:text-4xl font-bold text-primary dark:text-dark-primary">
              Available Opportunities
            </h1>
          </div>
          <p className="text-text/70 dark:text-dark-text/70">
            Discover and apply for exciting job positions that match your skills and interests.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-secondary/10 dark:bg-dark-secondary/10 rounded-2xl p-4 sm:p-6 mb-8 border border-secondary/30 dark:border-dark-secondary/30">
          <h3 className="text-lg font-semibold mb-4 text-primary dark:text-dark-primary">Filter Jobs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-text dark:text-dark-text">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary dark:border-dark-secondary text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-text dark:text-dark-text">
                Location
              </label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary dark:border-dark-secondary text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>
                    {loc.charAt(0).toUpperCase() + loc.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience Filter */}
            <div>
              <label className="block text-sm font-medium mb-2 text-text dark:text-dark-text">
                Experience Level
              </label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary dark:border-dark-secondary text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {experiences.map(exp => (
                  <option key={exp} value={exp}>
                    {exp.charAt(0).toUpperCase() + exp.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Job Count */}
        <div className="mb-6">
          <p className="text-sm text-text/70 dark:text-dark-text/70">
            Showing {filteredJobs.length} of {jobs.length} opportunities
          </p>
        </div>

        {/* Jobs List */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onViewDetails={handleJobSelect}
                onApply={handleApplyJob}
                hasApplied={userApplications[job.id] || job.applied}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <Briefcase className="w-16 h-16 text-primary/30 dark:text-dark-primary/30 mb-4" />
            <p className="text-lg text-text/70 dark:text-dark-text/70">
              No jobs found matching your filters. Try adjusting your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
