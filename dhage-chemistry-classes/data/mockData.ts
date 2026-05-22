import { Course, TopperResult, StudyMaterial, GalleryItem, Testimonial, Announcement } from '@/types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c11-boards',
    title: 'Class 11 Chemistry (Board Excellence)',
    subtitle: 'Build strong foundations for Board Exams and Entrance Preps.',
    duration: '1 Year (Full Course)',
    fees: '₹25,000 per year',
    category: '11th',
    targetExam: 'State Board & CBSE Class 11',
    topics: [
      'Some Basic Concepts of Chemistry',
      'Structure of Atom',
      'Classification of Elements & Periodicity',
      'Chemical Bonding and Molecular Structure',
      'Chemical Thermodynamics',
      'Equilibrium',
      'Redox Reactions',
      'Organic Chemistry: Some Basic Principles & Techniques',
      'Hydrocarbons'
    ],
    batchTimings: [
      'Morning Batch: 07:00 AM - 09:30 AM (Mon - Fri)',
      'Evening Batch: 04:00 PM - 06:30 PM (Mon - Fri)',
      'Weekend Batch: 09:00 AM - 02:00 PM (Sat & Sun)'
    ],
    studyMaterialInfo: 'Comprehensive printed module books, topic-wise formula sheets, and chapter-wise question banks.',
    testSeriesDetails: 'Chapter-wise tests every Sunday, cumulative monthly exams, and mid-term full syllabus mocks.'
  },
  {
    id: 'c12-boards',
    title: 'Class 12 Chemistry (Board Mastery)',
    subtitle: 'Top-tier preparation for HSC/CBSE boards with deep conceptual clarity.',
    duration: '1 Year (Full Course)',
    fees: '₹28,000 per year',
    category: '12th',
    targetExam: 'HSC / CBSE Class 12 Boards',
    topics: [
      'Solutions',
      'Electrochemistry',
      'Chemical Kinetics',
      'd- and f-Block Elements',
      'Coordination Compounds',
      'Haloalkanes and Haloarenes',
      'Alcohols, Phenols and Ethers',
      'Aldehydes, Ketones and Carboxylic Acids',
      'Amines',
      'Biomolecules'
    ],
    batchTimings: [
      'Morning Batch: 09:30 AM - 12:00 PM (Mon - Fri)',
      'Evening Batch: 06:30 PM - 09:00 PM (Mon - Fri)',
      'Weekend Batch: 02:30 PM - 07:30 PM (Sat & Sun)'
    ],
    studyMaterialInfo: 'Target-oriented notes, boards past-10-years solved papers booklet, and reaction mechanism flowcharts.',
    testSeriesDetails: 'Weekly board-pattern test (3 hours), daily revision quizzes, and 5 full-length syllabus prelim tests.'
  },
  {
    id: 'neet-prep',
    title: 'Target NEET Chemistry (Achievers Batch)',
    subtitle: 'Specially structured medical entrance preparation focusing on speed, accuracy, and MCQs.',
    duration: '1 or 2 Years Course',
    fees: '₹35,000 per year',
    category: 'NEET',
    targetExam: 'NEET-UG Chemistry',
    topics: [
      'Complete Class 11 Syllabus (Physical, Organic & Inorganic)',
      'Complete Class 12 Syllabus (Physical, Organic & Inorganic)',
      'Specialized NCERT Word-to-Word Analysis',
      'High-Yield Medical MCQs & Past 20 Years PYQs',
      'Mock Test Analysis and Speed Improvement Techniques'
    ],
    batchTimings: [
      'Regular Batch: 02:00 PM - 05:00 PM (Mon - Sat)',
      'Repeater / Dropper Batch: 08:30 AM - 12:30 PM (Mon - Sat)'
    ],
    studyMaterialInfo: 'NCERT Highlighter modules, NEET rank-booster question banks (3000+ MCQs), and formula booklets.',
    testSeriesDetails: 'OMR-based NEET pattern mock tests every Saturday (180 marks Chemistry), monthly All India rank mock tests.'
  },
  {
    id: 'jee-prep',
    title: 'Target JEE Chemistry (Main & Advanced)',
    subtitle: 'Rigorous engineering entrance prep highlighting logical puzzles, reactions mechanisms, and calculations.',
    duration: '1 or 2 Years Course',
    fees: '₹38,000 per year',
    category: 'JEE',
    targetExam: 'JEE Main & Advanced Chemistry',
    topics: [
      'Complete Physical Chemistry (Thermodynamics, Kinetics, Ionic Equilibrium, Solid State, Electrochemistry)',
      'Advanced Organic Synthesis & Named Reactions mechanisms',
      'Inorganic Coordination, Metallurgy, and p/d/f Block Deep-Dive',
      'JEE Advanced Numerical type and Matrix-match questions practice'
    ],
    batchTimings: [
      'Regular Batch: 03:00 PM - 06:00 PM (Mon - Sat)',
      'Early Bird Weekend: 08:00 AM - 02:00 PM (Sat & Sun)'
    ],
    studyMaterialInfo: 'IIT-level advanced question sheets, conceptual worksheets, and complete reaction roadmap manuals.',
    testSeriesDetails: 'Computer Based Test (CBT) JEE pattern tests every Sunday, feedback reports, and error analysis logs.'
  }
];

export const INITIAL_TOPPERS: TopperResult[] = [
  {
    id: 't2025-1',
    studentName: 'Aditya Deshmukh',
    score: '99.85 Percentile',
    examName: 'JEE Main',
    year: 2025,
    rank: 'AIR 284',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    achievementBadge: 'Chemistry 100/100',
    description: 'Prof. Dhages organic mechanisms made advanced reactions seem like logical puzzles. Scored a perfect 100 in JEE Main Chemistry!'
  },
  {
    id: 't2025-2',
    studentName: 'Riya Kulkarni',
    score: '690 / 720',
    examName: 'NEET',
    year: 2025,
    rank: 'Chemistry 176/180',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    achievementBadge: 'NEET Air 512',
    description: 'Inorganic chemistry was my nightmare until Dhage Sir introduced mnemonic memory tricks. NCERT was on my fingertips!'
  },
  {
    id: 't2024-1',
    studentName: 'Sohan Patil',
    score: '98.33%',
    examName: 'HSC Boards',
    year: 2024,
    rank: 'Dist. Topper',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    achievementBadge: '99/100 Chemistry',
    description: 'The weekly board-pattern prelim exam series taught me perfect presentation skills. High scoring became incredibly easy.'
  },
  {
    id: 't2024-2',
    studentName: 'Neha Shinde',
    score: '99.42 Percentile',
    examName: 'JEE Main',
    year: 2024,
    rank: 'AIR 1045',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80',
    achievementBadge: 'Top Girl Ranker',
    description: 'Physical Chemistry concepts were explained with amazing daily-life analogies. Ionic Equilibrium was made exceptionally easy!'
  },
  {
    id: 't2023-1',
    studentName: 'Rahul Joshi',
    score: '675 / 720',
    examName: 'NEET',
    year: 2023,
    rank: 'Chemistry 170/180',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    achievementBadge: 'GMC Mumbai Admission',
    description: 'Dhage Sirs doubt sessions and personal attention are the best. He analyzed my mistake logs after every mock test.'
  }
];

export const INITIAL_NOTES: StudyMaterial[] = [
  {
    id: 'n11-thermo',
    title: 'Chemical Thermodynamics Hand-written Notes',
    category: 'Class 11 Notes',
    chapterName: 'Thermodynamics',
    fileUrl: '#',
    fileSize: '4.8 MB',
    downloadCount: 345,
    uploadedAt: '2026-02-10T10:00:00Z'
  },
  {
    id: 'n12-kinetics',
    title: 'Chemical Kinetics Formula & Revision Sheet',
    category: 'Class 12 Notes',
    chapterName: 'Chemical Kinetics',
    fileUrl: '#',
    fileSize: '2.1 MB',
    downloadCount: 512,
    uploadedAt: '2026-03-15T12:30:00Z'
  },
  {
    id: 'n12-organic',
    title: 'Complete Named Reactions and Mechanisms Chart',
    category: 'Class 12 Notes',
    chapterName: 'Aldehydes & Carboxylic Acids',
    fileUrl: '#',
    fileSize: '8.4 MB',
    downloadCount: 924,
    uploadedAt: '2026-04-01T15:00:00Z'
  },
  {
    id: 'n-neet-inorganic',
    title: 'Inorganic Chemistry Mnemonics & NCERT Highlights',
    category: 'NEET Formulae',
    chapterName: 'Coordination & d-f Block',
    fileUrl: '#',
    fileSize: '5.2 MB',
    downloadCount: 689,
    uploadedAt: '2026-04-20T08:15:00Z'
  },
  {
    id: 'n-jee-physical',
    title: 'Physical Chemistry High-yield Formula Booklet',
    category: 'JEE Formulae',
    chapterName: 'Equilibrium & Electrochemistry',
    fileUrl: '#',
    fileSize: '3.6 MB',
    downloadCount: 421,
    uploadedAt: '2026-05-02T11:45:00Z'
  },
  {
    id: 'n-syllabus-hsc-12',
    title: 'HSC Board Class 12 Chemistry Updated Syllabus 2026-27',
    category: 'Syllabus',
    chapterName: 'Official Syllabus',
    fileUrl: '#',
    fileSize: '1.2 MB',
    downloadCount: 180,
    uploadedAt: '2026-05-18T09:00:00Z'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g-class1',
    title: 'Spacious & Air-conditioned Smart Classroom',
    category: 'Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80',
    uploadedAt: '2026-01-15T00:00:00Z'
  },
  {
    id: 'g-lab1',
    title: 'Visual Chemistry demonstrations & Model representations',
    category: 'Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=800&auto=format&fit=crop&q=80',
    uploadedAt: '2026-02-20T00:00:00Z'
  },
  {
    id: 'g-sem1',
    title: 'NEET & JEE preparation roadmap guidance seminar 2025',
    category: 'Seminars',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop&q=80',
    uploadedAt: '2025-11-10T00:00:00Z'
  },
  {
    id: 'g-act1',
    title: 'Interactive doubt clearing student workshop group sessions',
    category: 'Activities',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    uploadedAt: '2026-03-05T00:00:00Z'
  },
  {
    id: 'g-event1',
    title: 'Toppers Felicitation ceremony - Celebrating achievements',
    category: 'Events',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
    uploadedAt: '2025-06-15T00:00:00Z'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    studentName: 'Shubham Ranade',
    scoreOrCourse: 'JEE Advanced Air 1840 (IIT Admission)',
    feedback: 'Professor Dhage’s classes transformed how I perceive Chemistry. He teaches reactions not as items to memorize, but as molecular dances. The structural illustrations and mechanism mechanisms cleared up all my doubts.',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    year: 2025
  },
  {
    id: 'test-2',
    studentName: 'Dr. Madhav Kulkarni (Parent)',
    parentName: 'Father of Riya Kulkarni (NEET Score 690)',
    scoreOrCourse: 'NEET Preparation Batch',
    feedback: 'We were highly anxious about our daughter’s NEET Chemistry preparation. Under Dhage Sir’s close supervision, test performance tracker, and regular updates, we saw her score climb from 110/180 in start-of-year mocks to 176/180 in the real NEET exam. Absolutely recommended!',
    year: 2025
  },
  {
    id: 'test-3',
    studentName: 'Prachi Gaikwad',
    scoreOrCourse: 'HSC Boards 96% & CET 99.1%',
    feedback: 'The Board prelim test series was my pathway to high scores. Dhage Sir writes line-by-line feedback on mock sheets indicating exactly where marks are cut. That is incredibly rare and helpful.',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80',
    year: 2024
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'Admissions Open for Class 11 Foundation & JEE/NEET 2028',
    content: 'New batches for Class 11 Science students starting from June 1st. Limited batch sizes of 40 students to ensure personal focus. Early registration scholarships of up to 20% available.',
    isImportant: true,
    publishedAt: '2026-05-18T00:00:00Z'
  },
  {
    id: 'a2',
    title: 'Board Crash Course Revision Schedule Announced',
    content: 'Specialized formula quick revisions and previous 10 years board paper solutions crash batches for Class 12 are scheduled to begin on December 1st. Register at the center to block your seat.',
    isImportant: false,
    publishedAt: '2026-05-10T00:00:00Z'
  }
];
