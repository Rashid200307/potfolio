import React, { useState } from 'react';
import { projects } from '../../data/projects';
import { AnimatedElement } from '../ui/AnimatedElement';
import { SectionHeading } from '../ui/SectionHeading';
import { motion } from 'framer-motion';

export const WorkSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Extract unique categories from projects
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  // Filter projects by category
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="work" className="section-padding bg-white dark:bg-neutral-900">
      <div className="container">
        <SectionHeading
          title="Selected Work"
          subtitle="Recent projects that showcase my expertise and approach"
          center
        />
        
        {/* Category filters */}
        <AnimatedElement className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary-600 text-white dark:bg-primary-500'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </AnimatedElement>
        
        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <AnimatedElement key={project.id} delay={0.1 * index}>
              <motion.div 
                className="card group overflow-hidden cursor-pointer h-full"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6">
                      <p className="text-sm text-white/80 mb-1">{project.category}</p>
                      <h3 className="text-xl font-medium text-white">{project.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies && project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies && project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-xs rounded">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                  <h3 className="heading-sm mb-2">{project.title}</h3>
                  <p className="body-md text-neutral-600 dark:text-neutral-400 line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <a 
                    href={project.link || project.url} 
                    className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:underline transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project
                    <svg className="w-4 h-4 ml-1" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </AnimatedElement>
          ))}
        </div>
        
        {/* "View more" button */}
        <div className="mt-12 text-center">
          <AnimatedElement>
            <a href="#contact" className="btn btn-outline">
              Let's work together
            </a>
          </AnimatedElement>
        </div>
      </div>
    </section>
  );
};