'use client';

import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  GraduationCap, 
  LayoutDashboard, 
  PhoneCall, 
  Trophy, 
  FileText, 
  Image as ImageIcon, 
  MessageSquare, 
  Megaphone, 
  BookOpen, 
  LogOut, 
  Trash2, 
  PlusCircle, 
  Users, 
  Check, 
  UserPlus 
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  getInquiries, updateInquiryStatus, deleteInquiry,
  getTopperResults, addTopperResult, deleteTopperResult,
  getStudyMaterials, addStudyMaterial, deleteStudyMaterial,
  getGalleryItems, addGalleryItem, deleteGalleryItem,
  getTestimonials, addTestimonial, deleteTestimonial,
  getAnnouncements, addAnnouncement, deleteAnnouncement,
  getCourses, updateCourse,
  getDashboardStats 
} from '@/lib/db';
import { 
  Inquiry, TopperResult, StudyMaterial, GalleryItem, 
  Testimonial, Announcement, Course, DashboardStats 
} from '@/types';

export default function AdminPage() {
  const { user, loading: authLoading, error: authError, login, logout } = useAuth();
  const { toast } = useToast();
  
  // Auth Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard Control
  const [activePanel, setActivePanel] = useState<'inquiries' | 'toppers' | 'notes' | 'gallery' | 'testimonials' | 'announcements' | 'courses'>('inquiries');
  const [stats, setStats] = useState<DashboardStats>({
    totalInquiries: 0,
    totalNotes: 0,
    totalGallery: 0,
    totalToppers: 0,
    totalTestimonials: 0,
    totalAnnouncements: 0,
  });

  // DB Data lists
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [toppers, setToppers] = useState<TopperResult[]>([]);
  const [notes, setNotes] = useState<StudyMaterial[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  // Submissions states
  const [topperForm, setTopperForm] = useState({ studentName: '', score: '', examName: 'NEET' as any, year: 2026, rank: '', photoUrl: '', achievementBadge: '', description: '' });
  const [noteForm, setNoteForm] = useState({ title: '', category: 'Class 11 Notes' as any, chapterName: '', fileSize: '2.5 MB' });
  const [galleryForm, setGalleryForm] = useState({ title: '', category: 'Classroom' as any, imageUrl: '' });
  const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '', isImportant: false });
  const [testimonialForm, setTestimonialForm] = useState({ studentName: '', parentName: '', scoreOrCourse: '', feedback: '', photoUrl: '', year: 2026 });
  const [selectedCourseEdit, setSelectedCourseEdit] = useState<Course | null>(null);

  // Reload statistics & logs
  const reloadData = async () => {
    try {
      const dbInquiries = await getInquiries();
      const dbToppers = await getTopperResults();
      const dbNotes = await getStudyMaterials();
      const dbGallery = await getGalleryItems();
      const dbTestimonials = await getTestimonials();
      const dbAnnouncements = await getAnnouncements();
      const dbCourses = await getCourses();
      const dbStats = await getDashboardStats();

      setInquiries(dbInquiries);
      setToppers(dbToppers);
      setNotes(dbNotes);
      setGallery(dbGallery);
      setTestimonials(dbTestimonials);
      setAnnouncements(dbAnnouncements);
      setCourses(dbCourses);
      setStats(dbStats);
    } catch (e) {
      console.error('Failed to load admin data:', e);
    }
  };

  useEffect(() => {
    if (user) {
      reloadData();
    }
  }, [user]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    const success = await login(email, password);
    setLoginLoading(false);
    if (success) {
      toast({
        title: 'Login Successful',
        description: 'Welcome to Dhage Chemistry Classes management portal.',
        variant: 'success',
      });
    } else {
      toast({
        title: 'Authentication Failed',
        description: 'Check username or password and try again.',
        variant: 'error',
      });
    }
  };

  /* Panel Mutators */
  const handleInquiryStatus = async (id: string, status: Inquiry['status']) => {
    await updateInquiryStatus(id, status);
    toast({ title: 'Status Updated', description: `Inquiry status changed to ${status}`, variant: 'success' });
    reloadData();
  };

  const handleInquiryDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this inquiry?')) {
      await deleteInquiry(id);
      toast({ title: 'Deleted', description: 'Inquiry removed.', variant: 'info' });
      reloadData();
    }
  };

  const handleAddTopper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topperForm.studentName || !topperForm.score) {
      toast({ title: 'Error', description: 'Student name and score are required.', variant: 'error' });
      return;
    }
    const finalPhoto = topperForm.photoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80';
    await addTopperResult({ ...topperForm, photoUrl: finalPhoto });
    toast({ title: 'Success', description: 'Topper result added successfully.', variant: 'success' });
    setTopperForm({ studentName: '', score: '', examName: 'NEET', year: 2026, rank: '', photoUrl: '', achievementBadge: '', description: '' });
    reloadData();
  };

  const handleDeleteTopper = async (id: string) => {
    if (confirm('Delete this topper?')) {
      await deleteTopperResult(id);
      toast({ title: 'Deleted', description: 'Topper result removed.', variant: 'info' });
      reloadData();
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteForm.title || !noteForm.chapterName) {
      toast({ title: 'Error', description: 'Title and Chapter are required.', variant: 'error' });
      return;
    }
    // Simulation PDF upload link
    await addStudyMaterial({ ...noteForm, fileUrl: '#' });
    toast({ title: 'Success', description: 'Study material note added.', variant: 'success' });
    setNoteForm({ title: '', category: 'Class 11 Notes', chapterName: '', fileSize: '2.5 MB' });
    reloadData();
  };

  const handleDeleteNote = async (id: string) => {
    if (confirm('Delete this note?')) {
      await deleteStudyMaterial(id);
      toast({ title: 'Deleted', description: 'Note removed.', variant: 'info' });
      reloadData();
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title) {
      toast({ title: 'Error', description: 'Title is required.', variant: 'error' });
      return;
    }
    const finalUrl = galleryForm.imageUrl || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&auto=format&fit=crop&q=80';
    await addGalleryItem({ ...galleryForm, imageUrl: finalUrl });
    toast({ title: 'Success', description: 'Gallery photo added.', variant: 'success' });
    setGalleryForm({ title: '', category: 'Classroom', imageUrl: '' });
    reloadData();
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm('Delete this image?')) {
      await deleteGalleryItem(id);
      toast({ title: 'Deleted', description: 'Image removed from gallery.', variant: 'info' });
      reloadData();
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementForm.title || !announcementForm.content) {
      toast({ title: 'Error', description: 'Title and content are required.', variant: 'error' });
      return;
    }
    await addAnnouncement(announcementForm);
    toast({ title: 'Success', description: 'Announcement published.', variant: 'success' });
    setAnnouncementForm({ title: '', content: '', isImportant: false });
    reloadData();
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (confirm('Delete announcement?')) {
      await deleteAnnouncement(id);
      toast({ title: 'Deleted', description: 'Announcement removed.', variant: 'info' });
      reloadData();
    }
  };

  const handleAddTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialForm.studentName || !testimonialForm.feedback) {
      toast({ title: 'Error', description: 'Student Name and feedback are required.', variant: 'error' });
      return;
    }
    const finalPhoto = testimonialForm.photoUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80';
    await addTestimonial({ ...testimonialForm, photoUrl: finalPhoto });
    toast({ title: 'Success', description: 'Testimonial added.', variant: 'success' });
    setTestimonialForm({ studentName: '', parentName: '', scoreOrCourse: '', feedback: '', photoUrl: '', year: 2026 });
    reloadData();
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (confirm('Delete this testimonial?')) {
      await deleteTestimonial(id);
      toast({ title: 'Deleted', description: 'Testimonial removed.', variant: 'info' });
      reloadData();
    }
  };

  const handleCourseUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseEdit) return;
    await updateCourse(selectedCourseEdit);
    toast({ title: 'Course Updated', description: 'Course details successfully modified in records.', variant: 'success' });
    setSelectedCourseEdit(null);
    reloadData();
  };

  // Auth gate loading
  if (authLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 bg-slate-50 dark:bg-navy-950">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-chemgreen-500 border-t-transparent" />
        <p className="mt-4 text-sm font-semibold text-navy-500">Checking credentials session...</p>
      </div>
    );
  }

  // 1. LOGIN INTERFACE (Gate NOT authorized)
  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 px-4 bg-slate-50 dark:bg-navy-950/20">
        <Card variant="glass" className="w-full max-w-md p-8 sm:p-10 border border-navy-100 dark:border-navy-900">
          <div className="text-center space-y-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-chemgreen-500/10 flex items-center justify-center mx-auto text-chemgreen-500">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-black text-navy-950 dark:text-white">Admin Portal Login</h1>
            <p className="text-navy-600 dark:text-navy-400 text-xs leading-relaxed">
              Login to manage batch details, toppers, announcements, notes PDFs, and reviews.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-navy-300">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@dhagechemistry.com"
                className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-navy-600 dark:text-navy-300">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-500 font-semibold text-center mt-2">
                {authError}
              </p>
            )}

            <Button type="submit" className="w-full pt-2.5" isLoading={loginLoading}>
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-8 border-t border-navy-100 dark:border-navy-900/60 pt-4 text-[10px] text-navy-400 text-center leading-relaxed">
            <p className="font-bold text-navy-500">Developer Demo Credentials:</p>
            <p>Username: <b>admin@dhagechemistry.com</b></p>
            <p>Password: <b>chemistrypass123</b></p>
          </div>
        </Card>
      </div>
    );
  }

  // 2. MAIN AUTHORIZED DASHBOARD
  return (
    <div className="flex-1 flex flex-col lg:flex-row w-full min-h-[85vh] bg-slate-50 dark:bg-navy-950/20">
      
      {/* Sidebar Panel Selector */}
      <aside className="w-full lg:w-64 bg-white dark:bg-navy-950 border-r border-navy-100 dark:border-navy-900 shrink-0">
        <div className="p-6 border-b border-navy-100 dark:border-navy-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-chemgreen-500" />
            <span className="font-bold text-sm text-navy-950 dark:text-white">Admin Console</span>
          </div>
          <button 
            onClick={logout} 
            className="p-1.5 rounded-lg text-navy-400 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
            title="Log Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>

        {/* Sidebar Tabs */}
        <nav className="p-4 space-y-1">
          {[
            { id: 'inquiries', icon: <PhoneCall className="h-4.5 w-4.5" />, label: 'Inquiries Desk', badge: stats.totalInquiries },
            { id: 'toppers', icon: <Trophy className="h-4.5 w-4.5" />, label: 'Manage Toppers', badge: stats.totalToppers },
            { id: 'notes', icon: <FileText className="h-4.5 w-4.5" />, label: 'Study Notes', badge: stats.totalNotes },
            { id: 'gallery', icon: <ImageIcon className="h-4.5 w-4.5" />, label: 'Gallery', badge: stats.totalGallery },
            { id: 'testimonials', icon: <MessageSquare className="h-4.5 w-4.5" />, label: 'Reviews', badge: stats.totalTestimonials },
            { id: 'announcements', icon: <Megaphone className="h-4.5 w-4.5" />, label: 'Announcements', badge: stats.totalAnnouncements },
            { id: 'courses', icon: <BookOpen className="h-4.5 w-4.5" />, label: 'Batch / Courses', badge: 4 }
          ].map(tab => {
            const isActive = activePanel === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActivePanel(tab.id as any)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-chemgreen-500 text-white shadow-md shadow-chemgreen-500/10'
                    : 'text-navy-700 hover:bg-navy-50 dark:text-navy-300 dark:hover:bg-navy-900/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {tab.badge > 0 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-white text-chemgreen-600' : 'bg-slate-100 dark:bg-navy-900 text-navy-600 dark:text-navy-400'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
        
        {/* PANEL: INQUIRIES DESK */}
        {activePanel === 'inquiries' && (
          <div className="space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Admissions Inquiries Desk</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">View and follow up with student queries received from the website forms.</p>
              </div>
              <Users className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            {/* Inquiry cards list */}
            {inquiries.length === 0 ? (
              <div className="py-20 text-center text-navy-400 border border-dashed border-navy-200 dark:border-navy-800 rounded-2xl bg-white dark:bg-navy-950/40">
                <p className="font-semibold">No inquiries registered yet.</p>
                <p className="text-xs">Student leads will appear here immediately after form submissions.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inquiries.map(inq => (
                  <Card key={inq.id} variant="glass" className="relative p-6 space-y-4 border border-navy-100 dark:border-navy-900">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-navy-950 dark:text-white text-base leading-tight">
                          {inq.studentName}
                        </h3>
                        <p className="text-xs text-navy-400 mt-1">
                          Received: {new Date(inq.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        inq.status === 'Enrolled' 
                          ? 'bg-chemgreen-500 text-white' 
                          : inq.status === 'Contacted' 
                            ? 'bg-blue-600 text-white'
                            : 'bg-yellow-500 text-navy-950'
                      }`}>
                        {inq.status}
                      </span>
                    </div>

                    <div className="text-xs space-y-1.5 text-navy-700 dark:text-navy-300">
                      <p><b>Parent Phone:</b> <a href={`tel:${inq.parentPhone}`} className="hover:underline text-chemgreen-500 font-semibold">{inq.parentPhone}</a></p>
                      {inq.studentPhone && <p><b>Student Phone:</b> <a href={`tel:${inq.studentPhone}`} className="hover:underline">{inq.studentPhone}</a></p>}
                      {inq.email && <p><b>Email:</b> {inq.email}</p>}
                      <p><b>Course:</b> {inq.selectedCourse} ({inq.classLevel})</p>
                      {inq.message && <p className="bg-slate-100 dark:bg-navy-900/60 p-2.5 rounded-lg border border-navy-100 dark:border-navy-800 italic mt-2">"{inq.message}"</p>}
                    </div>

                    <div className="flex gap-2 justify-end border-t border-navy-100 dark:border-navy-900 pt-4 mt-2">
                      <select
                        value={inq.status}
                        onChange={e => handleInquiryStatus(inq.id, e.target.value as any)}
                        className="px-2.5 py-1 text-xs rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer"
                      >
                        <option value="Pending">Mark Pending</option>
                        <option value="Contacted">Mark Contacted</option>
                        <option value="Enrolled">Mark Enrolled</option>
                      </select>
                      <button 
                        onClick={() => handleInquiryDelete(inq.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PANEL: MANAGE TOPPERS */}
        {activePanel === 'toppers' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Topper Results Manager</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Add, list, or remove student achievements in Boards, JEE, and NEET.</p>
              </div>
              <PlusCircle className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            {/* Form */}
            <Card variant="glass" className="p-6">
              <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Add Topper Result</h2>
              <form onSubmit={handleAddTopper} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <input 
                  placeholder="Student Name" 
                  value={topperForm.studentName} 
                  onChange={e => setTopperForm(prev => ({ ...prev, studentName: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Score (e.g. 98.4%, 175/180)" 
                  value={topperForm.score} 
                  onChange={e => setTopperForm(prev => ({ ...prev, score: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Rank (e.g. AIR 45, Dist. Topper)" 
                  value={topperForm.rank} 
                  onChange={e => setTopperForm(prev => ({ ...prev, rank: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <select
                  value={topperForm.examName}
                  onChange={e => setTopperForm(prev => ({ ...prev, examName: e.target.value as any }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer"
                >
                  <option value="HSC Boards">HSC Boards</option>
                  <option value="NEET">NEET-UG</option>
                  <option value="JEE Main">JEE Main</option>
                  <option value="JEE Advanced">JEE Advanced</option>
                </select>
                <input 
                  type="number"
                  placeholder="Year (e.g. 2026)" 
                  value={topperForm.year} 
                  onChange={e => setTopperForm(prev => ({ ...prev, year: parseInt(e.target.value) || 2026 }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Badge (e.g. Chemistry 99/100)" 
                  value={topperForm.achievementBadge} 
                  onChange={e => setTopperForm(prev => ({ ...prev, achievementBadge: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Photo Unsplash URL (optional)" 
                  value={topperForm.photoUrl} 
                  onChange={e => setTopperForm(prev => ({ ...prev, photoUrl: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 sm:col-span-3"
                />
                <textarea 
                  placeholder="Quote or feedback message..." 
                  value={topperForm.description} 
                  onChange={e => setTopperForm(prev => ({ ...prev, description: e.target.value }))}
                  rows={2}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 sm:col-span-3"
                />
                <Button type="submit" className="sm:col-span-3">Add Topper Record</Button>
              </form>
            </Card>

            {/* List */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-navy-950 dark:text-white">Current Toppers List ({toppers.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {toppers.map(top => (
                  <div key={top.id} className="p-4 bg-white dark:bg-navy-950 rounded-xl border border-navy-100 dark:border-navy-900 flex justify-between items-center gap-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <img src={top.photoUrl} className="w-10 h-10 rounded-full object-cover shrink-0" alt="" />
                      <div>
                        <h4 className="font-bold text-navy-900 dark:text-white leading-tight">{top.studentName}</h4>
                        <p className="text-[10px] text-navy-400 mt-0.5">{top.examName} ({top.year}) • {top.score}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteTopper(top.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* PANEL: STUDY NOTES MANAGER */}
        {activePanel === 'notes' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Study Materials PDF Manager</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Upload notes, formulae charts, syllabus files for student downloads.</p>
              </div>
              <PlusCircle className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            <Card variant="glass" className="p-6">
              <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Add Study Material</h2>
              <form onSubmit={handleAddNote} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <input 
                  placeholder="Notes Title" 
                  value={noteForm.title} 
                  onChange={e => setNoteForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Chapter Name (e.g. Thermodynamics)" 
                  value={noteForm.chapterName} 
                  onChange={e => setNoteForm(prev => ({ ...prev, chapterName: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <select
                  value={noteForm.category}
                  onChange={e => setNoteForm(prev => ({ ...prev, category: e.target.value as any }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer"
                >
                  <option value="Class 11 Notes">Class 11 Notes</option>
                  <option value="Class 12 Notes">Class 12 Notes</option>
                  <option value="NEET Formulae">NEET Formulae</option>
                  <option value="JEE Formulae">JEE Formulae</option>
                  <option value="Syllabus">Syllabus</option>
                </select>
                <input 
                  placeholder="File Size (e.g. 3.2 MB)" 
                  value={noteForm.fileSize} 
                  onChange={e => setNoteForm(prev => ({ ...prev, fileSize: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <div className="sm:col-span-2 text-left bg-chemgreen-500/5 dark:bg-navy-900/60 p-3 rounded-lg border border-chemgreen-500/10 text-xs">
                  Note: Dynamically links storage bucket simulation files inside local storage fallback.
                </div>
                <Button type="submit" className="sm:col-span-2">Add Note File</Button>
              </form>
            </Card>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-navy-950 dark:text-white">Active Files List ({notes.length})</h2>
              <div className="space-y-2">
                {notes.map(n => (
                  <div key={n.id} className="p-4 bg-white dark:bg-navy-950 rounded-xl border border-navy-100 dark:border-navy-900 flex justify-between items-center gap-4 text-xs sm:text-sm">
                    <div>
                      <h4 className="font-bold text-navy-900 dark:text-white leading-tight">{n.title}</h4>
                      <p className="text-[10px] text-navy-400 mt-1">{n.category} • {n.chapterName} • {n.fileSize} • Downloaded: {n.downloadCount || 0} times</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteNote(n.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PANEL: GALLERY MANAGER */}
        {activePanel === 'gallery' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Campus Gallery Manager</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Add, list, or remove photos of classrooms, seminars, and events.</p>
              </div>
              <PlusCircle className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            <Card variant="glass" className="p-6">
              <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Add Photo</h2>
              <form onSubmit={handleAddGallery} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <input 
                  placeholder="Photo Title / Event Name" 
                  value={galleryForm.title} 
                  onChange={e => setGalleryForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <select
                  value={galleryForm.category}
                  onChange={e => setGalleryForm(prev => ({ ...prev, category: e.target.value as any }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer"
                >
                  <option value="Classroom">Classroom Infrastructure</option>
                  <option value="Events">Felicitation Events</option>
                  <option value="Seminars">Seminars & Guidance</option>
                  <option value="Activities">Student Activities</option>
                </select>
                <input 
                  placeholder="Unsplash Photo URL (Optional)" 
                  value={galleryForm.imageUrl} 
                  onChange={e => setGalleryForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 sm:col-span-2"
                />
                <Button type="submit" className="sm:col-span-2">Add Photo to Gallery</Button>
              </form>
            </Card>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-navy-950 dark:text-white">Gallery Photos ({gallery.length})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {gallery.map(item => (
                  <div key={item.id} className="p-3 bg-white dark:bg-navy-950 border border-navy-100 dark:border-navy-900 rounded-xl relative group">
                    <img src={item.imageUrl} className="w-full aspect-[4/3] object-cover rounded-lg" alt="" />
                    <div className="mt-2 flex justify-between items-center text-xs">
                      <div>
                        <h4 className="font-bold text-navy-900 dark:text-white leading-tight truncate max-w-[120px]">{item.title}</h4>
                        <p className="text-[10px] text-navy-400 mt-0.5">{item.category}</p>
                      </div>
                      <button 
                        onClick={() => handleDeleteGallery(item.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PANEL: REVIEWS MANAGER */}
        {activePanel === 'testimonials' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Testimonials & Reviews</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Add or manage reviews from students and parents shown on the landing page.</p>
              </div>
              <PlusCircle className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            <Card variant="glass" className="p-6">
              <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Add Testimonial</h2>
              <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <input 
                  placeholder="Student Name" 
                  value={testimonialForm.studentName} 
                  onChange={e => setTestimonialForm(prev => ({ ...prev, studentName: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Parent Name (Optional)" 
                  value={testimonialForm.parentName} 
                  onChange={e => setTestimonialForm(prev => ({ ...prev, parentName: e.target.value }))}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  placeholder="Score / Target (e.g. NEET 690, Chemistry 175/180)" 
                  value={testimonialForm.scoreOrCourse} 
                  onChange={e => setTestimonialForm(prev => ({ ...prev, scoreOrCourse: e.target.value }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <input 
                  type="number"
                  placeholder="Batch Year (e.g. 2025)" 
                  value={testimonialForm.year} 
                  onChange={e => setTestimonialForm(prev => ({ ...prev, year: parseInt(e.target.value) || 2026 }))}
                  required
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <textarea 
                  placeholder="Feedback Message" 
                  value={testimonialForm.feedback} 
                  onChange={e => setTestimonialForm(prev => ({ ...prev, feedback: e.target.value }))}
                  required
                  rows={3}
                  className="px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 sm:col-span-2"
                />
                <Button type="submit" className="sm:col-span-2">Add Testimonial Record</Button>
              </form>
            </Card>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-navy-950 dark:text-white">Active Testimonials ({testimonials.length})</h2>
              <div className="space-y-3">
                {testimonials.map(t => (
                  <div key={t.id} className="p-4 bg-white dark:bg-navy-950 border border-navy-100 dark:border-navy-900 rounded-xl flex justify-between items-start gap-4 text-xs sm:text-sm">
                    <div className="space-y-1.5 flex-1">
                      <h4 className="font-bold text-navy-900 dark:text-white leading-tight">
                        {t.studentName} {t.parentName && <span className="text-navy-400 font-semibold text-xs">({t.parentName})</span>}
                      </h4>
                      <p className="text-[10px] text-chemgreen-500 font-semibold">{t.scoreOrCourse} • Year {t.year}</p>
                      <p className="text-navy-600 dark:text-navy-300 italic leading-relaxed">"{t.feedback}"</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PANEL: ANNOUNCEMENTS MANAGER */}
        {activePanel === 'announcements' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Announcements Manager</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Publish alerts, new batch registrations, or scholarship timings.</p>
              </div>
              <PlusCircle className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            <Card variant="glass" className="p-6">
              <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Add Announcement</h2>
              <form onSubmit={handleAddAnnouncement} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    placeholder="Announcement Title" 
                    value={announcementForm.title} 
                    onChange={e => setAnnouncementForm(prev => ({ ...prev, title: e.target.value }))}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                  />
                  <label className="flex items-center gap-2 font-semibold text-navy-700 dark:text-navy-300 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={announcementForm.isImportant}
                      onChange={e => setAnnouncementForm(prev => ({ ...prev, isImportant: e.target.checked }))}
                      className="rounded border-navy-200 text-chemgreen-500 h-4 w-4"
                    />
                    Mark as Important (Highlight Alert)
                  </label>
                </div>
                <textarea 
                  placeholder="Alert content text..." 
                  value={announcementForm.content} 
                  onChange={e => setAnnouncementForm(prev => ({ ...prev, content: e.target.value }))}
                  required
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                />
                <Button type="submit" className="w-full">Publish Announcement</Button>
              </form>
            </Card>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-navy-950 dark:text-white">Active Alerts ({announcements.length})</h2>
              <div className="space-y-3">
                {announcements.map(ann => (
                  <div key={ann.id} className="p-4 bg-white dark:bg-navy-950 border border-navy-100 dark:border-navy-900 rounded-xl flex justify-between items-start gap-4 text-xs sm:text-sm">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-navy-900 dark:text-white leading-tight">{ann.title}</h4>
                        {ann.isImportant && (
                          <span className="bg-red-500/10 text-red-500 border border-red-500/20 text-[9px] font-bold px-1.5 py-0.5 rounded">
                            URGENT
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-navy-400 mt-1">Published: {new Date(ann.publishedAt).toLocaleDateString()}</p>
                      <p className="text-navy-600 dark:text-navy-300 leading-relaxed mt-1">{ann.content}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteAnnouncement(ann.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PANEL: BATCHES/COURSES MANAGER */}
        {activePanel === 'courses' && (
          <div className="space-y-8 text-left">
            <div className="flex items-center justify-between border-b border-navy-100 dark:border-navy-900 pb-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-navy-950 dark:text-white">Batches & Courses Config</h1>
                <p className="text-xs text-navy-500 dark:text-navy-400">Edit course batch timings, pricing labels, and highlighted topics.</p>
              </div>
              <BookOpen className="h-6 w-6 text-chemgreen-500 shrink-0" />
            </div>

            {selectedCourseEdit ? (
              <Card variant="glass" className="p-6">
                <h2 className="text-base font-bold text-navy-950 dark:text-white mb-4">Edit: {selectedCourseEdit.title}</h2>
                <form onSubmit={handleCourseUpdateSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-navy-600 dark:text-navy-300">Course subtitle</label>
                      <input 
                        value={selectedCourseEdit.subtitle} 
                        onChange={e => setSelectedCourseEdit(prev => prev ? ({ ...prev, subtitle: e.target.value }) : null)}
                        className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-navy-600 dark:text-navy-300">Duration</label>
                      <input 
                        value={selectedCourseEdit.duration} 
                        onChange={e => setSelectedCourseEdit(prev => prev ? ({ ...prev, duration: e.target.value }) : null)}
                        className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-navy-600 dark:text-navy-300">Fee Label</label>
                      <input 
                        value={selectedCourseEdit.fees} 
                        onChange={e => setSelectedCourseEdit(prev => prev ? ({ ...prev, fees: e.target.value }) : null)}
                        className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-navy-600 dark:text-navy-300">Target Exam</label>
                      <input 
                        value={selectedCourseEdit.targetExam} 
                        onChange={e => setSelectedCourseEdit(prev => prev ? ({ ...prev, targetExam: e.target.value }) : null)}
                        className="w-full px-3 py-2 rounded-lg border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit">Save Course Changes</Button>
                    <Button variant="outline" onClick={() => setSelectedCourseEdit(null)}>Cancel</Button>
                  </div>
                </form>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses.map(course => (
                  <Card key={course.id} variant="glass" className="p-6 space-y-4">
                    <div>
                      <span className="bg-chemgreen-500/10 text-chemgreen-500 text-[10px] font-bold px-2 py-0.5 rounded">
                        {course.category} Standard
                      </span>
                      <h3 className="font-extrabold text-navy-900 dark:text-white text-base mt-2">{course.title}</h3>
                      <p className="text-xs text-navy-400 mt-1">{course.subtitle}</p>
                    </div>

                    <div className="text-xs space-y-1 text-navy-700 dark:text-navy-300 border-t border-navy-100 dark:border-navy-900 pt-3">
                      <p><b>Duration:</b> {course.duration}</p>
                      <p><b>Fees:</b> {course.fees}</p>
                      <p><b>Target:</b> {course.targetExam}</p>
                    </div>

                    <div className="pt-2">
                      <Button size="sm" onClick={() => setSelectedCourseEdit(course)}>Edit Details</Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

      </main>

    </div>
  );
}
