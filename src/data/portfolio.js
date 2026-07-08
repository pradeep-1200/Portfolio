// ============================================================
//  PORTFOLIO DATA — Edit this file to update all content
// ============================================================

export const PERSONAL_INFO = {
  name: 'Pradeep P',
  firstName: 'Pradeep',
  lastName: 'P',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'Flutter Developer',
    'MERN Stack Developer',
    'Problem Solver',
    'Mobile App Developer',
  ],
  tagline: 'Building scalable, elegant digital experiences from concept to deployment.',
  about: `I'm a passionate developer from Sri Eshwar College of Engineering, specializing in full-stack web and mobile development. I build scalable, performant applications using the MERN stack and Flutter, with a strong foundation in DSA and system design. I thrive on solving complex problems and delivering polished user experiences.`,
  email: 'pradeepofficial@gmail.com',
  phone: '+91 6383608976',
  location: 'Coimbatore, Tamil Nadu, India',
  github: 'https://github.com/pradeep-1200',
  linkedin: 'https://linkedin.com/in/pradeep-p-sece',
  leetcode: 'https://leetcode.com/pradeep-p',
  skillrack: 'https://www.skillrack.com/profile/pradeep',
  resumeUrl: '/resume.pdf',
};

export const STATS = [
  { label: 'Projects Built', value: 10, suffix: '+' },
  { label: 'Hackathons', value: 5, suffix: '+' },
  { label: 'Problems Solved', value: 1394, suffix: '+' },
  { label: 'Certifications', value: 5, suffix: '' },
];

export const EDUCATION = [
  {
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science & Engineering',
    period: '2024 – 2028',
    score: '7.83 CGPA (III sem)',
    type: 'college',
  },
  {
    institution: 'Little Flower Matric. Hr. Sec. School',
    degree: 'HSC (Class XII)',
    period: '2022 – 2024',
    score: '93.3%',
    type: 'school',
  },
  {
    institution: 'Little Flower Matric. Hr. Sec. School',
    degree: 'SSLC (Class X)',
    period: '2021 – 2022',
    score: '91.6%',
    type: 'school',
  },
];

export const SKILLS = [
  {
    category: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'JavaScript', level: 88 },
      { name: 'Python', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'C++', level: 78 },
      { name: 'C', level: 72 },
      { name: 'Dart', level: 80 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'SQL', level: 75 },
    ],
  },
  {
    category: 'Frameworks',
    icon: '⚡',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 84 },
      { name: 'Flutter', level: 82 },
      { name: 'Spring Boot', level: 65 },
      { name: 'Flask', level: 70 },
      { name: 'Django', level: 65 },
      { name: 'React Native', level: 60 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 78 },
      { name: 'Firebase', level: 82 },
      { name: 'Cloudinary', level: 70 },
    ],
  },
  {
    category: 'Tools',
    icon: '🔧',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Postman', level: 82 },
      { name: 'AWS', level: 60 },
      { name: 'Vercel', level: 80 },
    ],
  },
  {
    category: 'Core Concepts',
    icon: '🧠',
    skills: [
      { name: 'DSA', level: 82 },
      { name: 'OOP', level: 88 },
      { name: 'DBMS', level: 78 },
      { name: 'REST APIs', level: 88 },
      { name: 'JWT Auth', level: 82 },
    ],
  },
];

export const EXPERIENCE = [
  {
    company: 'Viruzverse Solutions',
    role: 'Flutter Developer Intern',
    period: '2025',
    duration: 'Internship',
    description:
      'Developed the Cafeaura Admin App — a Flutter-based café management mobile application integrating Firebase (Authentication, Firestore, Realtime Database) for real-time admin data handling.',
    highlights: [
      'Built Flutter mobile app with Firebase integration',
      'Implemented Authentication, Firestore & Realtime Database',
      'Enhanced UI/UX and delivered production-ready features',
      'Fixed critical bugs for production deployment',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Realtime DB'],
    type: 'internship',
    certificateUrl: '#',
  },
  {
    company: 'Aptitude Guru Hem',
    role: 'MERN Stack Developer Intern',
    period: '2025',
    duration: 'Internship',
    description:
      'Completed a hands-on internship focused on MERN Stack development, gaining practical experience in building full-stack web applications.',
    highlights: [
      'Built full-stack applications using MERN stack',
      'Worked with MongoDB, Express.js, React.js, and Node.js',
      'Implemented REST APIs and UI components',
      'Delivered features under real-world project constraints',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    type: 'internship',
    certificateUrl: '#',
  },
];

export const PROJECTS = [
  {
    id: 'webchat',
    title: 'WebChat',
    subtitle: 'Real-time Messaging Platform',
    description:
      'WebChat is a real-time messaging platform enabling authenticated users to connect, manage friends, and exchange instant messages through a responsive and interactive interface.',
    longDescription:
      'A full-stack real-time chat application featuring room-based messaging, friend management, and seamless authentication — built for performance and scalability.',
    tech: ['ReactJS', 'Node.js', 'Express', 'Socket.IO', 'MongoDB'],
    features: [
      'JWT Authentication & Authorization',
      'Real-time messaging with Socket.IO',
      'Friend management system',
      'Responsive adaptive UI',
      'Message persistence with MongoDB',
    ],
    github: 'https://github.com/pradeep-p/webchat',
    live: null,
    date: 'October 2025',
    tags: ['Full Stack', 'Real-time', 'MERN'],
    color: '#5DA9FF',
    featured: true,
  },
  {
    id: 'learnflow',
    title: 'LearnFlow',
    subtitle: 'Learning Management System',
    description:
      'LearnFlow is a full-stack learning management system designed to track courses, tasks, and coding progress, helping users stay organized and consistent in their learning journey.',
    longDescription:
      'A comprehensive LMS platform with course management, task tracking, coding progress analytics, and an intuitive dashboard for learners.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Course management & enrollment',
      'Task tracking & progress monitoring',
      'Coding progress analytics',
      'Intuitive student dashboard',
      'Responsive design',
    ],
    github: 'https://github.com/pradeep-p/learnflow',
    live: null,
    date: 'March 2026',
    tags: ['Full Stack', 'EdTech', 'MERN'],
    color: '#7C5CFF',
    featured: true,
  },
  {
    id: 'bunkmaster',
    title: 'Bunk Master',
    subtitle: 'Smart Attendance Tracker',
    description:
      'Bunk Master is a real-time attendance management app that calculates percentages, predicts allowable absences, validates inputs, and supports persistent storage with dark mode UI.',
    longDescription:
      'A Flutter mobile app that helps students manage attendance smartly — predicting safe bunks, tracking subject-wise attendance, and providing analytics.',
    tech: ['Flutter', 'Dart', 'Local Storage'],
    features: [
      'Real-time attendance percentage calculation',
      'Predictive bunk analytics',
      'Subject-wise tracking',
      'Persistent local storage',
      'Built-in dark mode',
    ],
    github: 'https://github.com/pradeep-p/bunkmaster',
    live: null,
    date: 'July 2025',
    tags: ['Flutter', 'Mobile', 'Dart'],
    color: '#5DA9FF',
    featured: false,
  },
  // ── Add more projects below this comment ──
  // {
  //   id: 'my-project',
  //   title: 'My Project',
  //   subtitle: 'Subtitle',
  //   description: 'Short description.',
  //   longDescription: 'Long description.',
  //   tech: ['React', 'Node.js'],
  //   features: ['Feature 1', 'Feature 2'],
  //   github: 'https://github.com/...',
  //   live: 'https://...',
  //   date: 'Month YYYY',
  //   tags: ['Tag1', 'Tag2'],
  //   color: '#5DA9FF',
  //   featured: false,
  // },
];

export const ACHIEVEMENTS = [
  {
    title: 'K! Hacks 3.0 — Top 10',
    subtitle: '24-hour National-Level Hackathon',
    description: 'Secured Top 10 position among hundreds of teams in K! Hacks 3.0, a prestigious 24-hour national hackathon.',
    year: '2026',
    icon: '🏆',
    type: 'hackathon',
    highlight: true,
  },
  {
    title: 'KrackHack Hackathon',
    subtitle: '48-hour Competitive Hackathon',
    description: 'Competed in the intensive 48-hour KrackHack hackathon, delivering a full-stack solution under pressure.',
    year: '2026',
    icon: '⚡',
    type: 'hackathon',
    highlight: false,
  },
  {
    title: '5+ Hackathons',
    subtitle: 'College & National Level',
    description: 'Participated in 5+ hackathons including multiple college-level and national-level competitions.',
    year: '2025–2026',
    icon: '🚀',
    type: 'hackathon',
    highlight: false,
  },
  {
    title: 'Internal Coding Finalist',
    subtitle: 'Coding & Innovation Competition',
    description: 'Finalist in internal coding and innovation competitions at Sri Eshwar College of Engineering.',
    year: '2025',
    icon: '💻',
    type: 'coding',
    highlight: false,
  },
];

export const CODING_PROFILES = [
  {
    platform: 'LeetCode',
    username: 'pradeep-p',
    url: 'https://leetcode.com/pradeep-p',
    stats: [
      { label: 'Max Rating', value: '1570' },
      { label: 'Global Rank', value: '244,671' },
      { label: 'Problems', value: '200+' },
    ],
    color: '#FFA116',
    description: 'Active competitive programmer with strong DSA skills.',
  },
  {
    platform: 'SkillRack',
    username: 'pradeep-p',
    url: 'https://www.skillrack.com/',
    stats: [
      { label: 'Rank', value: '15,624' },
      { label: 'Problems', value: '1,194+' },
      { label: 'Score', value: 'Elite' },
    ],
    color: '#5DA9FF',
    description: 'Consistent problem solver with 1194+ solutions submitted.',
  },
  {
    platform: 'GitHub',
    username: 'pradeep-p',
    url: 'https://github.com/pradeep-p',
    stats: [
      { label: 'Repositories', value: '15+' },
      { label: 'Projects', value: '10+' },
      { label: 'Commits', value: '500+' },
    ],
    color: '#ffffff',
    description: 'Open-source projects and collaborative development.',
  },
  {
    platform: 'LinkedIn',
    username: 'Pradeep P',
    url: 'https://linkedin.com/in/pradeep-p',
    stats: [
      { label: 'Connections', value: '500+' },
      { label: 'Posts', value: 'Active' },
      { label: 'Profile', value: 'Pro' },
    ],
    color: '#0A66C2',
    description: 'Professional networking and industry presence.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'C & C++ Certificate',
    issuer: 'IIT Bombay',
    year: '2024',
    color: '#FF6B35',
    url: '#',
  },
  {
    title: 'Web Design Course',
    issuer: 'Udemy',
    year: '2024',
    color: '#A435F0',
    url: '#',
  },
  {
    title: 'Mastering DSA Using C & C++',
    issuer: 'Udemy',
    year: '2025',
    color: '#A435F0',
    url: '#',
  },
  {
    title: 'Java from Zero to First Job',
    issuer: 'Udemy',
    year: '2025',
    color: '#A435F0',
    url: '#',
  },
  {
    title: 'SQL Certificate',
    issuer: 'HackerRank',
    year: '2025',
    color: '#00EA64',
    url: '#',
  },
  // ── Add certifications below ──
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
