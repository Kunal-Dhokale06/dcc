'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Clock, 
  Wallet, 
  CalendarDays, 
  BookOpenText, 
  FileCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getCourses } from '@/lib/db';
import { Course } from '@/types';
import { INITIAL_COURSES } from '@/data/mockData';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [activeTab, setActiveTab] = useState<'All' | '11th' | '12th' | 'NEET' | 'JEE'>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (e) {
        setCourses(INITIAL_COURSES);
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  const filteredCourses = activeTab === 'All' 
    ? courses 
    : courses.filter(c => c.category === activeTab);

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. Header Section */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <Sparkles className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Our Coaching Programs
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From basic chemical conceptual foundations in 11th standard to advanced competitive rankings in NEET and JEE.
          </p>
        </div>
      </section>

      {/* 2. Filter Tabs */}
      <section className="py-8 bg-slate-50 dark:bg-navy-950/20 border-b border-navy-100 dark:border-navy-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {(['All', '11th', '12th', 'NEET', 'JEE'] as const).map((tab) => {
              const isActive = activeTab === tab;
              const labels = {
                All: 'All Programs',
                '11th': 'Class 11 Chemistry',
                '12th': 'Class 12 Chemistry',
                NEET: 'NEET Aspirants',
                JEE: 'JEE Aspirants'
              };
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-chemgreen-500 border-chemgreen-500 text-white shadow-md shadow-chemgreen-500/10'
                      : 'bg-white dark:bg-navy-900 border-navy-100 dark:border-navy-900 text-navy-700 dark:text-navy-300 hover:border-chemgreen-500/30'
                  }`}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Courses Grid List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[1, 2].map(n => (
                <div key={n} className="animate-pulse bg-slate-100 dark:bg-navy-900 h-[380px] rounded-3xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <AnimatePresence mode="popLayout">
                {filteredCourses.map((course, idx) => (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-full"
                  >
                    <Card variant="glass" className="p-8 sm:p-10 flex flex-col justify-between h-full border border-navy-100 dark:border-navy-900">
                      
                      <div className="space-y-6">
                        {/* Title and Badge */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="bg-chemgreen-500/10 text-chemgreen-600 dark:text-chemgreen-400 border border-chemgreen-500/20 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                              Target: {course.targetExam}
                            </span>
                            <span className="text-xs text-navy-500 dark:text-navy-400 font-bold uppercase">
                              {course.category} Standard
                            </span>
                          </div>
                          <h2 className="text-2xl font-extrabold text-navy-950 dark:text-white leading-tight">
                            {course.title}
                          </h2>
                          <p className="text-sm text-navy-600 dark:text-navy-300">
                            {course.subtitle}
                          </p>
                        </div>

                        {/* Batch stats grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-navy-100 dark:border-navy-900/60 py-4 text-xs sm:text-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4.5 w-4.5 text-chemgreen-500 shrink-0" />
                            <span><b>Duration:</b> {course.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Wallet className="h-4.5 w-4.5 text-chemgreen-500 shrink-0" />
                            <span><b>Fees:</b> {course.fees}</span>
                          </div>
                        </div>

                        {/* Covered Chapters */}
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-navy-200">
                            Topics / Concepts Highlighted:
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                            {course.topics.map((t, i) => (
                              <div key={i} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-chemgreen-500 shrink-0 mt-2" />
                                <span className="text-navy-700 dark:text-navy-300 leading-snug">{t}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Batch timings list */}
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-navy-200 flex items-center gap-1.5">
                            <CalendarDays className="h-4.5 w-4.5 text-chemgreen-500" />
                            Batch Timings Available:
                          </h3>
                          <ul className="space-y-1.5 text-xs text-navy-700 dark:text-navy-300 list-disc pl-5">
                            {course.batchTimings.map((time, i) => (
                              <li key={i}>{time}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Study Material & Test Series */}
                        <div className="space-y-3.5 pt-2">
                          <div className="flex items-start gap-2.5">
                            <BookOpenText className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                            <div className="text-xs sm:text-sm">
                              <span className="font-bold text-navy-800 dark:text-navy-200">Study Materials:</span>{' '}
                              <span className="text-navy-600 dark:text-navy-300">{course.studyMaterialInfo}</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <FileCheck className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                            <div className="text-xs sm:text-sm">
                              <span className="font-bold text-navy-800 dark:text-navy-200">Test Series:</span>{' '}
                              <span className="text-navy-600 dark:text-navy-300">{course.testSeriesDetails}</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      <div className="pt-8 mt-6 border-t border-navy-100 dark:border-navy-900 flex items-center justify-between">
                        <Link href={`/contact?inquiry=true&course=${encodeURIComponent(course.title)}`} className="w-full">
                          <Button className="w-full">
                            Enroll in this Program
                            <ArrowRight className="ml-2 h-4.5 w-4.5" />
                          </Button>
                        </Link>
                      </div>

                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
