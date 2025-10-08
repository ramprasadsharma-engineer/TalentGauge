import { Course, Instructor } from '../types/course';

const instructors: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    title: 'Senior HR Manager & Interview Coach',
    rating: 4.9,
    students: 12500,
    bio: 'Former Google recruiter with 10+ years experience in talent acquisition and interview coaching.'
  },
  {
    id: 'inst-2',
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    title: 'Communication & Public Speaking Expert',
    rating: 4.8,
    students: 8900,
    bio: 'Professional speaker and communication coach helping professionals excel in interviews and presentations.'
  },
  {
    id: 'inst-3',
    name: 'Dr. Amanda Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    title: 'Lead Data Scientist at TechCorp',
    rating: 4.9,
    students: 15600,
    bio: 'PhD in Computer Science, leading data science teams and mentoring aspiring data scientists for 8+ years.'
  },
  {
    id: 'inst-4',
    name: 'Alex Thompson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    title: 'ML Engineer & AI Research Lead',
    rating: 4.7,
    students: 11200,
    bio: 'Former Tesla ML engineer, now leading AI research at Stanford. Expert in practical machine learning applications.'
  },
  {
    id: 'inst-5',
    name: 'Jessica Park',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    title: 'Senior UX Designer at Apple',
    rating: 4.8,
    students: 9800,
    bio: 'Award-winning UX designer with experience at Apple, Airbnb, and Spotify. Passionate about design education.'
  }
];

export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: 'How to Speak in Interviews',
    subtitle: 'Master the Art of Confident Communication',
    description: 'Learn proven techniques to speak confidently, clearly, and persuasively in any interview setting. This comprehensive course covers verbal and non-verbal communication strategies that will set you apart from other candidates.',
    instructor: instructors[1],
    category: 'Interview Skills',
    level: 'Beginner',
    rating: 4.8,
    studentsEnrolled: 8900,
    duration: '6 hours',
    skills: ['Public Speaking', 'Confidence Building', 'Verbal Communication', 'Body Language', 'Interview Techniques'],
    thumbnail: 'https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=400&h=250&fit=crop',
    price: 79,
    isEnrolled: false,
    progress: 0,
    certificate: true,
    modules: [
      {
        id: 'mod-1-1',
        title: 'Fundamentals of Interview Communication',
        description: 'Master the basics of effective interview communication',
        estimatedTime: 2,
        lessons: [
          {
            id: 'lesson-1-1-1',
            title: 'Introduction to Interview Communication',
            duration: 15,
            type: 'video',
            isCompleted: false,
            videoUrl: 'https://example.com/video1'
          },
          {
            id: 'lesson-1-1-2',
            title: 'Understanding Your Audience',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-1-3',
            title: 'First Impressions Matter',
            duration: 18,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-1-4',
            title: 'Communication Fundamentals Quiz',
            duration: 10,
            type: 'quiz',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-1-2',
        title: 'Verbal Communication Mastery',
        description: 'Develop clear, confident speaking patterns',
        estimatedTime: 2.5,
        lessons: [
          {
            id: 'lesson-1-2-1',
            title: 'Voice Control and Tone',
            duration: 25,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-2-2',
            title: 'Pace and Clarity Techniques',
            duration: 22,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-2-3',
            title: 'Eliminating Filler Words',
            duration: 18,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-2-4',
            title: 'Practice Exercise: Record Yourself',
            duration: 30,
            type: 'assignment',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-1-3',
        title: 'Advanced Speaking Techniques',
        description: 'Master advanced techniques for impactful communication',
        estimatedTime: 1.5,
        lessons: [
          {
            id: 'lesson-1-3-1',
            title: 'Storytelling in Interviews',
            duration: 28,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-3-2',
            title: 'Handling Difficult Questions',
            duration: 24,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-1-3-3',
            title: 'Final Speaking Assessment',
            duration: 20,
            type: 'assignment',
            isCompleted: false
          }
        ]
      }
    ]
  },
  {
    id: 'course-2',
    title: 'How to Face Interviews',
    subtitle: 'Complete Interview Preparation Masterclass',
    description: 'From preparation to follow-up, learn everything you need to ace any interview. This course covers research techniques, common questions, and strategies for different interview formats.',
    instructor: instructors[0],
    category: 'Interview Skills',
    level: 'Intermediate',
    rating: 4.9,
    studentsEnrolled: 12500,
    duration: '8 hours',
    skills: ['Interview Preparation', 'Research Techniques', 'Question Handling', 'Follow-up Strategies', 'Confidence Building'],
    thumbnail: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop',
    price: 99,
    isEnrolled: true,
    progress: 35,
    certificate: true,
    modules: [
      {
        id: 'mod-2-1',
        title: 'Pre-Interview Preparation',
        description: 'Master the art of thorough interview preparation',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-2-1-1',
            title: 'Research the Company and Role',
            duration: 30,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-2-1-2',
            title: 'Analyzing Job Descriptions',
            duration: 25,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-2-1-3',
            title: 'Preparing Your STAR Stories',
            duration: 35,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-1-4',
            title: 'Mock Interview Planning',
            duration: 20,
            type: 'assignment',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-2-2',
        title: 'During the Interview',
        description: 'Navigate the interview with confidence and skill',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-2-2-1',
            title: 'First 5 Minutes Strategy',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-2-2',
            title: 'Behavioral Questions Mastery',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-2-3',
            title: 'Technical Question Approaches',
            duration: 35,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-2-4',
            title: 'Asking Great Questions',
            duration: 25,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-2-3',
        title: 'Post-Interview Success',
        description: 'Maximize your chances with proper follow-up',
        estimatedTime: 2,
        lessons: [
          {
            id: 'lesson-2-3-1',
            title: 'Thank You Note Best Practices',
            duration: 15,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-3-2',
            title: 'Following Up Professionally',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-2-3-3',
            title: 'Negotiation Strategies',
            duration: 30,
            type: 'video',
            isCompleted: false
          }
        ]
      }
    ]
  },
  {
    id: 'course-3',
    title: 'Data Science Roadmap',
    subtitle: 'Complete Path from Beginner to Professional',
    description: 'Navigate your journey into data science with this comprehensive roadmap. Learn the essential skills, tools, and career strategies needed to become a successful data scientist.',
    instructor: instructors[2],
    category: 'Career Roadmap',
    level: 'Beginner',
    rating: 4.9,
    studentsEnrolled: 15600,
    duration: '12 hours',
    skills: ['Python', 'Statistics', 'Machine Learning', 'Data Visualization', 'SQL', 'Career Planning'],
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    price: 149,
    isEnrolled: true,
    progress: 60,
    certificate: true,
    modules: [
      {
        id: 'mod-3-1',
        title: 'Data Science Fundamentals',
        description: 'Understanding the data science landscape',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-3-1-1',
            title: 'What is Data Science?',
            duration: 20,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-3-1-2',
            title: 'Data Science vs Analytics vs ML',
            duration: 25,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-3-1-3',
            title: 'Career Paths in Data Science',
            duration: 30,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-3-1-4',
            title: 'Industry Landscape Overview',
            duration: 25,
            type: 'reading',
            isCompleted: true
          }
        ]
      },
      {
        id: 'mod-3-2',
        title: 'Essential Technical Skills',
        description: 'Core programming and statistical skills',
        estimatedTime: 4,
        lessons: [
          {
            id: 'lesson-3-2-1',
            title: 'Python for Data Science',
            duration: 45,
            type: 'video',
            isCompleted: true
          },
          {
            id: 'lesson-3-2-2',
            title: 'Statistics and Probability',
            duration: 50,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-2-3',
            title: 'SQL for Data Analysis',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-2-4',
            title: 'Data Visualization Tools',
            duration: 35,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-3-3',
        title: 'Building Your Portfolio',
        description: 'Create projects that showcase your skills',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-3-3-1',
            title: 'Portfolio Project Strategy',
            duration: 25,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-3-2',
            title: 'End-to-End Project Walkthrough',
            duration: 60,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-3-3',
            title: 'GitHub and Documentation',
            duration: 30,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-3-4',
        title: 'Career Transition Strategies',
        description: 'Successfully transition into data science roles',
        estimatedTime: 2,
        lessons: [
          {
            id: 'lesson-3-4-1',
            title: 'Resume for Data Science',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-4-2',
            title: 'Networking in Data Science',
            duration: 25,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-3-4-3',
            title: 'Interview Preparation',
            duration: 30,
            type: 'video',
            isCompleted: false
          }
        ]
      }
    ]
  },
  {
    id: 'course-4',
    title: 'Machine Learning Roadmap',
    subtitle: 'From Theory to Production-Ready ML Systems',
    description: 'Master machine learning from fundamentals to advanced topics. Learn to build, deploy, and maintain ML systems in production environments.',
    instructor: instructors[3],
    category: 'Career Roadmap',
    level: 'Intermediate',
    rating: 4.7,
    studentsEnrolled: 11200,
    duration: '15 hours',
    skills: ['Machine Learning', 'Deep Learning', 'MLOps', 'Python', 'TensorFlow', 'Model Deployment'],
    thumbnail: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=250&fit=crop',
    price: 179,
    isEnrolled: false,
    progress: 0,
    certificate: true,
    modules: [
      {
        id: 'mod-4-1',
        title: 'ML Fundamentals & Math',
        description: 'Mathematical foundations and core concepts',
        estimatedTime: 4,
        lessons: [
          {
            id: 'lesson-4-1-1',
            title: 'Linear Algebra for ML',
            duration: 45,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-1-2',
            title: 'Calculus and Optimization',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-1-3',
            title: 'Probability and Statistics',
            duration: 50,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-1-4',
            title: 'ML Algorithm Categories',
            duration: 35,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-4-2',
        title: 'Classical ML Algorithms',
        description: 'Master traditional machine learning algorithms',
        estimatedTime: 5,
        lessons: [
          {
            id: 'lesson-4-2-1',
            title: 'Supervised Learning Algorithms',
            duration: 60,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-2-2',
            title: 'Unsupervised Learning',
            duration: 50,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-2-3',
            title: 'Model Evaluation & Selection',
            duration: 45,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-2-4',
            title: 'Feature Engineering',
            duration: 40,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-4-3',
        title: 'Deep Learning & Neural Networks',
        description: 'Advanced neural network architectures',
        estimatedTime: 4,
        lessons: [
          {
            id: 'lesson-4-3-1',
            title: 'Neural Network Fundamentals',
            duration: 50,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-3-2',
            title: 'CNNs and Computer Vision',
            duration: 55,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-3-3',
            title: 'RNNs and NLP',
            duration: 50,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-3-4',
            title: 'Transfer Learning & Fine-tuning',
            duration: 35,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-4-4',
        title: 'MLOps & Production Systems',
        description: 'Deploy and maintain ML systems at scale',
        estimatedTime: 2,
        lessons: [
          {
            id: 'lesson-4-4-1',
            title: 'Model Deployment Strategies',
            duration: 35,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-4-2',
            title: 'Monitoring & Maintenance',
            duration: 30,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-4-4-3',
            title: 'ML Career Opportunities',
            duration: 25,
            type: 'video',
            isCompleted: false
          }
        ]
      }
    ]
  },
  {
    id: 'course-5',
    title: 'UI/UX Design Career Path',
    subtitle: 'From Beginner to Senior Designer',
    description: 'Complete guide to becoming a UI/UX designer. Learn design principles, tools, portfolio building, and career advancement strategies in the design industry.',
    instructor: instructors[4],
    category: 'Career Roadmap',
    level: 'Beginner',
    rating: 4.8,
    studentsEnrolled: 9800,
    duration: '10 hours',
    skills: ['UI Design', 'UX Research', 'Figma', 'Design Systems', 'Prototyping', 'User Testing'],
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
    price: 129,
    isEnrolled: false,
    progress: 0,
    certificate: true,
    modules: [
      {
        id: 'mod-5-1',
        title: 'Design Fundamentals',
        description: 'Core principles of visual and user experience design',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-5-1-1',
            title: 'UI vs UX: Understanding the Difference',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-1-2',
            title: 'Design Principles & Visual Hierarchy',
            duration: 35,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-1-3',
            title: 'Color Theory & Typography',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-1-4',
            title: 'User-Centered Design Process',
            duration: 30,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-5-2',
        title: 'Design Tools & Software',
        description: 'Master essential design tools and workflows',
        estimatedTime: 3,
        lessons: [
          {
            id: 'lesson-5-2-1',
            title: 'Figma Masterclass',
            duration: 60,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-2-2',
            title: 'Prototyping & Interactions',
            duration: 45,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-2-3',
            title: 'Design Systems & Components',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-2-4',
            title: 'Collaboration & Handoff',
            duration: 25,
            type: 'video',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-5-3',
        title: 'UX Research & Testing',
        description: 'Validate designs with user research methods',
        estimatedTime: 2.5,
        lessons: [
          {
            id: 'lesson-5-3-1',
            title: 'User Research Methods',
            duration: 35,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-3-2',
            title: 'Usability Testing',
            duration: 40,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-3-3',
            title: 'A/B Testing & Analytics',
            duration: 30,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-3-4',
            title: 'Research Documentation',
            duration: 25,
            type: 'assignment',
            isCompleted: false
          }
        ]
      },
      {
        id: 'mod-5-4',
        title: 'Portfolio & Career Growth',
        description: 'Build a portfolio and advance your design career',
        estimatedTime: 1.5,
        lessons: [
          {
            id: 'lesson-5-4-1',
            title: 'Portfolio Case Studies',
            duration: 30,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-4-2',
            title: 'Design Interview Preparation',
            duration: 25,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-4-3',
            title: 'Career Progression in Design',
            duration: 20,
            type: 'video',
            isCompleted: false
          },
          {
            id: 'lesson-5-4-4',
            title: 'Building Your Design Network',
            duration: 15,
            type: 'reading',
            isCompleted: false
          }
        ]
      }
    ]
  }
];

export const getCourseById = (id: string): Course | undefined => {
  return mockCourses.find(course => course.id === id);
};

export const getCoursesByCategory = (category: string): Course[] => {
  return mockCourses.filter(course => course.category === category);
};

export const getEnrolledCourses = (): Course[] => {
  return mockCourses.filter(course => course.isEnrolled);
};
