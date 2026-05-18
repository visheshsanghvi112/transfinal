import React from 'react';
import { motion } from 'motion/react';

interface PageHeaderProps {
  category: string;
  title: string;
  description: string;
}

export const PageHeader = ({ category, title, description }: PageHeaderProps) => {
  return (
    <section className="relative pt-32 md:pt-48 pb-16 md:pb-24 overflow-hidden bg-brand-primary border-b border-border-light transition-colors duration-300">
      {/* Subtle fine lines grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 pointer-events-none" />

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 md:space-y-8"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-accent-secondary block">
            {category}
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] md:leading-[0.85] font-extrabold tracking-tight text-slate-900 dark:text-white italic max-w-4xl">
            {title}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-slate-650 dark:text-slate-400 max-w-2xl leading-relaxed font-light pt-4 md:pt-6">
            {description}
          </p>
        </motion.div>
      </div>
      
      {/* Ambient lighting glow */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-accent/5 blur-[80px] md:blur-[140px] opacity-20 dark:opacity-60 rounded-full pointer-events-none" />
    </section>
  );
};
