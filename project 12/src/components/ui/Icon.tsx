import React from 'react';
import * as LucideIcons from 'lucide-react';

interface IconProps {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  strokeWidth = 1.5,
  className = '' 
}) => {
  const IconComponent = LucideIcons[name as keyof typeof LucideIcons] || LucideIcons.HelpCircle;

  return (
    <IconComponent 
      size={size} 
      strokeWidth={strokeWidth} 
      className={className} 
    />
  );
};