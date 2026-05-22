import { db, isFirebaseEnabled } from './firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where,
  increment,
  orderBy
} from 'firebase/firestore';
import { 
  Inquiry, 
  TopperResult, 
  StudyMaterial, 
  GalleryItem, 
  Testimonial, 
  Announcement, 
  Course,
  DashboardStats 
} from '@/types';
import { 
  INITIAL_COURSES, 
  INITIAL_TOPPERS, 
  INITIAL_NOTES, 
  INITIAL_GALLERY, 
  INITIAL_TESTIMONIALS, 
  INITIAL_ANNOUNCEMENTS 
} from '@/data/mockData';

// Helper to check client side
const isClient = typeof window !== 'undefined';

// Safe localStorage helper
const getLocal = (key: string, initialValue: any) => {
  if (!isClient) return initialValue;
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(initialValue));
    return initialValue;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return initialValue;
  }
};

const setLocal = (key: string, value: any) => {
  if (isClient) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Initialize localStorage databases with mock data if not set
const getLocalInquiries = () => getLocal('db_inquiries', []);
const getLocalToppers = () => getLocal('db_toppers', INITIAL_TOPPERS);
const getLocalNotes = () => getLocal('db_notes', INITIAL_NOTES);
const getLocalGallery = () => getLocal('db_gallery', INITIAL_GALLERY);
const getLocalTestimonials = () => getLocal('db_testimonials', INITIAL_TESTIMONIALS);
const getLocalAnnouncements = () => getLocal('db_announcements', INITIAL_ANNOUNCEMENTS);
const getLocalCourses = () => getLocal('db_courses', INITIAL_COURSES);

/* ============================================================================
   1. INQUIRIES
   ============================================================================ */
export async function getInquiries(): Promise<Inquiry[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Inquiry));
    } catch (e) {
      console.warn('Firebase failed, falling back to localStorage for inquiries:', e);
    }
  }
  return getLocalInquiries().sort((a: Inquiry, b: Inquiry) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function addInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>): Promise<Inquiry> {
  const newInquiry: Inquiry = {
    ...inquiry,
    id: isFirebaseEnabled ? '' : `inq_${Math.random().toString(36).substr(2, 9)}`,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'inquiries'), newInquiry);
      newInquiry.id = docRef.id;
      return newInquiry;
    } catch (e) {
      console.warn('Firebase write failed, using localStorage for inquiry:', e);
    }
  }

  const list = getLocalInquiries();
  list.push(newInquiry);
  setLocal('db_inquiries', list);
  return newInquiry;
}

export async function updateInquiryStatus(id: string, status: Inquiry['status']): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'inquiries', id);
      await updateDoc(docRef, { status });
      return;
    } catch (e) {
      console.warn('Firebase update failed, using localStorage for inquiry status:', e);
    }
  }

  const list = getLocalInquiries();
  const index = list.findIndex((x: Inquiry) => x.id === id);
  if (index !== -1) {
    list[index].status = status;
    setLocal('db_inquiries', list);
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'inquiries', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using localStorage for inquiry delete:', e);
    }
  }

  const list = getLocalInquiries();
  const filtered = list.filter((x: Inquiry) => x.id !== id);
  setLocal('db_inquiries', filtered);
}

/* ============================================================================
   2. TOPPER RESULTS
   ============================================================================ */
export async function getTopperResults(): Promise<TopperResult[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'results'), orderBy('year', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TopperResult));
    } catch (e) {
      console.warn('Firebase query failed, using local toppers:', e);
    }
  }
  return getLocalToppers().sort((a: TopperResult, b: TopperResult) => b.year - a.year);
}

export async function addTopperResult(topper: Omit<TopperResult, 'id'>): Promise<TopperResult> {
  const newTopper: TopperResult = {
    ...topper,
    id: isFirebaseEnabled ? '' : `top_${Math.random().toString(36).substr(2, 9)}`
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'results'), newTopper);
      newTopper.id = docRef.id;
      return newTopper;
    } catch (e) {
      console.warn('Firebase write failed, using local toppers:', e);
    }
  }

  const list = getLocalToppers();
  list.push(newTopper);
  setLocal('db_toppers', list);
  return newTopper;
}

export async function updateTopperResult(topper: TopperResult): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'results', topper.id);
      const { id, ...data } = topper;
      await updateDoc(docRef, data);
      return;
    } catch (e) {
      console.warn('Firebase update failed, using local toppers:', e);
    }
  }

  const list = getLocalToppers();
  const idx = list.findIndex((x: TopperResult) => x.id === topper.id);
  if (idx !== -1) {
    list[idx] = topper;
    setLocal('db_toppers', list);
  }
}

export async function deleteTopperResult(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'results', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using local toppers:', e);
    }
  }

  const list = getLocalToppers();
  const filtered = list.filter((x: TopperResult) => x.id !== id);
  setLocal('db_toppers', filtered);
}

/* ============================================================================
   3. STUDY MATERIALS (NOTES)
   ============================================================================ */
export async function getStudyMaterials(): Promise<StudyMaterial[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'notes'), orderBy('uploadedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StudyMaterial));
    } catch (e) {
      console.warn('Firebase query failed, using local notes:', e);
    }
  }
  return getLocalNotes().sort((a: StudyMaterial, b: StudyMaterial) => 
    new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  );
}

export async function addStudyMaterial(material: Omit<StudyMaterial, 'id' | 'downloadCount' | 'uploadedAt'>): Promise<StudyMaterial> {
  const newMaterial: StudyMaterial = {
    ...material,
    id: isFirebaseEnabled ? '' : `note_${Math.random().toString(36).substr(2, 9)}`,
    downloadCount: 0,
    uploadedAt: new Date().toISOString()
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'notes'), newMaterial);
      newMaterial.id = docRef.id;
      return newMaterial;
    } catch (e) {
      console.warn('Firebase write failed, using local notes:', e);
    }
  }

  const list = getLocalNotes();
  list.push(newMaterial);
  setLocal('db_notes', list);
  return newMaterial;
}

export async function deleteStudyMaterial(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'notes', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using local notes:', e);
    }
  }

  const list = getLocalNotes();
  const filtered = list.filter((x: StudyMaterial) => x.id !== id);
  setLocal('db_notes', filtered);
}

export async function incrementNoteDownload(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'notes', id);
      await updateDoc(docRef, { downloadCount: increment(1) });
      return;
    } catch (e) {
      console.warn('Firebase increment failed, using local notes:', e);
    }
  }

  const list = getLocalNotes();
  const idx = list.findIndex((x: StudyMaterial) => x.id === id);
  if (idx !== -1) {
    list[idx].downloadCount = (list[idx].downloadCount || 0) + 1;
    setLocal('db_notes', list);
  }
}

/* ============================================================================
   4. GALLERY ITEMS
   ============================================================================ */
export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'gallery'), orderBy('uploadedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem));
    } catch (e) {
      console.warn('Firebase query failed, using local gallery:', e);
    }
  }
  return getLocalGallery().sort((a: GalleryItem, b: GalleryItem) => 
    new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  );
}

export async function addGalleryItem(item: Omit<GalleryItem, 'id' | 'uploadedAt'>): Promise<GalleryItem> {
  const newItem: GalleryItem = {
    ...item,
    id: isFirebaseEnabled ? '' : `gal_${Math.random().toString(36).substr(2, 9)}`,
    uploadedAt: new Date().toISOString()
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'gallery'), newItem);
      newItem.id = docRef.id;
      return newItem;
    } catch (e) {
      console.warn('Firebase write failed, using local gallery:', e);
    }
  }

  const list = getLocalGallery();
  list.push(newItem);
  setLocal('db_gallery', list);
  return newItem;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'gallery', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using local gallery:', e);
    }
  }

  const list = getLocalGallery();
  const filtered = list.filter((x: GalleryItem) => x.id !== id);
  setLocal('db_gallery', filtered);
}

/* ============================================================================
   5. TESTIMONIALS
   ============================================================================ */
export async function getTestimonials(): Promise<Testimonial[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'testimonials'), orderBy('year', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimonial));
    } catch (e) {
      console.warn('Firebase query failed, using local testimonials:', e);
    }
  }
  return getLocalTestimonials().sort((a: Testimonial, b: Testimonial) => b.year - a.year);
}

export async function addTestimonial(testimonial: Omit<Testimonial, 'id'>): Promise<Testimonial> {
  const newTest: Testimonial = {
    ...testimonial,
    id: isFirebaseEnabled ? '' : `test_${Math.random().toString(36).substr(2, 9)}`
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'testimonials'), newTest);
      newTest.id = docRef.id;
      return newTest;
    } catch (e) {
      console.warn('Firebase write failed, using local testimonials:', e);
    }
  }

  const list = getLocalTestimonials();
  list.push(newTest);
  setLocal('db_testimonials', list);
  return newTest;
}

export async function updateTestimonial(testimonial: Testimonial): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'testimonials', testimonial.id);
      const { id, ...data } = testimonial;
      await updateDoc(docRef, data);
      return;
    } catch (e) {
      console.warn('Firebase update failed, using local testimonials:', e);
    }
  }

  const list = getLocalTestimonials();
  const idx = list.findIndex((x: Testimonial) => x.id === testimonial.id);
  if (idx !== -1) {
    list[idx] = testimonial;
    setLocal('db_testimonials', list);
  }
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'testimonials', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using local testimonials:', e);
    }
  }

  const list = getLocalTestimonials();
  const filtered = list.filter((x: Testimonial) => x.id !== id);
  setLocal('db_testimonials', filtered);
}

/* ============================================================================
   6. ANNOUNCEMENTS
   ============================================================================ */
export async function getAnnouncements(): Promise<Announcement[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'announcements'), orderBy('publishedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement));
    } catch (e) {
      console.warn('Firebase query failed, using local announcements:', e);
    }
  }
  return getAnnouncementsSync();
}

function getAnnouncementsSync(): Announcement[] {
  return getLocalAnnouncements().sort((a: Announcement, b: Announcement) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function addAnnouncement(ann: Omit<Announcement, 'id' | 'publishedAt'>): Promise<Announcement> {
  const newAnn: Announcement = {
    ...ann,
    id: isFirebaseEnabled ? '' : `ann_${Math.random().toString(36).substr(2, 9)}`,
    publishedAt: new Date().toISOString()
  };

  if (isFirebaseEnabled && db) {
    try {
      const docRef = await addDoc(collection(db, 'announcements'), newAnn);
      newAnn.id = docRef.id;
      return newAnn;
    } catch (e) {
      console.warn('Firebase write failed, using local announcements:', e);
    }
  }

  const list = getLocalAnnouncements();
  list.push(newAnn);
  setLocal('db_announcements', list);
  return newAnn;
}

export async function deleteAnnouncement(id: string): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'announcements', id);
      await deleteDoc(docRef);
      return;
    } catch (e) {
      console.warn('Firebase delete failed, using local announcements:', e);
    }
  }

  const list = getLocalAnnouncements();
  const filtered = list.filter((x: Announcement) => x.id !== id);
  setLocal('db_announcements', filtered);
}

/* ============================================================================
   7. COURSES
   ============================================================================ */
export async function getCourses(): Promise<Course[]> {
  if (isFirebaseEnabled && db) {
    try {
      const q = query(collection(db, 'courses'));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
      }
    } catch (e) {
      console.warn('Firebase query failed for courses, using local:', e);
    }
  }
  return getLocalCourses();
}

export async function updateCourse(course: Course): Promise<void> {
  if (isFirebaseEnabled && db) {
    try {
      const docRef = doc(db, 'courses', course.id);
      const { id, ...data } = course;
      await updateDoc(docRef, data);
      return;
    } catch (e) {
      console.warn('Firebase update failed for course, using local:', e);
    }
  }

  const list = getLocalCourses();
  const idx = list.findIndex((x: Course) => x.id === course.id);
  if (idx !== -1) {
    list[idx] = course;
    setLocal('db_courses', list);
  }
}

/* ============================================================================
   8. DASHBOARD ANALYTICS STATS
   ============================================================================ */
export async function getDashboardStats(): Promise<DashboardStats> {
  const inquiries = await getInquiries();
  const toppers = await getTopperResults();
  const notes = await getStudyMaterials();
  const gallery = await getGalleryItems();
  const testimonials = await getTestimonials();
  const announcements = getAnnouncementsSync();

  return {
    totalInquiries: inquiries.length,
    totalToppers: toppers.length,
    totalNotes: notes.length,
    totalGallery: gallery.length,
    totalTestimonials: testimonials.length,
    totalAnnouncements: announcements.length,
  };
}
