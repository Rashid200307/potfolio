import React from 'react';
import { socialLinks } from '../../data/socials';
import { ArrowUp } from 'lucide-react';
import { AnimatedElement } from '../ui/AnimatedElement';
import { Icon } from '../ui/Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-neutral-900 py-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <AnimatedElement className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
              <span className="font-semibold text-xl">Alex.dev</span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-md mb-6">
              Creating exceptional digital experiences through thoughtful design and robust development solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400 transition-colors"
                  aria-label={social.platform}
                >
                  <Icon name={social.icon} size={20} />
                </a>
              ))}
            </div>
          </AnimatedElement>
          
          <AnimatedElement delay={0.1}>
            <h3 className="heading-sm mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="#hero" className="nav-link">Home</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#services" className="nav-link">Services</a></li>
              <li><a href="#work" className="nav-link">Work</a></li>
            </ul>
          </AnimatedElement>
          
          <AnimatedElement delay={0.2}>
            <h3 className="heading-sm mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-neutral-600 dark:text-neutral-400">hello@alexdev.com</li>
              <li className="text-neutral-600 dark:text-neutral-400">+1 (555) 123-4567</li>
              <li className="text-neutral-600 dark:text-neutral-400">San Francisco, CA</li>
            </ul>
          </AnimatedElement>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <p className="text-neutral-600 dark:text-neutral-400 text-sm">
            © {new Date().getFullYear()} Alex.dev. All rights reserved.
          </p>
          
          <a 
            href="#hero" 
            className="flex items-center gap-2 mt-4 md:mt-0 text-neutral-600 hover:text-primary-600 dark:text-neutral-400 dark:hover:text-primary-400 transition-colors"
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};