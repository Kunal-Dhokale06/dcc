'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Download, FileType, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { getStudyMaterials, incrementNoteDownload } from '@/lib/db';
import { StudyMaterial } from '@/types';
import { INITIAL_NOTES } from '@/data/mockData';

export default function NotesPage() {
  const { toast } = useToast();
  const [notes, setNotes] = useState<StudyMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await getStudyMaterials();
        setNotes(data);
      } catch (e) {
        setNotes(INITIAL_NOTES);
      } finally {
        setLoading(false);
      }
    }
    loadNotes();
  }, []);

  const categories = [
    'All', 
    'Class 11 Notes', 
    'Class 12 Notes', 
    'NEET Formulae', 
    'JEE Formulae', 
    'Syllabus'
  ];

  // Filtering
  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          n.chapterName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || n.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = async (noteId: string, title: string) => {
    // 1. Trigger API/DB download count increment
    try {
      await incrementNoteDownload(noteId);
      
      // Update UI state locally
      setNotes(prev => 
        prev.map(item => 
          item.id === noteId 
            ? { ...item, downloadCount: (item.downloadCount || 0) + 1 }
            : item
        )
      );

      toast({
        title: 'Downloading Started',
        description: `Preparing: "${title}"...`,
        variant: 'success'
      });

      // 2. Simulate downloading by generating a dummy client-side text-blob and downloading it
      const element = document.createElement("a");
      const file = new Blob([
        `Dhage Chemistry Classes Study Material - ${title}\n` +
        `-----------------------------------------------------\n` +
        `This is a sample download file for ${title}.\n` +
        `For access to complete printed books, contact the center.\n` +
        `Prof. S. R. Dhage (M.Sc. Organic Chemistry, CSIR NET Qualified).`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${title.replace(/\s+/g, '_')}_StudyMaterial.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (e) {
      toast({
        title: 'Download Error',
        description: 'Failed to record download statistics.',
        variant: 'error'
      });
    }
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. Header Section */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <FileText className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Study Materials & Syllabus
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Access free revision charts, chapter formulas, official syllabus specifications, and hand-written chemistry notes.
          </p>
        </div>
      </section>

      {/* 2. Filter Bar */}
      <section className="py-6 border-b border-navy-100 dark:border-navy-900 bg-slate-50 dark:bg-navy-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            
            {/* Search */}
            <div className="relative w-full lg:max-w-xs shrink-0">
              <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-navy-400" />
              <input
                type="text"
                placeholder="Search chapters e.g. kinetics..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500"
              />
            </div>

            {/* Horizontal scroll list for categories on mobile */}
            <div className="flex gap-2 overflow-x-auto pb-1 max-w-full lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-chemgreen-500 text-white'
                      : 'bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-800 text-navy-700 dark:text-navy-300 hover:border-chemgreen-500/25'
                  }`}
                >
                  {cat === 'All' ? 'All Notes' : cat}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 3. Notes Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(n => (
                <div key={n} className="animate-pulse bg-slate-100 dark:bg-navy-900 h-[140px] rounded-2xl" />
              ))}
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="py-16 text-center space-y-2 text-navy-500">
              <FileType className="h-12 w-12 mx-auto opacity-35" />
              <p className="font-bold text-lg">No study material found matching your query.</p>
              <p className="text-xs">Adjust search parameters or check other categories.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              <AnimatePresence mode="popLayout">
                {filteredNotes.map((note, idx) => (
                  <motion.div
                    key={note.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="flex"
                  >
                    <Card variant="glass" className="w-full flex flex-col justify-between p-6 border border-navy-100 dark:border-navy-900">
                      
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <span className="bg-chemgreen-500/10 text-chemgreen-600 dark:text-chemgreen-400 border border-chemgreen-500/25 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                            {note.category}
                          </span>
                          <span className="text-[10px] text-navy-400 font-semibold">{note.fileSize}</span>
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-bold text-base text-navy-950 dark:text-white leading-tight">
                            {note.title}
                          </h3>
                          <p className="text-xs text-navy-500 dark:text-navy-400 font-semibold">
                            Chapter: {note.chapterName}
                          </p>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-navy-100 dark:border-navy-900/60 mt-6 flex items-center justify-between">
                        <div className="text-[10px] text-navy-400 font-semibold">
                          Downloaded: <b>{note.downloadCount || 0} times</b>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleDownload(note.id, note.title)}
                        >
                          Download PDF
                          <Download className="ml-1.5 h-4 w-4" />
                        </Button>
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
