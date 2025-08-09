import React from 'react';
import { testimonials } from '../../data/testimonials';
import { AnimatedElement } from '../ui/AnimatedElement';
import { SectionHeading } from '../ui/SectionHeading';
import { motion } from 'framer-motion';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="section-padding bg-neutral-50 dark:bg-neutral-950">
      <div className="container">
        <SectionHeading
          title="Client Testimonials"
          subtitle="What clients say about working with me"
          center
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedElement 
              key={testimonial.id} 
              delay={0.1 * index}
            >
              <motion.div 
                className="card p-6 lg:p-8 h-full flex flex-col"
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="mb-6">
                  {/* Quote icon */}
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-400 dark:text-primary-500 mb-4">
                    <path d="M9.33333 18.6667C9.33333 20.1394 10.5273 21.3333 12 21.3333C13.4727 21.3333 14.6667 20.1394 14.6667 18.6667C14.6667 17.1939 13.4727 16 12 16C12.736 16 13.3333 15.4026 13.3333 14.6667V13.3333H8V18.6667H9.33333ZM20 16C20.736 16 21.3333 15.4026 21.3333 14.6667V13.3333H16V18.6667H17.3333C17.3333 20.1394 18.5273 21.3333 20 21.3333C21.4727 21.3333 22.6667 20.1394 22.6667 18.6667C22.6667 17.1939 21.4727 16 20 16Z" fill="currentColor"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.33333 9.33333C5.33333 7.86056 6.52725 6.66664 8 6.66664H24C25.4728 6.66664 26.6667 7.86056 26.6667 9.33333V22.6666C26.6667 24.1394 25.4728 25.3333 24 25.3333H8C6.52725 25.3333 5.33333 24.1394 5.33333 22.6666V9.33333ZM8 7.99998C7.26362 7.99998 6.66667 8.59694 6.66667 9.33333V22.6666C6.66667 23.403 7.26362 24 8 24H24C24.7364 24 25.3333 23.403 25.3333 22.6666V9.33333C25.3333 8.59694 24.7364 7.99998 24 7.99998H8Z" fill="currentColor"/>
                  </svg>
                
                  <p className="body-md text-neutral-600 dark:text-neutral-400 italic">
                    "{testimonial.testimonial}"
                  </p>
                </div>
                
                <div className="mt-auto flex items-center">
                  <img 
                    src={testimonial.imageUrl} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">{testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
};