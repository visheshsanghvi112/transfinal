import { motion } from 'motion/react';

interface PageHeaderProps {
  category: string;
  title: string;
  description: string;
}

export const PageHeader = ({ category, title, description }: PageHeaderProps) => {
  return (
    <section className="relative pt-32 md:pt-48 pb-16 md:pb-24 overflow-hidden bg-app-bg border-b border-app-border">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 md:space-y-8"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-app-text-secondary block opacity-60">
            {category}
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-9xl leading-[0.95] md:leading-[0.85] font-medium tracking-tight text-app-text-primary italic max-w-4xl">
            {title}
          </h1>
          <p className="text-lg md:text-2xl lg:text-3xl text-app-text-secondary max-w-2xl leading-snug font-light pt-4 md:pt-8">
            {description}
          </p>
        </motion.div>
      </div>
      
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-app-glow blur-[80px] md:blur-[140px] opacity-10 rounded-full" />
    </section>
  );
};
