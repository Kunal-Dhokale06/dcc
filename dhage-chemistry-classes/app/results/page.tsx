'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Award, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Chart } from '@/components/ui/Chart';
import { getTopperResults } from '@/lib/db';
import { TopperResult } from '@/types';
import { INITIAL_TOPPERS } from '@/data/mockData';

export default function ResultsPage() {
  const [toppers, setToppers] = useState<TopperResult[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExam, setSelectedExam] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');

  useEffect(() => {
    async function loadToppers() {
      try {
        const data = await getTopperResults();
        setToppers(data);
      } catch (e) {
        setToppers(INITIAL_TOPPERS);
      } finally {
        setLoading(false);
      }
    }
    loadToppers();
  }, []);

  // Filter logic
  const filteredToppers = toppers.filter(t => {
    const matchesSearch = t.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.achievementBadge.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExam = selectedExam === 'All' || 
                        (selectedExam === 'Boards' && t.examName === 'HSC Boards') ||
                        (selectedExam === 'NEET' && t.examName === 'NEET') ||
                        (selectedExam === 'JEE' && (t.examName === 'JEE Main' || t.examName === 'JEE Advanced'));
    const matchesYear = selectedYear === 'All' || t.year.toString() === selectedYear;

    return matchesSearch && matchesExam && matchesYear;
  });

  // Chart Data
  const selectionGrowthData = [
    { label: '2021', value: 85 },
    { label: '2022', value: 110 },
    { label: '2023', value: 142 },
    { label: '2024', value: 195 },
    { label: '2025', value: 254 }
  ];

  const averageImprovementData = [
    { label: 'Entry Test', value: 45 },
    { label: 'Month 3', value: 58 },
    { label: 'Month 6', value: 72 },
    { label: 'Month 9', value: 84 },
    { label: 'Real Exam', value: 94 }
  ];

  const examOptions = ['All', 'Boards', 'NEET', 'JEE'];
  const yearOptions = ['All', '2025', '2024', '2023'];

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. Header Section */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <Trophy className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Our Hall of Fame
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Witness the achievements of our toppers in JEE Main/Advanced, NEET, and standard Boards Chemistry.
          </p>
        </div>
      </section>

      {/* 2. Visual Statistics & Growth charts */}
      <section className="py-16 bg-slate-50 dark:bg-navy-950/20 border-b border-navy-100 dark:border-navy-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            
            {/* Chart 1: Selections */}
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-chemgreen-500" />
                <h2 className="text-xl font-bold text-navy-950 dark:text-white">
                  Annual Selections Growth (JEE & NEET)
                </h2>
              </div>
              <p className="text-xs text-navy-600 dark:text-navy-400">
                Number of coaching students scoring above 95 Percentile in JEE Chemistry or 150+ in NEET Chemistry.
              </p>
              <Chart type="bar" data={selectionGrowthData} yMax={300} ySuffix=" Students" />
            </div>

            {/* Chart 2: Student Score Curve */}
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-chemgreen-500" />
                <h2 className="text-xl font-bold text-navy-950 dark:text-white">
                  Average Syllabus Improvement Curve
                </h2>
              </div>
              <p className="text-xs text-navy-600 dark:text-navy-400">
                Month-by-month chemical mockup test percentage average comparison for joined students.
              </p>
              <Chart type="line" data={averageImprovementData} yMax={100} ySuffix="%" />
            </div>

          </div>
        </div>
      </section>

      {/* 3. Search & Filter Bar */}
      <section className="py-6 border-b border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-navy-400" />
              <input
                type="text"
                placeholder="Search toppers by name..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
              />
            </div>

            {/* Select Options */}
            <div className="flex gap-4 w-full md:w-auto items-center justify-end">
              
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-navy-400 shrink-0" />
                <span className="text-xs font-bold text-navy-500 uppercase">Exam:</span>
                <select
                  value={selectedExam}
                  onChange={e => setSelectedExam(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer focus:outline-none"
                >
                  {examOptions.map(opt => (
                    <option key={opt} value={opt}>{opt === 'All' ? 'All Exams' : opt}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-navy-500 uppercase">Year:</span>
                <select
                  value={selectedYear}
                  onChange={e => setSelectedYear(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 cursor-pointer focus:outline-none"
                >
                  {yearOptions.map(opt => (
                    <option key={opt} value={opt}>{opt === 'All' ? 'All Years' : opt}</option>
                  ))}
                </select>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. Toppers Cards Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(n => (
                <div key={n} className="animate-pulse bg-slate-100 dark:bg-navy-900 h-[250px] rounded-3xl" />
              ))}
            </div>
          ) : filteredToppers.length === 0 ? (
            <div className="py-12 space-y-2 text-navy-500">
              <Award className="h-10 w-10 mx-auto opacity-35" />
              <p className="font-semibold text-lg">No toppers found matching your selection.</p>
              <p className="text-xs">Try adjusting your filters or search keywords.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left items-stretch">
              <AnimatePresence mode="popLayout">
                {filteredToppers.map((topper, idx) => (
                  <motion.div
                    key={topper.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col h-full"
                  >
                    <Card variant="glass" className="flex flex-col justify-between h-full border border-navy-100 dark:border-navy-900">
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <img 
                            src={topper.photoUrl} 
                            alt={topper.studentName} 
                            className="w-14 h-14 rounded-full object-cover border border-chemgreen-500/20 shrink-0"
                          />
                          <div>
                            <h4 className="font-extrabold text-navy-950 dark:text-white text-base leading-tight">
                              {topper.studentName}
                            </h4>
                            <p className="text-xs text-navy-500 dark:text-navy-400 mt-0.5">
                              {topper.examName} • Class of {topper.year}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <span className="text-[10px] font-bold text-chemgreen-600 dark:text-chemgreen-400 bg-chemgreen-500/10 px-2.5 py-0.5 rounded-full border border-chemgreen-500/10">
                            {topper.score}
                          </span>
                          {topper.rank && (
                            <span className="text-[10px] font-bold text-white bg-navy-900 dark:bg-navy-800 px-2.5 py-0.5 rounded-full border border-navy-800">
                              {topper.rank}
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 italic leading-relaxed">
                          "{topper.description || 'Secured exceptional ranks with Prof. Dhages chemistry worksheets and weekly board exams.'}"
                        </p>
                      </div>

                      <div className="pt-4 border-t border-navy-100 dark:border-navy-900 mt-6 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chemgreen-500 dark:text-chemgreen-400">
                        <Award className="h-4.5 w-4.5 shrink-0" />
                        <span>{topper.achievementBadge}</span>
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
