// src/data/mockData.js

export const currentUser = {
  id: '1',
  name: 'Alex Chen',
  email: 'alex.chen@university.edu',
  avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
  level: 12,
  totalPoints: 2847,
  rank: 3
};

export const challenges = [
  {
    id: '1',
    title: 'Web Development Fundamentals',
    description: 'Master the basics of HTML, CSS, and JavaScript',
    points: 500,
    difficulty: 'easy',
    category: 'Development',
    completed: false,
    progress: 75,
    totalSubChallenges: 4,
    subChallenges: [
      {
        id: '1-1',
        title: 'HTML Structure',
        description: 'Create semantic HTML layouts',
        points: 100,
        completed: true,
        order: 1
      },
      {
        id: '1-2',
        title: 'CSS Styling',
        description: 'Style your HTML with modern CSS',
        points: 150,
        completed: true,
        order: 2
      },
      {
        id: '1-3',
        title: 'JavaScript Basics',
        description: 'Learn JavaScript fundamentals',
        points: 200,
        completed: true,
        order: 3
      },
      {
        id: '1-4',
        title: 'Responsive Design',
        description: 'Make your site mobile-friendly',
        points: 50,
        completed: false,
        order: 4
      }
    ]
  },
  {
    id: '2',
    title: 'React Framework Mastery',
    description: 'Build modern applications with React',
    points: 750,
    difficulty: 'medium',
    category: 'Development',
    completed: false,
    progress: 40,
    totalSubChallenges: 5,
    subChallenges: [
      {
        id: '2-1',
        title: 'Components & Props',
        description: 'Understanding React components',
        points: 150,
        completed: true,
        order: 1
      },
      {
        id: '2-2',
        title: 'State Management',
        description: 'Managing state with hooks',
        points: 200,
        completed: true,
        order: 2
      },
      {
        id: '2-3',
        title: 'API Integration',
        description: 'Fetching and displaying data',
        points: 150,
        completed: false,
        order: 3
      },
      {
        id: '2-4',
        title: 'Routing',
        description: 'Navigate between pages',
        points: 125,
        completed: false,
        order: 4
      },
      {
        id: '2-5',
        title: 'Deployment',
        description: 'Deploy your React app',
        points: 125,
        completed: false,
        order: 5
      }
    ]
  },
  {
    id: '3',
    title: 'Algorithm Design & Analysis',
    description: 'Solve complex problems with efficient algorithms',
    points: 1000,
    difficulty: 'hard',
    category: 'Algorithms',
    completed: false,
    progress: 20,
    totalSubChallenges: 6,
    subChallenges: [
      {
        id: '3-1',
        title: 'Time Complexity',
        description: 'Analyze algorithm efficiency',
        points: 150,
        completed: true,
        order: 1
      },
      {
        id: '3-2',
        title: 'Sorting Algorithms',
        description: 'Implement various sorting methods',
        points: 200,
        completed: false,
        order: 2
      },
      {
        id: '3-3',
        title: 'Graph Algorithms',
        description: 'Navigate complex data structures',
        points: 250,
        completed: false,
        order: 3
      },
      {
        id: '3-4',
        title: 'Dynamic Programming',
        description: 'Optimize recursive solutions',
        points: 200,
        completed: false,
        order: 4
      },
      {
        id: '3-5',
        title: 'Tree Traversal',
        description: 'Master tree data structures',
        points: 100,
        completed: false,
        order: 5
      },
      {
        id: '3-6',
        title: 'Advanced Optimization',
        description: 'Cutting-edge algorithm techniques',
        points: 100,
        completed: false,
        order: 6
      }
    ]
  }
];

export const leaderboard = [
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@university.edu',
    avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    level: 15,
    totalPoints: 3247,
    rank: 1
  },
  {
    id: '3',
    name: 'Michael Rodriguez',
    email: 'mike.r@university.edu',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    level: 14,
    totalPoints: 2956,
    rank: 2
  },
  currentUser,
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@university.edu',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    level: 11,
    totalPoints: 2634,
    rank: 4
  },
  {
    id: '5',
    name: 'David Kim',
    email: 'david.k@university.edu',
    avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    level: 10,
    totalPoints: 2401,
    rank: 5
  }
];

export const notifications = [
  {
    id: '1',
    title: 'New Challenge Available!',
    message: 'Machine Learning Foundations challenge is now live',
    type: 'challenge',
    timestamp: new Date('2025-01-09T10:30:00'),
    read: false
  },
  {
    id: '2',
    title: 'Rank Up!',
    message: 'Congratulations! You reached Level 12',
    type: 'achievement',
    timestamp: new Date('2025-01-08T15:45:00'),
    read: false
  },
  {
    id: '3',
    title: 'Weekly Leaderboard Update',
    message: 'You are currently #3 on the leaderboard',
    type: 'system',
    timestamp: new Date('2025-01-07T09:00:00'),
    read: true
  }
];

export const jobs = [
  {
    id: '1',
    title: 'Junior Frontend Developer',
    company: 'Tech Innovations Inc.',
    location: 'Remote',
    category: 'Development',
    experience: 'Entry Level',
    salary: '$50,000 - $70,000',
    description: 'We are looking for a talented frontend developer to join our growing team. You will work on modern web applications using React and TypeScript. This is an excellent opportunity to learn and grow your skills in a collaborative environment.',
    requirements: ['React', 'JavaScript', 'CSS', 'HTML', 'Git', 'REST APIs'],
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
    description: 'Join our backend team to build scalable APIs and microservices. We use Node.js and Python extensively. You will be responsible for designing and implementing robust backend solutions.',
    requirements: ['Node.js', 'Python', 'REST APIs', 'SQL', 'Docker', 'AWS'],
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
    description: 'Help us build the next generation of productivity tools. Work across the entire stack from database to user interface. Join a fast-paced startup culture with equity options.',
    requirements: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker', 'TypeScript'],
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
    description: 'Create beautiful and intuitive user interfaces for web and mobile applications. Work with product managers and developers to bring designs to life.',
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
    description: 'Work with large datasets and build machine learning models to drive business insights. Lead a team of junior data scientists and collaborate with stakeholders.',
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
    description: 'Manage and optimize cloud infrastructure. Deploy and maintain containerized applications. Improve CI/CD pipelines and infrastructure automation.',
    requirements: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform'],
    postedDate: '2024-04-20',
    deadline: '2024-05-20',
    applicants: 12,
    applied: false
  }
];

export const applications = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'Junior Frontend Developer',
    company: 'Tech Innovations Inc.',
    location: 'Remote',
    appliedDate: '2025-05-01',
    status: 'assessment', // applied, assessment, interview, selected, rejected
    assessments: [
      {
        id: 'a1',
        type: 'mcq',
        title: 'React Fundamentals MCQ',
        description: 'Test your knowledge of React basics including hooks, components, and state management.',
        duration: 30, // minutes
        totalQuestions: 10,
        passThreshold: 70,
        status: 'completed',
        score: 85,
        completedAt: '2025-05-02T14:30:00',
        questions: [
          {
            id: 1,
            question: 'What is the virtual DOM in React?',
            options: [
              'A lightweight copy of the real DOM',
              'A database for storing components',
              'A new HTML standard',
              'A React-specific browser feature'
            ],
            correct: 0
          },
          {
            id: 2,
            question: 'Which hook is used to handle side effects in React?',
            options: ['useState', 'useEffect', 'useContext', 'useReducer'],
            correct: 1
          },
          {
            id: 3,
            question: 'What does the key prop do in React lists?',
            options: [
              'Encrypts the component',
              'Helps React identify which items have changed',
              'Sets the component color',
              'Manages state'
            ],
            correct: 1
          },
          {
            id: 4,
            question: 'How do you pass data from parent to child in React?',
            options: ['State', 'Props', 'Context', 'LocalStorage'],
            correct: 1
          },
          {
            id: 5,
            question: 'What is the purpose of useCallback?',
            options: [
              'To memoize callback functions',
              'To call functions back',
              'To handle errors',
              'To store data'
            ],
            correct: 0
          }
        ]
      },
      {
        id: 'a2',
        type: 'coding',
        title: 'Two Sum Algorithm',
        description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to the target.',
        duration: 45,
        difficulty: 'easy',
        passThreshold: 70,
        status: 'pending',
        boilerplate: `def twoSum(nums, target):
    # Write your solution here
    pass`,
        example: {
          input: 'nums = [2, 7, 11, 15], target = 9',
          output: '[0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)'
        },
        constraints: [
          '2 <= nums.length <= 10^4',
          '-10^9 <= nums[i] <= 10^9',
          '-10^9 <= target <= 10^9',
          'Only one valid answer exists'
        ],
        testCases: [
          { input: '[2, 7, 11, 15], target=9', expected: '[0, 1]' },
          { input: '[3, 2, 4], target=6', expected: '[1, 2]' },
          { input: '[3, 3], target=6', expected: '[0, 1]' }
        ]
      }
    ],
    interviews: [
      {
        id: 'i1',
        type: 'HR',
        description: 'Initial conversation about your background and interest in the role.',
        scheduledDate: '2025-05-05T10:00:00',
        duration: 30,
        interviewerName: 'Sarah Johnson',
        meetingLink: 'https://meet.google.com/abc-defg-hij',
        status: 'pending'
      },
      {
        id: 'i2',
        type: 'Technical',
        description: 'Technical assessment covering React, CSS, and JavaScript concepts.',
        scheduledDate: '2025-05-07T14:00:00',
        duration: 60,
        interviewerName: 'John Smith',
        meetingLink: 'https://meet.google.com/xyz-uvwx-yz',
        status: 'pending'
      }
    ]
  },
  {
    id: '2',
    jobId: '2',
    jobTitle: 'Backend Developer',
    company: 'CloudSoft Systems',
    location: 'New York, NY',
    appliedDate: '2025-05-02',
    status: 'interview',
    assessments: [
      {
        id: 'a3',
        type: 'mcq',
        title: 'Backend Development MCQ',
        duration: 40,
        totalQuestions: 12,
        passThreshold: 75,
        status: 'completed',
        score: 92,
        completedAt: '2025-05-03T11:00:00'
      },
      {
        id: 'a4',
        type: 'coding',
        title: 'Palindrome Check',
        duration: 30,
        difficulty: 'easy',
        passThreshold: 70,
        status: 'completed',
        score: 100,
        completedAt: '2025-05-03T12:00:00',
        boilerplate: `def isPalindrome(s):
    # Write your solution here
    pass`,
        example: {
          input: 's = "racecar"',
          output: 'True'
        },
        constraints: [
          '1 <= s.length <= 2 * 10^5',
          's consists only of lowercase letters'
        ],
        testCases: [
          { input: '"racecar"', expected: 'True' },
          { input: '"hello"', expected: 'False' },
          { input: '"a"', expected: 'True' }
        ]
      }
    ],
    interviews: [
      {
        id: 'i3',
        type: 'Technical',
        description: 'Deep dive into system design and architecture.',
        scheduledDate: '2025-05-06T15:00:00',
        duration: 90,
        interviewerName: 'Michael Chen',
        meetingLink: 'https://meet.google.com/abc-xyz-123',
        status: 'pending'
      }
    ]
  },
  {
    id: '3',
    jobId: '3',
    jobTitle: 'Full Stack Developer',
    company: 'StartUp Ventures',
    location: 'San Francisco, CA',
    appliedDate: '2025-04-25',
    status: 'selected',
    assessments: [
      {
        id: 'a5',
        type: 'mcq',
        title: 'Full Stack MCQ',
        duration: 50,
        totalQuestions: 15,
        passThreshold: 70,
        status: 'completed',
        score: 88,
        completedAt: '2025-04-26T10:30:00'
      },
      {
        id: 'a6',
        type: 'coding',
        title: 'Array Sum',
        duration: 20,
        difficulty: 'easy',
        passThreshold: 70,
        status: 'completed',
        score: 100,
        completedAt: '2025-04-26T11:30:00',
        boilerplate: `def arraySum(arr):
    # Write your solution here
    pass`,
        example: {
          input: 'arr = [1, 2, 3, 4, 5]',
          output: '15'
        },
        constraints: [
          '1 <= arr.length <= 10^5',
          '-10^9 <= arr[i] <= 10^9'
        ],
        testCases: [
          { input: '[1, 2, 3, 4, 5]', expected: '15' },
          { input: '[10, 20, 30]', expected: '60' },
          { input: '[0]', expected: '0' }
        ]
      }
    ],
    interviews: [
      {
        id: 'i4',
        type: 'HR',
        description: 'Final HR round to discuss offer and benefits.',
        scheduledDate: '2025-05-08T09:00:00',
        duration: 30,
        interviewerName: 'Emily Rodriguez',
        meetingLink: 'https://meet.google.com/final-hr-123',
        status: 'completed'
      }
    ]
  }
];