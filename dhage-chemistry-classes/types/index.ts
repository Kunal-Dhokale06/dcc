export interface Course {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  fees: string;
  topics: string[];
  batchTimings: string[];
  studyMaterialInfo: string;
  testSeriesDetails: string;
  targetExam: string;
  category: '11th' | '12th' | 'NEET' | 'JEE' | 'Boards';
}

export interface Inquiry {
  id: string;
  studentName: string;
  parentPhone: string;
  studentPhone?: string;
  email?: string;
  selectedCourse: string;
  classLevel: string;
  message?: string;
  status: 'Pending' | 'Contacted' | 'Enrolled';
  createdAt: string;
}

export interface TopperResult {
  id: string;
  studentName: string;
  score: string; // e.g. "98/100" or "99.2 Percentile"
  examName: 'HSC Boards' | 'NEET' | 'JEE Main' | 'JEE Advanced';
  year: number;
  rank?: string; // e.g. "AIR 452"
  photoUrl: string;
  achievementBadge: string;
  description?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  category: 'Class 11 Notes' | 'Class 12 Notes' | 'NEET Formulae' | 'JEE Formulae' | 'Syllabus';
  chapterName: string;
  fileUrl: string;
  fileSize: string;
  downloadCount: number;
  uploadedAt: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: 'Classroom' | 'Events' | 'Seminars' | 'Activities';
  uploadedAt: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  parentName?: string;
  scoreOrCourse: string; // e.g. "NEET Chemistry 175/180"
  feedback: string;
  photoUrl?: string;
  year: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  isImportant: boolean;
  publishedAt: string;
}

export interface DashboardStats {
  totalInquiries: number;
  totalNotes: number;
  totalGallery: number;
  totalToppers: number;
  totalTestimonials: number;
  totalAnnouncements: number;
}
