"use client";

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { SpotlightCard } from './SpotlightCard';
import { 
  Briefcase, 
  Search, 
  TrendingUp, 
  Globe2, 
  Banknote,
  ChevronRight
} from 'lucide-react';

const solutions = [
  {
    title: 'M&A Advisory – Buyer',
    slug: 'merger-acquisitions-buyer',
    description: 'We help you identify, evaluate, and acquire the right IT services or tech companies to accelerate your growth.',
    icon: Search,
    glow: 'rgba(0, 224, 211, 0.15)',
    iconColor: 'text-[#00e0d3]',
    bgIcon: 'bg-[#00e0d3]/10'
  },
  {
    title: 'M&A Advisory – Seller',
    slug: 'merger-acquisitions-seller',
    description: 'Maximize your company value. We guide you through the entire exit process with strategic buyer selection.',
    icon: Briefcase,
    glow: 'rgba(139, 92, 246, 0.15)',
    iconColor: 'text-[#8b5cf6]',
    bgIcon: 'bg-[#8b5cf6]/10'
  },
  {
    title: 'Growth Advisory',
    slug: 'growth-advisory',
    description: 'Strategic handholding to stabilize and scale your operations for 10x impact and market dominance.',
    icon: TrendingUp,
    glow: 'rgba(217, 70, 239, 0.15)',
    iconColor: 'text-[#d946ef]',
    bgIcon: 'bg-[#d946ef]/10'
  },
  {
    title: 'Global Capability Center (GCC)',
    slug: 'gcc-setup',
    description: 'Setup and scale your offshore centers in India with expert regulatory and operational support.',
    icon: Globe2,
    glow: 'rgba(0, 224, 211, 0.15)',
    iconColor: 'text-[#00e0d3]',
    bgIcon: 'bg-[#00e0d3]/10'
  },
  {
    title: 'Fundraising & IPO Advisory',
    slug: 'fundraising-ipo',
    description: 'Access our broad investor network and get expert readiness support for your next funding round or public listing.',
    icon: Banknote,
    glow: 'rgba(139, 92, 246, 0.15)',
    iconColor: 'text-[#8b5cf6]',
    bgIcon: 'bg-[#8b5cf6]/10'
  }
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 md:py-32 bg-[#030712] relative overflow-hidden">
      {/* Decorative vector sparks */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-secondary/5 blur-[130px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#00e0d3] font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4">Our Solutions</h4>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 italic text-white leading-tight">Driving Success Through Strategic Collaboration</h2>
            <p className="text-base md:text-lg text-slate-400 leading-relaxed font-medium">
              Our marketplace leverages strategic advisory, technology enablement, and a robust ecosystem to deliver measurable outcomes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {solutions.map((sol, idx) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="h-full"
            >
              <SpotlightCard glowColor={sol.glow} className="flex flex-col h-full cyber-glow-hover">
                <div className={`${sol.bgIcon} w-14 md:w-20 h-14 md:h-20 rounded-[20px] md:rounded-[24px] flex items-center justify-center mb-8 md:mb-10 transition-all duration-500`}>
                  <sol.icon className={`h-7 md:h-10 w-7 md:w-10 ${sol.iconColor}`} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">{sol.title}</h3>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 flex-grow font-medium">
                  {sol.description}
                </p>
                <Link href={`/solutions/${sol.slug}`} className="flex items-center gap-2 text-accent-secondary font-bold text-xs md:text-sm tracking-tight uppercase group-hover:gap-3 transition-all">
                  Learn More <ChevronRight className="h-4 w-4" />
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="h-full"
          >
            <div className="bg-gradient-to-b from-brand-secondary to-[#030712] p-8 md:p-12 rounded-[32px] md:rounded-[40px] shadow-xl border border-white/5 flex flex-col justify-center items-center text-center text-white h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-10">Need a Custom Strategy?</h3>
              <p className="text-slate-400 text-sm md:text-base mb-8 relative z-10 leading-relaxed">
                We provide practical ways to go after your dreams with handholding support from industry veterans.
              </p>
              <Link href="/contact-us" className="bg-gradient-to-r from-[#8b5cf6] to-[#00e0d3] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-accent/10 hover:scale-[1.03] transition-all w-full text-center relative z-10">
                Contact Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
