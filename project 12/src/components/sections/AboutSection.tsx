import React from 'react';
import { AnimatedElement } from '../ui/AnimatedElement';
import { SectionHeading } from '../ui/SectionHeading';

export const AboutSection: React.FC = () => {
  const skills = [
    'JavaScript/TypeScript', 'React', 'Node.js', 'CSS/Tailwind', 
    'UI/UX Design', 'Next.js', 'Express', 'GraphQL', 
    'MongoDB', 'PostgreSQL', 'Docker', 'AWS'
  ];
  
  return (
    <section id="about" className="section-padding bg-white dark:bg-neutral-900">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeading
              title="About me"
              subtitle="I'm a creative developer with a passion for building beautiful, functional digital experiences."
            />
            
            <AnimatedElement delay={0.3} className="space-y-6">
              <p className="body-md text-neutral-600 dark:text-neutral-400">
                With over 8 years of experience in web development and design, I blend technical expertise with creative problem-solving to deliver exceptional digital solutions. I approach each project with a focus on user experience, performance, and scalability.
              </p>
              
              <p className="body-md text-neutral-600 dark:text-neutral-400">
                My background spans both agency and in-house roles, giving me a well-rounded perspective that balances creative vision with practical business objectives. I'm passionate about leveraging the latest technologies while maintaining a focus on accessibility and inclusive design.
              </p>
              
              <div>
                <p className="body-md font-medium mb-3">Technical Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedElement>
          </div>
          
          <AnimatedElement 
            className="relative h-full min-h-[400px] rounded-2xl overflow-hidden"
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: { 
                opacity: 1, 
                scale: 1,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
              }
            }}
          >
            <img 
              src="https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Developer workspace" 
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-primary-900/10 rounded-2xl" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-success-400 rounded-full animate-pulse" />
                <p className="text-white font-medium">Currently available for new projects</p>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </section>
  );
};