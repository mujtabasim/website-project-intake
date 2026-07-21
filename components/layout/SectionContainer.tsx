/**
 * Placeholder for SectionContainer.tsx
 * Wraps each form section (e.g., Contact Information, Project Overview) 
 * in a consistent layout with animations and validation states.
 * @module SectionContainer.tsx
 */
import React from 'react';
// import { motion } from 'framer-motion';

interface SectionContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  isActive: boolean;
}

export function SectionContainer({ title, description, children, isActive }: SectionContainerProps) {
  if (!isActive) return null;

  return (
    <div className="section-container animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="section-header mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {description && <p className="text-muted-foreground mt-2">{description}</p>}
      </div>
      
      <div className="section-content">
        {children}
      </div>
    </div>
  );
}
