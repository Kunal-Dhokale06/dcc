'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, HeartHandshake, CheckCircle, Quote, Star } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function TeacherProfilePage() {
  const credentials = [
    {
      icon: <Award className="h-6 w-6 text-chemgreen-500" />,
      title: 'Qualifications',
      desc: 'M.Sc. Organic Chemistry (Pune University), CSIR NET Qualified (All India Rank 34), GATE Qualified (99.6 Percentile).'
    },
    {
      icon: <BookOpen className="h-6 w-6 text-chemgreen-500" />,
      title: 'Experience',
      desc: '15+ years of classroom mentoring. Ex-faculty of premier national coaching brands in Kota and Mumbai.'
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-chemgreen-500" />,
      title: 'Success Ratio',
      desc: '92% of regular student batch scoring 90+ marks in Chemistry. Class average of 165/180 in NEET chemistry.'
    }
  ];

  const expertises = [
    {
      title: 'Organic Chemistry',
      subtitle: 'Synthesis & Named Mechanisms',
      desc: 'Organic mechanisms are taught as a logical flow of electrons. Prof. Dhage utilizes custom reaction map charts showing relationships between hydrocarbons, aldehydes, ketones, and carboxylic acids, eliminating blank memorization.'
    },
    {
      title: 'Inorganic Chemistry',
      subtitle: 'Mnemonics & Orbital Models',
      desc: 'Often considered a dry memorization subject, Prof. Dhage structures coordination compounds and periodic properties using colorful mnemonics, d-orbital crystal field models, and word-to-word NCERT reviews.'
    },
    {
      title: 'Physical Chemistry',
      subtitle: 'Calculus & Analytical Calculations',
      desc: 'Focuses on numerical solving algorithms. Prof. Dhage breaks down chemical kinetics, electrochemistry, and ionic equilibrium into simple step-by-step mathematical procedures, improving calculation speed.'
    }
  ];

  return (
    <div className="flex flex-col w-full">
      
      {/* Hero Intro Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 relative overflow-hidden border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Bio Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden bg-navy-900 border-4 border-navy-800 shadow-2xl relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=80" 
                  alt="Prof. S. R. Dhage" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Profile Info */}
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="bg-chemgreen-500/20 text-chemgreen-400 border border-chemgreen-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  M.Sc. Organic Chemistry
                </span>
                <span className="bg-navy-900 text-navy-300 border border-navy-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  CSIR NET AIR 34
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Prof. S. R. Dhage
              </h1>
              <p className="text-chemgreen-400 text-lg sm:text-xl font-bold uppercase tracking-widest">
                Founder & Master Educator
              </p>
              
              <div className="max-w-3xl">
                <Quote className="h-8 w-8 text-chemgreen-500/30 mb-2 -ml-2" />
                <p className="text-navy-300 text-base sm:text-lg italic leading-relaxed">
                  "Chemistry is not a subject of memorization. It is the language of atoms and molecular movements. If you can visualize the movement of electrons, naming reactions become as natural as breathing."
                </p>
              </div>

              <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start pt-2">
                <div className="flex items-center gap-1.5 text-yellow-400 text-sm font-bold">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <span className="text-white ml-1">5.0 Star Rated Mentor</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Credentials Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((cred, idx) => (
              <Card key={idx} variant="glass" className="space-y-4 p-8">
                <div className="w-12 h-12 rounded-xl bg-chemgreen-500/10 flex items-center justify-center">
                  {cred.icon}
                </div>
                <h3 className="text-lg font-bold text-navy-950 dark:text-white">
                  {cred.title}
                </h3>
                <p className="text-navy-700 dark:text-navy-300 text-xs sm:text-sm leading-relaxed">
                  {cred.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Teaching Philosophy details */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950/20 border-y border-navy-100 dark:border-navy-900/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6 text-left">
              <h2 className="text-3xl font-extrabold text-navy-950 dark:text-white leading-tight">
                Teaching Philosophy: Visual Mapping & Error Resolution
              </h2>
              <p className="text-navy-700 dark:text-navy-300 text-sm sm:text-base leading-relaxed">
                Over his 15+ years of teaching, Prof. Dhage developed a unique teaching system called **VME (Visual-Mapping-Evaluation)**. 
              </p>
              <ul className="space-y-3.5">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">
                    Eliminating rote learning through electronic push visualization models.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">
                    Constructing structured mindmaps linking physical variables to kinetics and rate equations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-navy-800 dark:text-navy-200">
                    Strict error logs that force student correction loops immediately.
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-navy-100 dark:border-navy-900 shadow-xl bg-navy-950 flex items-center justify-center p-6 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/5 via-transparent to-transparent opacity-50" />
              <div className="space-y-4 relative z-10 text-white">
                <div className="text-chemgreen-400 font-black text-6xl">
                  1,200+
                </div>
                <div className="text-sm font-bold tracking-wider uppercase text-navy-300">
                  Engineering & Medical Ranks
                </div>
                <p className="text-xs text-navy-400 max-w-xs mx-auto leading-relaxed">
                  Mentoring future doctors and IITians to secure top seats in AIIMS, GMC, IIT-B, IIT-D, and BITS.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Subject Expertise Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              FIELDS OF STUDY
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white">
              Subject Expertise & Focus Areas
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm">
              Tailoring the pedagogical methodology specifically for each category of Chemical Science.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {expertises.map((exp, idx) => (
              <Card key={idx} variant="glass" className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400">
                    {exp.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-navy-950 dark:text-white">
                    {exp.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  {exp.desc}
                </p>
              </Card>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
