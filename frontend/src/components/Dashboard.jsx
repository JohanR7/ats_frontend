import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, ClipboardList, User, CheckCircle, Clock, AlertCircle, 
  TrendingUp, ArrowRight, Calendar, FileText, Code2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from "react-router-dom";
import { applications } from '../data/mockData';

const Dashboard = () => {
  const { auth } = useAuth();

  // Calculate application stats
  const applicationStats = {
    total: applications.length,
    applied: applications.filter(app => app.status === 'applied').length,
    assessment: applications.filter(app => app.status === 'assessment').length,
    interview: applications.filter(app => app.status === 'interview').length,
    selected: applications.filter(app => app.status === 'selected').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  // Get recent applications (latest 3)
  const recentApplications = applications.slice(0, 3);

  // Get pending assessments
  const pendingAssessments = applications.flatMap(app => 
    (app.assessments || []).map(assessment => ({
      ...assessment,
      jobTitle: app.jobTitle,
      company: app.company,
      applicationId: app.id
    }))
  ).filter(a => a.status === 'pending').slice(0, 2);

  // Get upcoming interviews
  const upcomingInterviews = applications.flatMap(app =>
    (app.interviews || []).map(interview => ({
      ...interview,
      jobTitle: app.jobTitle,
      company: app.company
    }))
  ).slice(0, 2);

  const statCards = [
    { icon: Briefcase, label: 'Total Applications', value: applicationStats.total, color: 'primary' },
    { icon: Clock, label: 'In Assessment', value: applicationStats.assessment, color: 'secondary' },
    { icon: Calendar, label: 'Interviews', value: applicationStats.interview, color: 'accent' },
    { icon: CheckCircle, label: 'Selected', value: applicationStats.selected, color: 'green-500' }
  ];

  const quickActions = [
    { icon: Briefcase, label: 'Browse Jobs', link: '/jobs', desc: 'Find new opportunities' },
    { icon: ClipboardList, label: 'Applications', link: '/applications', desc: 'Track your progress' },
    { icon: User, label: 'My Profile', link: '/profile', desc: 'Update your resume' }
  ];

  return (
    <div className="space-y-6 bg-background dark:bg-dark-background text-text dark:text-dark-text min-h-screen">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary/10 dark:from-dark-primary/10 to-secondary/10 dark:to-dark-secondary/10 backdrop-blur-sm border border-primary/20 dark:border-dark-primary/20 rounded-2xl p-8"
      >
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-primary/20 dark:bg-dark-primary/20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-primary dark:text-dark-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-text dark:text-dark-text">
              Welcome back, {auth?.user?.name || 'Candidate'}!
            </h1>
            <p className="text-primary dark:text-dark-primary mt-1">Track your job applications and interview progress</p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6 hover:border-primary/50 dark:hover:border-dark-primary/50 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                stat.color.includes('green')
                  ? 'bg-green-500/20'
                  : stat.color === 'primary'
                  ? 'bg-primary/20 dark:bg-dark-primary/20'
                  : stat.color === 'secondary'
                  ? 'bg-secondary/20 dark:bg-dark-secondary/20'
                  : 'bg-accent/20 dark:bg-dark-accent/20'
              }`}>
                <stat.icon className={`w-5 h-5 ${
                  stat.color.includes('green')
                    ? 'text-green-600'
                    : stat.color === 'primary'
                    ? 'text-primary dark:text-dark-primary'
                    : stat.color === 'secondary'
                    ? 'text-secondary dark:text-dark-secondary'
                    : 'text-accent dark:text-dark-accent'
                }`} />
              </div>
              <span className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</span>
            </div>
            <p className="text-3xl font-bold text-text dark:text-dark-text">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text dark:text-dark-text">Recent Applications</h2>
            <Link to="/applications" className="flex items-center gap-2 text-primary dark:text-dark-primary hover:opacity-80 transition-opacity">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentApplications.length > 0 ? (
              recentApplications.map((app, idx) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="p-4 bg-gray-100/70 dark:bg-gray-800/70 rounded-lg hover:bg-gray-200/90 dark:hover:bg-gray-700/90 transition-all duration-200 border-l-4 border-primary dark:border-dark-primary"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text dark:text-dark-text">{app.jobTitle}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{app.company} • {app.location}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      app.status === 'applied' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                      app.status === 'assessment' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                      app.status === 'interview' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' :
                      app.status === 'selected' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                      'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    }`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No applications yet. <Link to="/jobs" className="text-primary dark:text-dark-primary hover:underline">Browse jobs</Link></p>
            )}
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6"
        >
          <h2 className="text-xl font-bold text-text dark:text-dark-text mb-6">Application Status</h2>
          <div className="space-y-4">
            {[
              { label: 'Applied', value: applicationStats.applied, color: 'bg-blue-500' },
              { label: 'Assessment', value: applicationStats.assessment, color: 'bg-yellow-500' },
              { label: 'Interview', value: applicationStats.interview, color: 'bg-purple-500' },
              { label: 'Selected', value: applicationStats.selected, color: 'bg-green-500' },
              { label: 'Rejected', value: applicationStats.rejected, color: 'bg-red-500' }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">{item.label}</span>
                  <span className="font-bold text-text dark:text-dark-text">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${item.color}`}
                    style={{ width: `${(item.value / applicationStats.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Pending Assessments & Upcoming Interviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Assessments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-secondary dark:text-dark-secondary" />
            <h2 className="text-xl font-bold text-text dark:text-dark-text">Pending Assessments</h2>
          </div>
          {pendingAssessments.length > 0 ? (
            <div className="space-y-3">
              {pendingAssessments.map((assessment, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="p-4 bg-secondary/10 dark:bg-dark-secondary/10 rounded-lg border border-secondary/30 dark:border-dark-secondary/30"
                >
                  <p className="font-semibold text-text dark:text-dark-text">{assessment.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{assessment.company}</p>
                  <p className="text-xs text-secondary dark:text-dark-secondary mt-2 font-medium">Duration: {assessment.duration} mins • Type: {assessment.type.toUpperCase()}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No pending assessments</p>
          )}
        </motion.div>

        {/* Upcoming Interviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-6 h-6 text-accent dark:text-dark-accent" />
            <h2 className="text-xl font-bold text-text dark:text-dark-text">Upcoming Interviews</h2>
          </div>
          {upcomingInterviews.length > 0 ? (
            <div className="space-y-3">
              {upcomingInterviews.map((interview, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="p-4 bg-accent/10 dark:bg-dark-accent/10 rounded-lg border border-accent/30 dark:border-dark-accent/30"
                >
                  <p className="font-semibold text-text dark:text-dark-text">{interview.type} Interview</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{interview.company}</p>
                  <p className="text-xs text-accent dark:text-dark-accent mt-2 font-medium">Interviewer: {interview.interviewerName}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No scheduled interviews</p>
          )}
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/60 dark:bg-dark-background/50 backdrop-blur-sm border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-6"
      >
        <h2 className="text-xl font-bold text-text dark:text-dark-text mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, idx) => (
            <Link
              key={idx}
              to={action.link}
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-primary/10 dark:from-dark-primary/10 to-secondary/10 dark:to-dark-secondary/10 border border-primary/20 dark:border-dark-primary/20 rounded-lg hover:border-primary/50 dark:hover:border-dark-primary/50 hover:shadow-lg transition-all duration-200 group"
            >
              <action.icon className="w-8 h-8 text-primary dark:text-dark-primary group-hover:scale-110 transition-transform duration-200" />
              <div className="flex-1">
                <p className="text-text dark:text-dark-text font-semibold">{action.label}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{action.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-primary dark:text-dark-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;