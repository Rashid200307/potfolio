import React from 'react';
import { services } from '../../data/services';
import { AnimatedElement } from '../ui/AnimatedElement';
import { SectionHeading } from '../ui/SectionHeading';
import { Icon } from '../ui/Icon';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-neutral-50 dark:bg-neutral-950">
      <div className="container">
        <SectionHeading
          title="Services"
          subtitle="Expert solutions tailored to your unique digital needs"
          center
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedElement 
              key={service.id} 
              delay={0.1 * index}
              className="card p-6 lg:p-8 flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-5 text-primary-600 dark:text-primary-400">
                <Icon name={service.icon} size={24} />
              </div>
              
              <h3 className="heading-sm mb-3">{service.title}</h3>
              
              <p className="body-md text-neutral-600 dark:text-neutral-400 mt-2 grow">
                {service.description}
              </p>
              
              <a 
                href="#contact" 
                className="mt-4 inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:underline transition-all"
              >
                Learn more
                <svg className="w-4 h-4 ml-1" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
};