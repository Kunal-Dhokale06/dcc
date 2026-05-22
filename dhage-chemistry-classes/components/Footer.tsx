'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Phone, Mail, MapPin, Send, ArrowRight } from 'lucide-react';
import { useToast } from './ui/Toast';

function Facebook({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Youtube({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function Footer() {
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    if (email) {
      toast({
        title: 'Subscription Successful!',
        description: 'Thank you for subscribing to our newsletter updates.',
        variant: 'success',
      });
      e.currentTarget.reset();
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-200 border-t border-navy-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-chemgreen-400 to-chemgreen-600">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-tight tracking-tight">
                  DHAGE’S
                </span>
                <span className="text-[10px] font-bold text-chemgreen-400 tracking-widest uppercase -mt-0.5">
                  Chemistry Classes
                </span>
              </div>
            </Link>
            <p className="text-sm text-navy-300 leading-relaxed pt-2">
              Empowering 11th & 12th Science students to achieve top ranks in NEET, JEE, and Board exams through conceptual visualizations and rigorous testing.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-chemgreen-500 hover:text-white flex items-center justify-center transition-all text-navy-300"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-chemgreen-500 hover:text-white flex items-center justify-center transition-all text-navy-300"
              >
                <Youtube className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase border-b border-navy-900 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  About Institute
                </Link>
              </li>
              <li>
                <Link href="/teacher" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  Meet Prof. Dhage
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  Courses Offered
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  Toppers & Results
                </Link>
              </li>
              <li>
                <Link href="/notes" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  Download Notes
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-chemgreen-400 transition-colors flex items-center gap-1 group text-navy-400">
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all -ml-2 group-hover:ml-0 text-chemgreen-500" />
                  Admin Dashboard Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase border-b border-navy-900 pb-2">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm text-navy-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-chemgreen-500 shrink-0 mt-0.5" />
                <span>
                  1st Floor, Science Heights Building,<br />
                  Opp. City Library, College Road,<br />
                  Pune, Maharashtra - 411005
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-chemgreen-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-chemgreen-500 shrink-0" />
                <a href="mailto:info@dhagechemistry.com" className="hover:text-white transition-colors">
                  info@dhagechemistry.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide uppercase border-b border-navy-900 pb-2">
              Newsletter
            </h3>
            <p className="text-sm text-navy-300">
              Subscribe to get batch launch notifications, scholarship schedules, and chemistry study guides.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                name="email"
                required
                placeholder="Your email address"
                className="w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-navy-800 text-sm focus:outline-none focus:border-chemgreen-500 text-white placeholder-navy-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-chemgreen-500 hover:bg-chemgreen-600 rounded-xl flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-400">
          <p>© {currentYear} Dhage’s Chemistry Classes. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
