'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { addInquiry } from '@/lib/db';

// Inner Form Component that uses useSearchParams
function ContactFormContent() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    studentName: '',
    parentPhone: '',
    studentPhone: '',
    email: '',
    classLevel: '11th',
    selectedCourse: 'Class 11 Chemistry (Board Excellence)',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  // Set selected course from query parameters if present
  useEffect(() => {
    const courseParam = searchParams.get('course');
    if (courseParam) {
      setFormData(prev => ({
        ...prev,
        selectedCourse: courseParam,
        // Match standard category mapping
        classLevel: courseParam.includes('11th') 
          ? '11th' 
          : courseParam.includes('12th') 
            ? '12th' 
            : courseParam.includes('NEET') 
              ? 'NEET' 
              : 'JEE'
      }));
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.parentPhone) {
      toast({
        title: 'Missing Fields',
        description: 'Please complete all required fields (*).',
        variant: 'error'
      });
      return;
    }

    setLoading(true);
    try {
      await addInquiry(formData);
      toast({
        title: 'Inquiry Registered!',
        description: 'Thank you. Our admissions counselor will contact you within 24 hours.',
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
        title: 'Failed to Register',
        description: 'Connection failed. Please retry.',
        variant: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Student Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="studentName"
            required
            value={formData.studentName}
            onChange={handleInputChange}
            placeholder="e.g. Anand Sen"
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Parent Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="parentPhone"
            required
            value={formData.parentPhone}
            onChange={handleInputChange}
            placeholder="10-digit number"
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Student Mobile Number
          </label>
          <input
            type="tel"
            name="studentPhone"
            value={formData.studentPhone}
            onChange={handleInputChange}
            placeholder="Optional"
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="e.g. name@gmail.com"
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Select Class
          </label>
          <select
            name="classLevel"
            value={formData.classLevel}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 cursor-pointer text-navy-950 dark:text-white"
          >
            <option value="11th">Class 11th Science</option>
            <option value="12th">Class 12th Science</option>
            <option value="NEET">NEET Repeater / Aspirant</option>
            <option value="JEE">JEE Repeater / Aspirant</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
            Target Course
          </label>
          <select
            name="selectedCourse"
            value={formData.selectedCourse}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 cursor-pointer text-navy-950 dark:text-white"
          >
            <option value="Class 11 Chemistry (Board Excellence)">Class 11 Chemistry (Boards)</option>
            <option value="Class 12 Chemistry (Board Mastery)">Class 12 Chemistry (Boards)</option>
            <option value="Target NEET Chemistry (Achievers Batch)">NEET Chemistry Prep</option>
            <option value="Target JEE Chemistry (Main & Advanced)">JEE Chemistry Prep</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-navy-300">
          Message / Special Requirements
        </label>
        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleInputChange}
          placeholder="Ask questions about fee structure, scholarships, batch timings..."
          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900 text-sm focus:outline-none focus:border-chemgreen-500 text-navy-950 dark:text-white"
        />
      </div>

      <div className="pt-2">
        <Button 
          type="submit" 
          className="w-full"
          isLoading={loading}
        >
          Submit Inquiry Details
          <Send className="ml-1.5 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-chemgreen-500" />,
      title: 'Our Location',
      details: '1st Floor, Science Heights Building, Opp. City Library, College Road, Pune, Maharashtra - 411005'
    },
    {
      icon: <Phone className="h-6 w-6 text-chemgreen-500" />,
      title: 'Phone Contact',
      details: 'Principal Desk: +91 98765 43210\nAdmission Helpline: +91 98765 43211'
    },
    {
      icon: <Mail className="h-6 w-6 text-chemgreen-500" />,
      title: 'Email Queries',
      details: 'info@dhagechemistry.com\nadmissions@dhagechemistry.com'
    },
    {
      icon: <Clock className="h-6 w-6 text-chemgreen-500" />,
      title: 'Office Hours',
      details: 'Monday - Saturday: 08:30 AM - 08:30 PM\nSunday: 09:00 AM - 01:00 PM'
    }
  ];

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. Header Section */}
      <section className="bg-navy-950 text-white py-16 sm:py-24 text-center relative border-b border-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-chemgreen-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <MessageSquare className="h-12 w-12 text-chemgreen-400 mx-auto animate-float" />
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Connect With Us
          </h1>
          <p className="text-navy-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Drop by our campus, call our desk, or register an admission inquiry directly below.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Info Grid (Col-Span 5) */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div className="grid grid-cols-1 gap-6 text-left">
                {contactInfo.map((info, idx) => (
                  <Card key={idx} variant="glass" className="flex gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl bg-chemgreen-500/10 flex items-center justify-center shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-navy-950 dark:text-white text-base leading-tight">
                        {info.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-300 leading-relaxed mt-1.5 whitespace-pre-line">
                        {info.details}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Form card (Col-Span 7) */}
            <div className="lg:col-span-7">
              <Card variant="glass" className="p-8 sm:p-10 text-left h-full flex flex-col justify-center relative overflow-hidden">
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-black tracking-widest text-chemgreen-500 dark:text-chemgreen-400 uppercase">
                    ADMISSIONS 2026-27
                  </span>
                  <h2 className="text-2xl font-extrabold text-navy-950 dark:text-white">
                    Submit Inquiry Form
                  </h2>
                </div>
                
                {/* Wrapped Contact Form inside Suspense boundary */}
                <Suspense fallback={
                  <div className="py-20 text-center text-navy-400 animate-pulse">
                    Loading form details...
                  </div>
                }>
                  <ContactFormContent />
                </Suspense>

              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Google Maps Embed */}
      <section className="h-[450px] w-full relative border-t border-navy-100 dark:border-navy-900 bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.128212130364!2d73.81643231489345!3d18.517565387413693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf366aa24b79%3A0xb68e7b3dbd3910c2!2sCollege%20Road%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1629876543210!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          title="Dhage Chemistry Classes Location Map"
          className="grayscale dark:invert"
        />
      </section>

    </div>
  );
}
