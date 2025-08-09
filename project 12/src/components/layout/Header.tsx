import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navItems } from '../../data/navigation';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Prevent scrolling when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'visible';
    }

    return () => {
      document.body.style.overflow = 'visible';
    };
  }, [isMobileMenuOpen]);

  const headerClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isScrolled || isMobileMenuOpen
      ? 'bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md shadow-sm'
      : 'bg-transparent'
  }`;

  const logoClasses = `font-semibold text-xl transition-colors duration-300 ${
    isScrolled || isMobileMenuOpen
      ? 'text-primary-600 dark:text-primary-400'
      : 'text-neutral-900 dark:text-white'
  }`;
  
  const navLinkClasses = `relative py-2 nav-link after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-primary-600 after:transition-all after:duration-300 hover:after:w-full dark:after:bg-primary-400`;

  return (
    <header className={headerClasses}>
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <motion.a 
          href="#hero" 
          className={`flex items-center gap-2 ${logoClasses}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <span>Alex.dev</span>
        </motion.a>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className={navLinkClasses}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
        
        {/* Theme Toggle and Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
          
          <motion.button
            className="md:hidden p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 z-40 bg-white dark:bg-neutral-900 pt-20 px-4 md:hidden flex flex-col items-center transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'}`}
        initial={{ opacity: 0, x: '100%' }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          x: isMobileMenuOpen ? 0 : '100%'
        }}
        transition={{ duration: 0.3 }}
      >
        <nav className="flex flex-col items-center w-full gap-8 mt-8">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xl font-medium text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </motion.div>
    </header>
  );
};