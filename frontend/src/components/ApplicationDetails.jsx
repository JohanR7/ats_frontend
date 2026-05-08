import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, MapPin, Calendar, DollarSign, CheckCircle, AlertCircle, Clock, Briefcase, Code } from 'lucide-react';
import MCQAssessment from './MCQAssessment';
import CodingAssessment from './CodingAssessment';
import InterviewSession from './InterviewSession';

const ApplicationDetails = ({ application, onBack }) => {
  const [activeMCQ, setActiveMCQ] = useState(null);
  const [activeCoding, setActiveCoding] = useState(null);
  const [activeInterview, setActiveInterview] = useState(null);

  if (activeMCQ) {
    return (
      <MCQAssessment
        assessment={activeMCQ}
        application={application}
        onBack={() => setActiveMCQ(null)}
      />
    );
  }

  if (activeCoding) {
    return (
      <CodingAssessment
        assessment={activeCoding}
        application={application}
        onBack={() => setActiveCoding(null)}
      />
    );
  }

  if (activeInterview) {
    return (
      <InterviewSession
        interview={activeInterview}
        application={application}
        onBack={() => setActiveInterview(null)}
      />
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 dark:bg-green-900/30 border-green-500 dark:border-green-700 text-green-700 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-500/20 dark:bg-yellow-900/30 border-yellow-500 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300';
      case 'failed':
        return 'bg-red-500/20 dark:bg-red-900/30 border-red-500 dark:border-red-700 text-red-700 dark:text-red-300';
      default:
        return 'bg-gray-500/20 dark:bg-gray-900/30 border-gray-500 dark:border-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const getMainStatusColor = (status) => {
    switch (status) {
      case 'selected':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700';
      case 'interview':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700';
      case 'assessment':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-700';
      default:
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700';
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      applied: 'Application Submitted',
      assessment: 'Assessment Pending',
      interview: 'Interview Stage',
      selected: 'Selected',
      rejected: 'Not Selected'
    };
    return labels[status] || 'Pending';
  };

  return (
    <div className="min-h-screen bg-background dark:bg-dark-background text-text dark:text-dark-text">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/90 dark:bg-dark-background/90 backdrop-blur-md border-b border-secondary/20 dark:border-dark-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-primary dark:text-dark-primary hover:opacity-70 transition-opacity font-semibold"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Applications
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Job Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-secondary/5 dark:bg-dark-secondary/5 rounded-3xl border border-secondary/30 dark:border-dark-secondary/30 p-8 mb-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-primary dark:text-dark-primary mb-2">
                {application.jobTitle}
              </h1>
              <p className="text-xl text-text/70 dark:text-dark-text/70 mb-4">
                {application.company}
              </p>
            </div>
            <div className={`px-6 py-2 rounded-full font-bold text-lg ${getMainStatusColor(application.status)}`}>
              {getStatusLabel(application.status)}
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-background dark:bg-dark-background rounded-xl p-4 border border-secondary/20 dark:border-dark-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-primary dark:text-dark-primary" />
                <span className="text-sm text-text/60 dark:text-dark-text/60">Location</span>
              </div>
              <p className="font-semibold text-text dark:text-dark-text">{application.location}</p>
            </div>

            <div className="bg-background dark:bg-dark-background rounded-xl p-4 border border-secondary/20 dark:border-dark-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-primary dark:text-dark-primary" />
                <span className="text-sm text-text/60 dark:text-dark-text/60">Applied</span>
              </div>
              <p className="font-semibold text-text dark:text-dark-text">
                {new Date(application.appliedDate).toLocaleDateString()}
              </p>
            </div>

            <div className="bg-background dark:bg-dark-background rounded-xl p-4 border border-secondary/20 dark:border-dark-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-5 h-5 text-primary dark:text-dark-primary" />
                <span className="text-sm text-text/60 dark:text-dark-text/60">Assessments</span>
              </div>
              <p className="font-semibold text-text dark:text-dark-text">
                {application.assessments?.length || 0}
              </p>
            </div>

            <div className="bg-background dark:bg-dark-background rounded-xl p-4 border border-secondary/20 dark:border-dark-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-primary dark:text-dark-primary" />
                <span className="text-sm text-text/60 dark:text-dark-text/60">Interviews</span>
              </div>
              <p className="font-semibold text-text dark:text-dark-text">
                {application.interviews?.length || 0}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Assessment Rounds */}
        {application.assessments && application.assessments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-primary dark:text-dark-primary mb-6">
              Assessment Rounds
            </h2>
            <div className="space-y-4">
              {application.assessments.map((assessment, idx) => (
                <motion.div
                  key={assessment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl p-6 border-2 ${getStatusColor(assessment.status)}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {assessment.type === 'coding' && <Code className="w-5 h-5" />}
                        <h3 className="text-xl font-bold">{assessment.title}</h3>
                        {assessment.type === 'coding' && (
                          <span className="text-xs px-2 py-1 bg-primary/20 dark:bg-dark-primary/20 text-primary dark:text-dark-primary rounded">
                            Python
                          </span>
                        )}
                      </div>
                      <p className="text-sm opacity-80 mb-4">{assessment.description}</p>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                        {assessment.type === 'mcq' && (
                          <div>
                            <span className="opacity-70">Questions:</span>
                            <p className="font-semibold">{assessment.totalQuestions}</p>
                          </div>
                        )}
                        <div>
                          <span className="opacity-70">Duration:</span>
                          <p className="font-semibold">{assessment.duration} mins</p>
                        </div>
                        {assessment.type === 'mcq' && (
                          <div>
                            <span className="opacity-70">Scheduled:</span>
                            <p className="font-semibold">
                              {new Date(assessment.scheduledDate).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                        <div>
                          <span className="opacity-70">Pass Threshold:</span>
                          <p className="font-semibold">{assessment.passThreshold}%</p>
                        </div>
                        {assessment.type === 'coding' && (
                          <div>
                            <span className="opacity-70">Difficulty:</span>
                            <p className="font-semibold capitalize">{assessment.difficulty}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-shrink-0 ml-4 text-right">
                      {assessment.status === 'completed' && assessment.score !== null ? (
                        <div>
                          <p className="text-sm opacity-70 mb-1">Your Score</p>
                          <p className={`text-3xl font-bold ${assessment.score >= assessment.passThreshold ? '' : 'text-red-600'}`}>
                            {assessment.score}%
                          </p>
                          {assessment.score >= assessment.passThreshold ? (
                            <CheckCircle className="w-6 h-6 mt-2 mx-auto text-green-600 dark:text-green-400" />
                          ) : (
                            <AlertCircle className="w-6 h-6 mt-2 mx-auto text-red-600 dark:text-red-400" />
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {assessment.status === 'pending' && (
                    <button
                      onClick={() => {
                        if (assessment.type === 'coding') {
                          setActiveCoding(assessment);
                        } else {
                          setActiveMCQ(assessment);
                        }
                      }}
                      className="mt-4 px-6 py-2 rounded-lg bg-primary dark:bg-dark-primary text-background dark:text-dark-background hover:opacity-90 transition-all font-semibold"
                    >
                      {assessment.type === 'coding' ? '💻 Start Coding Challenge' : 'Start Assessment'}
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Interview Sessions */}
        {application.interviews && application.interviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-primary dark:text-dark-primary mb-6">
              Interview Sessions
            </h2>
            <div className="space-y-4">
              {application.interviews.map((interview, idx) => (
                <motion.div
                  key={interview.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl p-6 border-2 ${getStatusColor(interview.status)}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">
                        {interview.type} Interview
                      </h3>
                      <p className="text-sm opacity-70 mb-4">{interview.description}</p>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                        <div>
                          <span className="opacity-70">Date:</span>
                          <p className="font-semibold">
                            {new Date(interview.scheduledDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <span className="opacity-70">Time:</span>
                          <p className="font-semibold">
                            {new Date(interview.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        <div>
                          <span className="opacity-70">Duration:</span>
                          <p className="font-semibold">{interview.duration} mins</p>
                        </div>
                        <div>
                          <span className="opacity-70">Interviewer:</span>
                          <p className="font-semibold">{interview.interviewerName}</p>
                        </div>
                      </div>
                    </div>

                    {interview.status === 'completed' && (
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 ml-4" />
                    )}
                  </div>

                  {interview.status === 'pending' && (
                    <button
                      onClick={() => setActiveInterview(interview)}
                      className="mt-4 px-6 py-2 rounded-lg bg-primary dark:bg-dark-primary text-background dark:text-dark-background hover:opacity-90 transition-all font-semibold"
                    >
                      Join Interview
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default ApplicationDetails;
