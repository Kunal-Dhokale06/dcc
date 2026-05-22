'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, ShieldAlert, GraduationCap, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function AboutPage() {
  const pillars = [
    {
      icon: <Target className="h-8 w-8 text-chemgreen-500" />,
      title: 'Our Mission',
      desc: 'To demystify chemistry by rendering microscopic interactions in simple, visual, and logical structures, paving the way for top engineering and medical careers.'
    },
    {
      icon: <Compass className="h-8 w-8 text-chemgreen-500" />,
      title: 'Our Vision',
      desc: 'To establish Dhage’s Chemistry Classes as the benchmark of conceptual education, developing students who excel not just in exams, but in higher scientific pursuits.'
    }
  ];

  const methodology = [
    {
      step: '01',
      title: 'Conceptual Visualization',
      desc: 'We do not teach formulas in isolation. Every reaction mechanism is explained through structural drawings and 3D molecular representations.'
    },
    {
      step: '02',
      title: 'Rigorous Weekly Evaluations',
      desc: 'Sunday test series are mandatory. Every answer sheet is hand-marked with personalized correction comments indicating exactly where marks were lost.'
    },
    {
      step: '03',
      title: 'Active Mistake Logs',
      desc: 'Students maintain a "Mistake Logbook". Every incorrect question from Sunday tests must be rewritten and solved three times to ensure correction.'
    },
    {
      step: '04',
      title: 'Limited Batch Size',
      desc: 'We cap our batch sizes at 40. Prof. Dhage reviews every student’s notebook during class to ensure active participation and conceptual tracking.'
    }
  ];

  const infrastructure = [
    {
      title: 'Spacious Classrooms',
      desc: 'Equipped with digital interactive panels, premium acoustics, and air conditioning for optimal focus.',
      img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&auto=format&fit=crop&q=80'
    },
    {
      title: 'Visualization Lab',
      desc: 'A dedicated workspace with physical ball-and-stick models and screen stations to explore structural isomers.',
      img: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=500&auto=format&fit=crop&q=80'
    },
    {
      title: 'Doubt Cabin Office',
      desc: 'Private cabins available daily from 2 PM to 5 PM where students get one-on-one time with Prof. Dhage.',
      img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=80'
    }
  ];

  const timeline = [
    {
      year: '2010',
      title: 'First Chemistry Batch',
      desc: 'Prof. Dhage launched the institute in Pune with a small room of 15 students preparing for State Boards.'
    },
    {
      year: '2014',
      title: 'First JEE Ranker',
      desc: 'Achieved our first IIT-JEE Advanced selection with a student scoring 95/120 in JEE Chemistry.'
    },
    {
      year: '2018',
      title: 'Smart Classroom Transition',
      desc: 'Renovated our setup with interactive screens and smart-recording facilities for missed lectures.'
    },
    {
      year: '2022',
      title: 'NEET Achievers Batch Launched',
      desc: 'Introduced high-speed OMR-testing structures. Chemistry average climbed to a stellar 162/180.'
    },
    {
      year: '2025',
      title: 'Perfect Chemistry Score',
      desc: 'Aditya Deshmukh secured a perfect 100 Percentile in JEE Main Chemistry, clinching AIR 284.'
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Page Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <GraduationCap className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            About Our Institute
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Founded with the philosophy that chemistry is a logical language rather than a set of items to memorize.
          </p>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((p, idx) => (
              <Card key={idx} variant="glass" className="space-y-4 p-8">
                <div className="w-14 h-14 rounded-2xl bg-chemgreen-500/10 flex items-center justify-center">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-navy-950 dark:text-white">{p.title}</h3>
                <p className="text-navy-700 dark:text-navy-300 text-sm leading-relaxed">{p.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Teaching Methodology */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950/20 border-y border-navy-100 dark:border-navy-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              METHODOLOGY
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white leading-tight">
              Our 4-Pillar Pedagogical System
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm">
              We apply strict cognitive strategies to help science students map equations, mechanisms, and calculation procedures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {methodology.map((m, idx) => (
              <div key={idx} className="space-y-4 relative group">
                <div className="text-5xl font-black text-chemgreen-500/20 group-hover:text-chemgreen-500/40 transition-colors">
                  {m.step}
                </div>
                <h3 className="text-lg font-bold text-navy-950 dark:text-white">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Infrastructure Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              STUDY ENVIRONMENT
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white">
              Campus Facilities & Infrastructure
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm">
              Creating a comfortable, distraction-free environment that maximizes learning capacity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {infrastructure.map((infra, idx) => (
              <Card key={idx} variant="interactive" className="p-0 overflow-hidden group">
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-navy-900">
                  <img 
                    src={infra.img} 
                    alt={infra.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-bold text-lg text-navy-950 dark:text-white">{infra.title}</h3>
                  <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 leading-relaxed">{infra.desc}</p>
                </div>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Milestone Achievements Timeline */}
      <section className="py-20 bg-slate-50 dark:bg-navy-950/20 border-t border-navy-100 dark:border-navy-900/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase">
              TIMELINE
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white">
              Our Journey & Milestones
            </h2>
            <p className="text-navy-600 dark:text-navy-400 text-sm">
              A decade and a half of dedicated chemical education excellence.
            </p>
          </div>

          <div className="relative border-l border-navy-200 dark:border-navy-800 text-left pl-6 ml-4 space-y-10">
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-chemgreen-500 border border-white dark:border-navy-950 shadow-md ring-4 ring-chemgreen-500/10" />
                
                <span className="text-xs font-black text-chemgreen-500 dark:text-chemgreen-400 bg-chemgreen-500/10 px-2.5 py-0.5 rounded-full">
                  {item.year}
                </span>
                <h3 className="font-bold text-base text-navy-950 dark:text-white mt-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 leading-relaxed mt-1">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
