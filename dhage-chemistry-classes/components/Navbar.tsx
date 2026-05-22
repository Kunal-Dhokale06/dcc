'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { Button } from './ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  // Track scroll position to add backdrop blur shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav when clicking a link
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Prof. Dhage', href: '/teacher' },
    { name: 'Courses', href: '/courses' },
    { name: 'Topper Results', href: '/results' },
    { name: 'Study Notes', href: '/notes' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-navy-950/80 backdrop-blur-md shadow-md shadow-navy-900/5 border-b border-navy-100 dark:border-navy-900'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-chemgreen-400 to-chemgreen-600 shadow-md shadow-chemgreen-500/20 group-hover:scale-105 transition-all">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl text-navy-950 dark:text-white leading-tight tracking-tight">
                DHAGE’S
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-chemgreen-500 dark:text-chemgreen-400 tracking-widest uppercase -mt-0.5">
                Chemistry Classes
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-chemgreen-600 dark:text-chemgreen-400'
                      : 'text-navy-700 hover:text-navy-950 dark:text-navy-300 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-chemgreen-500 dark:bg-chemgreen-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-navy-100 hover:bg-navy-50 dark:border-navy-900 dark:hover:bg-navy-900 text-navy-700 dark:text-navy-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
            </button>

            <Link href="/contact?inquiry=true">
              <Button size="sm">Enroll Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-navy-100 dark:border-navy-900 text-navy-700 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-900/80 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-xl border border-navy-100 dark:border-navy-900 text-navy-700 dark:text-navy-300 focus:outline-none hover:bg-navy-50 dark:hover:bg-navy-900/80 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Framer Motion Drawer) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-b border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`block px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-chemgreen-50 dark:bg-chemgreen-950/40 text-chemgreen-600 dark:text-chemgreen-400'
                        : 'text-navy-700 hover:bg-navy-50 dark:text-navy-300 dark:hover:bg-navy-900/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-navy-100 dark:border-navy-900 flex flex-col gap-3">
                <Link href="/contact?inquiry=true" className="w-full">
                  <Button className="w-full">Enroll Now</Button>
                </Link>
                <Link href="/admin" className="w-full text-center">
                  <span className="text-xs font-semibold text-navy-500 hover:text-navy-800 dark:text-navy-400 dark:hover:text-white transition-colors">
                    Admin Portal Login
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
