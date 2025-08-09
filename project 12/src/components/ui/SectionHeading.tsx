import React from 'react';
import { AnimatedElement } from './AnimatedElement';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  center?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  center = false 
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}>
      <AnimatedElement delay={0.1}>
        <h2 className="heading-lg mb-4">
          {title}
        </h2>
      </AnimatedElement>
      
      {subtitle && (
        <AnimatedElement delay={0.2}>
          <p className="body-lg max-w-2xl text-neutral-600 dark:text-neutral-400">
            {subtitle}
          </p>
        </AnimatedElement>
      )}
    </div>
  );
};