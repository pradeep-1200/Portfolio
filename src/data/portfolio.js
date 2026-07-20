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
  leetcode: 'https://leetcode.com/u/Pradeep_129/',
  skillrack: 'https://www.skillrack.com/faces/resume.xhtml?id=515026&key=d076f1612d9df2fbd128810aab7d4f3d9b7a853c',
  resumeUrl: '/resume.pdf',
};

export const STATS = [
  { label: 'Projects Built', value: 25, suffix: '+' },
  { label: 'Hackathons', value: 10, suffix: '+' },
  { label: 'Leetcode Problems Solved', value: 250, suffix: '+' },
  { label: 'Certifications', value: 6, suffix: '' },
];

export const EDUCATION = [
  {
    institution: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science & Engineering',
    period: '2024 – 2028',
    score: '7.88 CGPA (IV sem)',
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
      { name: 'SQL', level: 75 },
      { name: 'HTML/CSS', level: 90 },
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
      { name: 'Firebase Firestore', level: 82 },
    ],
  },
  {
    category: 'Tools',
    icon: '🔧',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Docker', level: 70 },
      { name: 'Kubernetes', level: 65 },
      { name: 'Postman', level: 82 },
      { name: 'Vercel / Render', level: 80 },
      { name: 'Cloudinary', level: 70 },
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
      { name: 'RBAC', level: 75 },
    ],
  },
];

export const EXPERIENCE = [
  {
    company: 'ViruzVerse Solutions',
    role: 'Flutter Intern',
    period: 'Jun 2025 – Dec 2025',
    duration: '6 Months Internship',
    description:
      'Developed the Cafeaura Customer and Cafeaura Admin applications, a Flutter-based cafe management ecosystem, integrating Firebase (Authentication, Firestore, Realtime Database) for secure authentication, real-time synchronization, UI/UX enhancements, and production-ready feature development.',
    highlights: [
      'Developed Cafeaura Customer & Admin applications',
      'Integrated Firebase for Auth, Firestore & Realtime DB',
      'Implemented real-time synchronization',
      'Enhanced UI/UX and delivered production-ready features',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Realtime DB'],
    type: 'internship',
    certificateUrl: 'https://drive.google.com/file/d/1oRvhHA7PKCRtW2PbKlTlC3cMl9ccMRrx/view?usp=sharing',
  },
  {
    company: 'Aptitude Guru Hem',
    role: 'MERN Stack Intern',
    period: 'Dec 2025 - Jan 2026',
    duration: '1 Month Internship',
    description:
      'Developed full-stack web applications using the MERN stack by building responsive user interfaces, designing RESTful APIs, implementing CRUD operations, and integrating frontend components with backend services.',
    highlights: [
      'Built full-stack applications using MERN stack',
      'Designed RESTful APIs and implemented CRUD operations',
      'Built responsive user interfaces',
      'Integrated frontend components with backend services',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    type: 'internship',
    certificateUrl: 'https://drive.google.com/file/d/1ENWaT_hArN8huBy_vpEJNDuI_mC8lsRB/view?usp=sharing',
  },
];

export const PROJECTS = [
  {
    id: 'aclc',
    title: 'ACLC',
    subtitle: 'Adaptive Cognitive Learning Classroom',
    description:
      'Accessibility-focused learning platform featuring speech-based interactions, personalized study resources, and adaptive learning tools for students with diverse learning needs.',
    longDescription:
      'An inclusive learning platform designed with accessibility in mind, providing speech-based interactions, personalized study materials, and adaptive learning tools tailored for diverse educational needs.',
    tech: ['React', 'Node.js', 'Express', 'Python', 'Tailwind CSS', 'MongoDB'],
    features: [
      'Speech-based interactions',
      'Personalized study resources',
      'Adaptive learning tools',
      'Accessibility-first design',
    ],
    github: 'https://github.com/pradeep-1200/ACLC---Adaptive-Cognitive-Learning-Classroom.git',
    live: null,
    date: 'January 2026',
    tags: ['Full Stack', 'Accessibility', 'MERN'],
    color: '#FF6B35',
    featured: true,
  },
  {
    id: 'cafe-ecosystem',
    title: 'Cafe Ecosystem',
    subtitle: 'Complete Cafe Management System',
    description:
      'Complete cafe management ecosystem with customer & admin apps, payments, and real-time order tracking.',
    longDescription:
      'A comprehensive suite comprising both a Customer App and an Admin App, built with Flutter. It integrates Firebase for secure authentication and real-time database synchronization, enabling live order tracking, dynamic menu management, and a seamless digital cafe experience.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Realtime DB'],
    features: [
      'Customer app for seamless menu browsing',
      'Admin dashboard for dynamic menu management',
      'Real-time order tracking & fulfillment',
      'Secure user and admin authentication',
    ],
    github: 'https://github.com/pradeep-1200/Cafe-Ecosystem.git',
    live: null,
    date: 'December 2025',
    tags: ['Flutter', 'Full Stack', 'Firebase'],
    color: '#FF9900',
    featured: true,
  },
  {
    id: 'learnflow',
    title: 'LearnFlow',
    subtitle: 'Academic Management Platform',
    description:
      'Full-stack academic management platform with course tracking, task management, timetable scheduling, note organization, and productivity tools built on a scalable backend architecture.',
    longDescription:
      'A comprehensive LMS platform with course management, task tracking, timetable scheduling, and an intuitive dashboard for learners.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Course tracking & management',
      'Task management & organization',
      'Timetable scheduling',
      'Note organization',
      'Scalable backend architecture',
    ],
    github: 'https://github.com/pradeep-1200/Learn-Flow.git',
    live: null,
    date: 'May 2026',
    tags: ['Full Stack', 'EdTech', 'MERN'],
    color: '#7C5CFF',
    featured: true,
  },
  {
    id: 'apk-analyzer',
    title: 'APK Security Analyzer',
    subtitle: 'Automated Vulnerability Detection',
    description:
      'Static Android APK security analyzer that detects insecure permissions, hardcoded secrets, and OWASP-related vulnerabilities through automated source-code analysis.',
    longDescription:
      'A powerful security tool that performs automated static analysis on Android APKs to identify potential vulnerabilities, insecure permissions, and hardcoded secrets based on OWASP guidelines.',
    tech: ['Python', 'HTML', 'CSS', 'JavaScript', 'JADX'],
    features: [
      'Automated source-code analysis',
      'Insecure permission detection',
      'Hardcoded secrets identification',
      'OWASP vulnerability scanning',
    ],
    github: 'https://github.com/pradeep-1200/APK-Security-Analyzer.git',
    live: null,
    date: 'June 2026',
    tags: ['Python', 'Security', 'Android'],
    color: '#A435F0',
    featured: true,
  },
  {
    id: 'pulselink',
    title: 'PulseLink',
    subtitle: 'Offline-First Mobile Messaging',
    description:
      'Offline-first mobile messaging application featuring a modern chat interface, encrypted local storage, and a peer-to-peer communication architecture designed for secure nearby messaging.',
    longDescription:
      'A secure, offline-first mobile messaging app that allows users to communicate without internet access using peer-to-peer architecture and encrypted local storage.',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'GoRouter'],
    features: [
      'Offline-first peer-to-peer messaging',
      'Encrypted local storage',
      'Modern chat interface',
      'Secure nearby communication',
    ],
    github: 'https://github.com/pradeep-1200/PulseLink.git',
    live: null,
    date: 'July 2026',
    tags: ['Flutter', 'Mobile', 'Offline'],
    color: '#00EA64',
    featured: false,
  },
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
    github: 'https://github.com/pradeep-1200/webchat',
    live: null,
    date: 'October 2025',
    tags: ['Full Stack', 'Real-time', 'MERN'],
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
    title: 'Top 10 — K! Hacks 3.0',
    subtitle: 'National-Level Hackathon',
    description: 'Secured Top 10 position among hundreds of teams at K! Hacks 3.0 National-Level Hackathon (Anna University).',
    year: '2026',
    icon: '🏆',
    type: 'hackathon',
    highlight: true,
    url: 'https://drive.google.com/file/d/1hAxCvSvi9eZErOpMxh30bQ_TsCk-HJKE/view?usp=sharing',
  },
  {
    title: '9+ Hackathons',
    subtitle: 'National-Level Competitions',
    description: 'Participated in 9+ national-level hackathons and technical competitions across IITs and premier institutions.',
    year: '2025-2026',
    icon: '🚀',
    type: 'hackathon',
    highlight: false,
    url: 'https://drive.google.com/drive/folders/1rVsRy37nZC_v1zY6QiyHKi2ifYToDD4K?usp=sharing',
  },
  {
    title: 'Top 33.29% — LeetCode',
    subtitle: 'Competitive Programming',
    description: 'Solved 230+ LeetCode problems with a Maximum Contest Rating of 1545, ranking in the Top 33.29% of contest participants.',
    year: '2026',
    icon: '💻',
    type: 'coding',
    highlight: false,
  },
  {
    title: 'Elite Certifications',
    subtitle: 'NPTEL, Oracle & HackerRank',
    description: 'Earned NPTEL Elite (Design Thinking), Oracle Java Foundations, and HackerRank SQL certifications.',
    year: '2025-2026',
    icon: '📜',
    type: 'coding',
    highlight: false,
  },
];

export const CODING_PROFILES = [
  {
    platform: 'LeetCode',
    username: 'pradeep-p',
    url: 'https://leetcode.com/u/Pradeep_129/',
    stats: [
      { label: 'Max Rating', value: '1570' },
      { label: 'Global Rank', value: '282,884' },
      { label: 'Problems', value: '250+' },
    ],
    color: '#FFA116',
    description: 'Active competitive programmer with strong DSA skills.',
  },
  {
    platform: 'SkillRack',
    username: 'pradeep-p',
    url: 'https://www.skillrack.com/faces/resume.xhtml?id=515026&key=d076f1612d9df2fbd128810aab7d4f3d9b7a853c',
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
    username: 'pradeep-1200',
    url: 'https://github.com/pradeep-1200',
    stats: [
      { label: 'Repositories', value: '30+' },
      { label: 'Projects', value: '25+' },
      { label: 'Commits', value: '500+' },
    ],
    color: '#ffffff',
    description: 'Open-source projects and collaborative development.',
  },
  {
    platform: 'LinkedIn',
    username: 'Pradeep P',
    url: 'https://linkedin.com/in/pradeep-p-sece',
    subtitle: 'Professional Profile',
    color: '#0A66C2',
    description: 'Connect with me and view my education, experience, and projects.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Java Foundations',
    issuer: 'Oracle',
    year: '2025',
    color: '#F80000',
    url: 'https://drive.google.com/file/d/1oWLtrodi7XMp5aiJ0utcsCHcVXe1qDiI/view?usp=sharing',
  },
  {
    title: 'AWS Cloud Practitioner Practice Exam',
    issuer: 'AWS',
    year: '2026',
    color: '#FF9900',
    url: 'https://drive.google.com/file/d/1UUBtlFYzEOeWu5BID8fDKsAYti41wRC1/view?usp=sharing',
  },
  {
    title: 'Design Thinking (Elite)',
    issuer: 'NPTEL (IITM)',
    year: '2026',
    color: '#4B91F1',
    url: 'https://drive.google.com/file/d/1X87Y8gh64n7QgieeS7hn_eLi40uiWc0d/view?usp=sharing',
  },
  {
    title: 'SQL (Basic & Intermediate)',
    issuer: 'HackerRank',
    year: '2025',
    color: '#00EA64',
    url: 'https://drive.google.com/drive/folders/1HiZ1_L5FdUNTkt5Lfp9dSoiUYbH7wodY?usp=sharing',
  },
  {
    title: 'Mastering DSA Using C & C++',
    issuer: 'Udemy',
    year: '2025',
    color: '#A435F0',
    url: 'https://drive.google.com/file/d/1J9qWOcJI5pfcAG2u6s8oC21d9nbwXOML/view?usp=sharing',
  },
  {
    title: 'Programming Fundamentals (C/C++)',
    issuer: 'IIT Bombay',
    year: '2024',
    color: '#FF6B35',
    url: 'https://drive.google.com/drive/folders/137xuj58anuu5BHuCyuEgYynJaCVRxLsE?usp=sharing',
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
