import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Phone, MapPin, Award, BookOpen, Upload, Save, Edit2, X, Plus, CheckCircle } from 'lucide-react';

const Profile = () => {
  const { auth } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');

  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    headline: '',
    summary: '',
    skills: [],
    experience: '',
    education: '',
    resume: null
  });

  const userId = auth?.user?.rollno || auth?.user?.id;

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      // Replace with actual API call when backend is ready
      // const response = await fetch(`/api/user/${userId}/profile`);
      // const data = await response.json();

      // For now, use mock data with auth info
      const mockProfile = {
        fullName: auth?.user?.name || 'John Doe',
        email: auth?.user?.email || 'john.doe@university.edu',
        phone: '+1-555-0123',
        location: 'San Francisco, CA',
        headline: 'Computer Science Student | Web Developer',
        summary: 'Passionate about building scalable web applications. Experienced in React, Node.js, and cloud technologies.',
        skills: ['React', 'JavaScript', 'Node.js', 'Python', 'AWS'],
        experience: '2+ years',
        education: 'Bachelor of Science in Computer Science',
        resume: null
      };

      setProfileData(mockProfile);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save profile changes
  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      // Replace with actual API call when backend is ready
      // const formData = new FormData();
      // Object.keys(profileData).forEach(key => {
      //   if (key === 'skills') {
      //     formData.append(key, JSON.stringify(profileData[key]));
      //   } else {
      //     formData.append(key, profileData[key]);
      //   }
      // });
      // const response = await fetch(`/api/user/${userId}/profile`, {
      //   method: 'PUT',
      //   body: formData
      // });

      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add skill
  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  // Remove skill
  const handleRemoveSkill = (skillToRemove) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  // Handle resume upload
  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFile(file);
      setResumeFileName(file.name);
      setProfileData(prev => ({
        ...prev,
        resume: file
      }));
    }
  };

  useEffect(() => {
    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  if (!auth || !userId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-text dark:text-dark-text mb-4">
            Authentication Required
          </h2>
          <p className="text-text dark:text-dark-text">
            Please log in to view and edit your profile.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-dark-background text-text dark:text-dark-text p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-8 h-8 text-primary dark:text-dark-primary" />
            <h1 className="text-3xl sm:text-4xl font-bold text-primary dark:text-dark-primary">
              My Profile
            </h1>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              isEditing
                ? 'bg-red-500/20 dark:bg-red-900/30 text-red-600 dark:text-red-300 hover:bg-red-500/30'
                : 'bg-primary dark:bg-dark-primary text-background dark:text-dark-background hover:opacity-90'
            }`}
          >
            {isEditing ? (
              <>
                <X className="w-4 h-4" />
                Cancel
              </>
            ) : (
              <>
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </>
            )}
          </button>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-green-500/20 dark:bg-green-900/30 border border-green-500 dark:border-green-700 rounded-lg flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              <p className="text-green-700 dark:text-green-300 font-medium">
                Profile updated successfully!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-secondary/5 dark:bg-dark-secondary/5 rounded-2xl border border-secondary/30 dark:border-dark-secondary/30 p-6 sm:p-8"
        >
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary dark:border-dark-primary"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2">
                  Full Name *
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="fullName"
                    value={profileData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <p className="text-lg font-semibold text-primary dark:text-dark-primary">
                    {profileData.fullName}
                  </p>
                )}
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email *
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number *
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      placeholder="+1-555-0000"
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.phone}</p>
                  )}
                </div>
              </div>

              {/* Location and Headline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location *
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="location"
                      value={profileData.location}
                      onChange={handleInputChange}
                      placeholder="City, Country"
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.location}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Professional Headline *
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="headline"
                      value={profileData.headline}
                      onChange={handleInputChange}
                      placeholder="e.g., Frontend Developer at Tech Inc."
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.headline}</p>
                  )}
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2">
                  Professional Summary
                </label>
                {isEditing ? (
                  <textarea
                    name="summary"
                    value={profileData.summary}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself, your experience, and what you're looking for..."
                    rows="4"
                    className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <p className="text-text/80 dark:text-dark-text/80 whitespace-pre-wrap">
                    {profileData.summary || 'No summary provided'}
                  </p>
                )}
              </div>

              {/* Experience and Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Experience Level *
                  </label>
                  {isEditing ? (
                    <select
                      name="experience"
                      value={profileData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select experience level</option>
                      <option value="Entry Level">Entry Level</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="2-5 years">2-5 years</option>
                      <option value="5+ years">5+ years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.experience}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text dark:text-dark-text mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Education *
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="education"
                      value={profileData.education}
                      onChange={handleInputChange}
                      placeholder="e.g., B.S. in Computer Science"
                      className="w-full px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  ) : (
                    <p className="text-text/80 dark:text-dark-text/80">{profileData.education}</p>
                  )}
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-text dark:text-dark-text mb-3">
                  Skills *
                </label>
                <div className="space-y-3">
                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {profileData.skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 dark:bg-dark-primary/10 text-primary dark:text-dark-primary border border-primary/30 dark:border-dark-primary/30"
                      >
                        <span className="text-sm font-medium">{skill}</span>
                        {isEditing && (
                          <button
                            onClick={() => handleRemoveSkill(skill)}
                            className="text-primary/60 dark:text-dark-primary/60 hover:text-primary dark:hover:text-dark-primary"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Add Skill Input */}
                  {isEditing && (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        placeholder="Add a skill (press Enter)"
                        className="flex-1 px-4 py-2 rounded-lg bg-background dark:bg-dark-background border border-secondary/30 dark:border-dark-secondary/30 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        onClick={handleAddSkill}
                        className="px-4 py-2 rounded-lg bg-secondary/20 dark:bg-dark-secondary/20 text-secondary dark:text-dark-secondary hover:bg-secondary/30 transition-colors font-semibold flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-sm font-semibold text-text dark:text-dark-text mb-3 flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Resume
                </label>
                {isEditing ? (
                  <div className="border-2 border-dashed border-secondary/30 dark:border-dark-secondary/30 rounded-lg p-6 text-center hover:border-secondary/50 dark:hover:border-dark-secondary/50 transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      className="hidden"
                      id="resume-upload"
                    />
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-primary dark:text-dark-primary" />
                      <p className="font-semibold text-text dark:text-dark-text mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-text/60 dark:text-dark-text/60">
                        PDF, DOC, or DOCX (Max 5MB)
                      </p>
                    </label>
                  </div>
                ) : null}
                {resumeFileName && (
                  <div className="mt-3 p-3 bg-green-500/10 dark:bg-green-900/20 rounded-lg border border-green-500/30 dark:border-green-700/30 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">
                      {resumeFileName}
                    </p>
                  </div>
                )}
              </div>

              {/* Save Button */}
              {isEditing && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  onClick={handleSaveProfile}
                  disabled={loading}
                  className="w-full mt-8 px-6 py-3 rounded-lg bg-primary dark:bg-dark-primary text-background dark:text-dark-background hover:opacity-90 transition-all font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-5 h-5" />
                  {loading ? 'Saving...' : 'Save Profile'}
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;