'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Download, 
  CheckCircle, 
  GraduationCap, 
  BookOpen, 
  Award, 
  Users, 
  ChevronDown, 
  HelpCircle,
  Clock,
  Sparkles,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { addInquiry, getTopperResults } from '@/lib/db';
import { TopperResult } from '@/types';
import { INITIAL_TOPPERS } from '@/data/mockData';

// Simple CountUp Hook
function useCountUp(endValue: number, duration: number = 1.5, startTrigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!startTrigger) return;
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [endValue, duration, startTrigger]);
  return count;
}

export default function Home() {
  const { toast } = useToast();
  const formRef = useRef<HTMLDivElement>(null);
  const [toppers, setToppers] = useState<TopperResult[]>([]);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Counter Triggers
  const [inView, setInView] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    studentName: '',
    parentPhone: '',
    studentPhone: '',
    email: '',
    classLevel: '11th',
    selectedCourse: 'Class 11 Chemistry (Board Excellence)',
    message: ''
  });
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    // Fetch toppers
    async function loadData() {
      try {
        const results = await getTopperResults();
        setToppers(results.slice(0, 3)); // show top 3 on home page
      } catch (e) {
        setToppers(INITIAL_TOPPERS.slice(0, 3));
      }
    }
    loadData();

    // Intersection observer for counters
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Stats Counters
  const countYears = useCountUp(15, 1.2, inView);
  const countToppers = useCountUp(1200, 1.5, inView);
  const countSuccess = useCountUp(98, 1.2, inView);
  const countBatch = useCountUp(40, 1.0, inView);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentPhone) {
      toast({
        title: 'Missing Required Fields',
        description: 'Please enter the Student Name and Parent Phone Number.',
        variant: 'error'
      });
      return;
    }
    
    setFormLoading(true);
    try {
      await addInquiry(formData);
      toast({
        title: 'Admission Inquiry Submitted!',
        description: 'Thank you for contacting us. Prof. Dhage will get back to you shortly.',
        variant: 'success'
      });
      setFormData({
        studentName: '',
        parentPhone: '',
        studentPhone: '',
        email: '',
        classLevel: '11th',
        selectedCourse: 'Class 11 Chemistry (Board Excellence)',
        message: ''
      });
    } catch (err) {
      toast({
        title: 'Submission Failed',
        description: 'Something went wrong. Please check your network and try again.',
        variant: 'error'
      });
    } finally {
      setFormLoading(false);
    }
  };

  const coursesList = [
    {
      title: 'Class 11 Foundation',
      desc: 'Build strong fundamental concepts in physical, organic, & inorganic chemistry.',
      badge: '11th Science',
      link: '/courses'
    },
    {
      title: 'Class 12 Boards',
      desc: 'HSC & CBSE boards focus with complete syllabus coverage and paper writing drills.',
      badge: '12th Boards',
      link: '/courses'
    },
    {
      title: 'NEET Special Batch',
      desc: 'NCERT word-by-word analysis, high-yield OMR-based test practice, and error log reviews.',
      badge: 'Medical Exam',
      link: '/courses'
    },
    {
      title: 'JEE Main & Advanced',
      desc: 'Advanced problem solving, mechanisms maps, and physical chemistry calculus problems.',
      badge: 'IIT / Engineering',
      link: '/courses'
    }
  ];

  const faqs = [
    {
      q: 'What is the student-to-teacher ratio in each batch?',
      a: 'We restrict our batch size to a maximum of 40 students. This ensures that Prof. Dhage can pay individual attention to every single student, check their notebooks, and address doubts personally.'
    },
    {
      q: 'How often are tests conducted?',
      a: 'We conduct chapter-wise tests every Sunday. Once 30% of the syllabus is completed, we start holding cumulative monthly test sessions. Fully solved mock papers and feedback sheets are provided.'
    },
    {
      q: 'Do you provide study material?',
      a: 'Yes, we provide premium printed study modules, naming reaction booklets, physical chemistry formula sheets, and chapter-wise question banks containing solved past 15-year questions.'
    },
    {
      q: 'What happens if a student misses a lecture?',
      a: 'All our smart classroom lectures are recorded. In case a student misses a class due to illness or emergency, they can request the recorded video archive at our study cabin.'
    },
    {
      q: 'Can parents monitor their child’s progress?',
      a: 'Absolutely. We send automated test marks SMS to parents immediately after evaluation. Prof. Dhage also holds one-on-one Parent-Teacher Meetings (PTMs) every quarter.'
    }
  ];

  return (
    <div className="flex flex-col w-full relative">
      
      {/* BACKGROUND GRAPHIC BLOBS */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-chemgreen-500/5 blur-[120px] pointer-events-none -z-10 dark:bg-chemgreen-500/3" />
      <div className="absolute top-[80vh] left-0 w-[45vw] h-[45vw] rounded-full bg-navy-500/5 blur-[120px] pointer-events-none -z-10 dark:bg-navy-950/20" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center pt-8 pb-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-chemgreen-100 dark:bg-chemgreen-950/40 text-chemgreen-700 dark:text-chemgreen-400 text-xs font-bold uppercase tracking-wider shadow-sm border border-chemgreen-200/50 dark:border-chemgreen-500/10"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Pune’s Premier Chemistry Institute
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-navy-950 dark:text-white leading-[1.1] tracking-tight"
              >
                Master Chemistry. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-chemgreen-500 via-chemgreen-400 to-emerald-600">
                  Achieve Top Ranks.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-xl text-navy-700 dark:text-navy-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Specialized coaching for Class 11th, 12th Science, NEET, & JEE. We turn complex chemical structures and reactions into simple, logical diagrams.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <Button size="lg" onClick={scrollToForm} className="w-full sm:w-auto">
                  Enroll Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link href="/notes" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full">
                    Download Free Notes
                    <Download className="ml-2 h-4.5 w-4.5" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Hero Visual (Smart molecular graphic) */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full max-w-[380px] sm:max-w-[430px] aspect-square rounded-3xl bg-gradient-to-br from-navy-950 to-navy-900 dark:from-navy-900 dark:to-navy-950 p-8 shadow-2xl relative border border-navy-800 flex flex-col justify-between overflow-hidden"
              >
                {/* Visual lines */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-60" />
                
                {/* SVG chemical reaction */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 animate-pulse-soft">
                  <svg width="240" height="240" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className="text-chemgreen-400">
                    <polygon points="50,20 80,35 80,65 50,80 20,65 20,35" />
                    <line x1="50" y1="20" x2="50" y2="80" />
                    <circle cx="50" cy="50" r="10" />
                  </svg>
                </div>

                <div className="flex items-start justify-between z-10">
                  <span className="text-xs font-bold text-chemgreen-400 border border-chemgreen-500/30 px-3 py-1 rounded-full bg-chemgreen-950/40">
                    ✨ NEET/JEE Special
                  </span>
                  <GraduationCap className="h-8 w-8 text-chemgreen-500 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>

                <div className="space-y-4 z-10 pt-16">
                  <div className="flex -space-x-3">
                    <img className="w-10 h-10 rounded-full border-2 border-navy-900 object-cover" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80" alt="Topper" />
                    <img className="w-10 h-10 rounded-full border-2 border-navy-900 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Topper" />
                    <img className="w-10 h-10 rounded-full border-2 border-navy-900 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Topper" />
                    <div className="w-10 h-10 rounded-full border-2 border-navy-900 bg-chemgreen-500 flex items-center justify-center text-xs font-bold text-white">
                      +1k
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-lg leading-snug">
                    Over 1,200+ selections in premium Government colleges.
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-navy-300">
                    <CheckCircle className="h-4.5 w-4.5 text-chemgreen-400 shrink-0" />
                    <span>Average NEET Score: <b>165/180</b> in Chemistry</span>
                  </div>
                </div>

                {/* Floating chemistry item */}
                <div className="absolute top-1/3 right-4 bg-navy-900/90 dark:bg-navy-950/90 border border-chemgreen-500/20 p-3 rounded-2xl shadow-xl flex items-center gap-2 animate-float">
                  <div className="w-8 h-8 rounded-lg bg-chemgreen-500/10 flex items-center justify-center text-xs font-bold text-chemgreen-400">
                    H₂O
                  </div>
                  <div className="flex flex-col text-[10px] text-left">
                    <span className="font-bold text-white">Hydrogen Bonding</span>
                    <span className="text-navy-400">Physical Chemistry</span>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (COUNTER SECTION) */}
      <section ref={statsRef} className="py-12 bg-navy-950 text-white relative overflow-hidden border-y border-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-black text-chemgreen-400">
                {countYears}+
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-navy-300 uppercase">
                Years of Excellence
              </p>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-black text-chemgreen-400">
                {countToppers}+
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-navy-300 uppercase">
                NEET/JEE & Board Toppers
              </p>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-black text-chemgreen-400">
                {countSuccess}%
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-navy-300 uppercase">
                Success Ratio
              </p>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-5xl font-black text-chemgreen-400">
                {countBatch}
              </h2>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-navy-300 uppercase">
                Max Student Batch Size
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. TEACHER INTRO & ABOUT */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Teacher Image */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden bg-navy-100 dark:bg-navy-900 border-4 border-white dark:border-navy-800 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=80" 
                  alt="Prof. Dhage" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent p-6 text-white text-left">
                  <h4 className="font-bold text-lg">Prof. S. R. Dhage</h4>
                  <p className="text-xs text-chemgreen-400 font-medium">Founder & Head Faculty</p>
                </div>
              </motion.div>
            </div>

            {/* About Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
                MEET THE MENTOR
              </h3>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white leading-tight">
                Empowering Students to Visualize Chemistry, Not Memorize It.
              </h2>
              <p className="text-navy-700 dark:text-navy-300 leading-relaxed text-base">
                Dhage’s Chemistry Classes has been at the forefront of science education for over 15 years. Founded by <b>Prof. Dhage</b> (M.Sc. Chemistry, NET/GATE qualified), our teaching methodology focuses on core visualization of reactions and structural drawings rather than rote learning.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">Personal Doubt Solving Cabins</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">Daily Error-Log Review Sheets</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">Curated Chapter-wise Formula Books</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">Regular SMS Performance Updates</span>
                </div>
              </div>
              <div className="pt-4 flex items-center gap-4">
                <Link href="/teacher">
                  <Button variant="secondary">View Faculty Profile</Button>
                </Link>
                <Link href="/about">
                  <span className="text-sm font-bold text-navy-700 dark:text-navy-300 hover:text-chemgreen-500 transition-colors flex items-center gap-1 cursor-pointer">
                    Learn about teaching methods
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED COURSES */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950/20 border-y border-navy-100 dark:border-navy-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              OUR PROGRAMS
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white leading-tight">
              Structured Batches Designed for Excellence
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm sm:text-base">
              Every course offers comprehensive coverage, a robust test series, and dedicated sheets mapped directly to examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {coursesList.map((course, idx) => (
              <Card 
                key={idx} 
                variant="interactive" 
                hoverEffect
                delay={idx * 0.1}
                className="flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-chemgreen-600 dark:text-chemgreen-400 bg-chemgreen-500/10 rounded-md">
                    {course.badge}
                  </span>
                  <h3 className="text-lg font-bold text-navy-950 dark:text-white leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 leading-relaxed">
                    {course.desc}
                  </p>
                </div>
                <div className="pt-6">
                  <Link href="/courses" className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 hover:text-chemgreen-600 flex items-center gap-1">
                    Explore Syllabus & Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TOPPERS SPOTLIGHT */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              STUDENT CORNER
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white">
              Proud Selections & Board Toppers
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm sm:text-base">
              Success is a habit. Meet our achievers who cracked competitive engineering/medical exams with outstanding grades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {toppers.map((topper, idx) => (
              <Card key={topper.id} variant="glass" className="flex flex-col justify-between" delay={idx * 0.1}>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src={topper.photoUrl} 
                      alt={topper.studentName} 
                      className="w-14 h-14 rounded-full object-cover border border-chemgreen-500/20"
                    />
                    <div>
                      <h4 className="font-bold text-navy-950 dark:text-white text-base leading-tight">
                        {topper.studentName}
                      </h4>
                      <p className="text-xs text-navy-500 dark:text-navy-400 mt-0.5">{topper.examName} ({topper.year})</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold text-chemgreen-600 dark:text-chemgreen-400 bg-chemgreen-500/10 px-2 py-0.5 rounded-full">
                      {topper.score}
                    </span>
                    {topper.rank && (
                      <span className="text-[10px] font-bold text-white bg-navy-900 dark:bg-navy-800 px-2 py-0.5 rounded-full">
                        {topper.rank}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 italic leading-relaxed">
                    "{topper.description || 'Scored exceptional marks in Chemistry thanks to Prof. Dhage Sirs guidance and detailed testing series!'}"
                  </p>
                </div>
                <div className="pt-4 border-t border-navy-100 dark:border-navy-900 mt-4 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-chemgreen-500 dark:text-chemgreen-400">
                  <Award className="h-4.5 w-4.5" />
                  <span>{topper.achievementBadge}</span>
                </div>
              </Card>
            ))}
          </div>

          <div className="pt-4">
            <Link href="/results">
              <Button>View Full Results Dashboard</Button>
            </Link>
          </div>

        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950/20 border-y border-navy-100 dark:border-navy-900/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4">
            <HelpCircle className="h-10 w-10 text-chemgreen-500 mx-auto" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm">
              Got questions? We have answers. Find general inquiries about coaching procedures below.
            </p>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-2xl border border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 font-bold text-sm sm:text-base text-navy-950 dark:text-white text-left focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 text-navy-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-navy-600 dark:text-navy-300 border-t border-navy-50 dark:border-navy-900/40 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 7. INQUIRY FORM */}
      <section ref={formRef} className="py-24 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <Card variant="glass" className="w-full p-8 sm:p-12 relative overflow-hidden">
            
            {/* Tiny accent badge */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-chemgreen-500/10 rounded-bl-[100px] pointer-events-none" />

            <div className="space-y-3 mb-8">
              <GraduationCap className="h-10 w-10 text-chemgreen-500 mx-auto" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950 dark:text-white">
                Book Your Free Demo Lecture
              </h2>
              <p className="text-navy-600 dark:text-navy-400 text-xs sm:text-sm max-w-lg mx-auto">
                Fill out this quick form to reserve a seat in Prof. Dhage Sir's interactive orientation classes. No commitment required.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Student Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Parent Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="parentPhone"
                    required
                    value={formData.parentPhone}
                    onChange={handleInputChange}
                    placeholder="10 digit number"
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Student Phone Number
                  </label>
                  <input
                    type="tel"
                    name="studentPhone"
                    value={formData.studentPhone}
                    onChange={handleInputChange}
                    placeholder="Optional"
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. student@gmail.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Current Class Level
                  </label>
                  <select
                    name="classLevel"
                    value={formData.classLevel}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 cursor-pointer"
                  >
                    <option value="11th">Moving to Class 11th</option>
                    <option value="12th">Moving to Class 12th</option>
                    <option value="NEET">NEET Repeater / Aspirant</option>
                    <option value="JEE">JEE Repeater / Aspirant</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                    Select Target Course
                  </label>
                  <select
                    name="selectedCourse"
                    value={formData.selectedCourse}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 cursor-pointer"
                  >
                    <option value="Class 11 Chemistry (Board Excellence)">Class 11 Chemistry (Boards)</option>
                    <option value="Class 12 Chemistry (Board Mastery)">Class 12 Chemistry (Boards)</option>
                    <option value="Target NEET Chemistry (Achievers Batch)">NEET Chemistry Prep</option>
                    <option value="Target JEE Chemistry (Main & Advanced)">JEE Chemistry Prep</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-navy-700 dark:text-navy-300 uppercase tracking-wider">
                  Doubt / Question or Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Ask a question about timings, fee structure, batch starts..."
                  className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
                />
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  className="w-full" 
                  isLoading={formLoading}
                >
                  Submit Admission Inquiry
                </Button>
              </div>

            </form>

          </Card>
        </div>
      </section>

    </div>
  );
}
