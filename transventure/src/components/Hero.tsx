"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, BarChart3, Rocket, Shield, Cpu } from 'lucide-react';
import Link from 'next/link';
import SplitText from './SplitText';

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 lg:pt-48 lg:pb-36 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-[#030712] dark:via-[#090d16] dark:to-[#030712] text-slate-900 dark:text-white transition-colors duration-300">
      {/* Background architectural grid & subtle glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60 pointer-events-none" />
        
        {/* Soft, dark-mode only ambient radial halo (deep background layer to avoid blurry overlapping text) */}
        <div className="absolute -top-40 right-10 w-[500px] lg:w-[1000px] h-[500px] lg:h-[1000px] bg-accent/5 dark:bg-accent/15 blur-[150px] lg:blur-[220px] rounded-full opacity-0 dark:opacity-40 pointer-events-none z-0" />
        
        {/* Subtle divider */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-slate-200 dark:bg-white/5" />
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Heading and Description */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:space-y-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 text-slate-650 dark:text-slate-350 text-[10px] lg:text-xs font-semibold tracking-wider shadow-sm backdrop-blur-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Corporate Advisory & Growth Syndication
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[76px] font-bold font-display leading-[1.05] tracking-tight text-slate-900 dark:text-white max-w-2xl">
              <SplitText text="10x Growth for B2B Tech Enterprises." />
            </h1>
            
            <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl font-normal">
              We coordinate high-stakes M&A advisory, construct offshore Global Capability Centers (GCCs), and syndicate private growth capital for digital infrastructure architects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link 
                href="/contact-us" 
                className="px-7 py-4 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-[#030712] font-semibold text-sm flex items-center justify-center gap-3 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 shadow-xl shadow-slate-900/5 dark:shadow-accent/5 group cursor-pointer"
              >
                Inquire Strategy
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
              <Link 
                href="/what-we-do" 
                className="px-7 py-4 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20 cursor-pointer"
              >
                Explore Mandates
              </Link>
            </div>

            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-slate-400 dark:text-slate-500 text-[10px] font-semibold tracking-wider">
              <span className="text-slate-500 dark:text-slate-400">Institutional Corridors //</span>
              <div className="flex gap-6 lg:gap-10">
                <span>MUMBAI</span>
                <span>LONDON</span>
                <span>GLOBAL</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Adaptive Telemetry Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block relative"
          >
            {/* Soft backdrop blur card wrapper */}
            <div className="relative z-10 p-10 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-200 dark:border-white/5 backdrop-blur-2xl rounded-[32px] overflow-hidden group shadow-xl dark:shadow-2xl transition-all duration-700 hover:border-slate-350 dark:hover:border-accent/20">
              {/* Internal card hover light grid */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/[0.01] dark:from-accent/5 via-transparent to-slate-900/[0.01] dark:to-accent-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              
              <div className="grid grid-cols-2 gap-6 relative z-10">
                {[
                  { icon: BarChart3, label: 'EBITDA Expansion', val: '10x', desc: 'Promoter Growth' },
                  { icon: Globe, label: 'Capital Access', val: '$500M+', desc: 'Syndicated Funding' },
                  { icon: Rocket, label: 'GCC Setup Capacity', val: '5,000+', desc: 'FTE Offshore Seats' },
                  { icon: Shield, label: 'M&A Deal Velocity', val: '50+', desc: 'Elite Transactions' },
                ].map((stat, i) => (
                  <div 
                    key={i} 
                    className="p-6 bg-white dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/5 rounded-2xl hover:border-slate-400 dark:hover:border-accent-secondary/30 hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-all duration-500 group/card cursor-default shadow-sm dark:shadow-none"
                  >
                    <stat.icon className="h-6 w-6 text-blue-600 dark:text-accent-secondary mb-4 group-hover/card:scale-110 transition-transform duration-300" />
                    <div className="text-4xl font-extrabold font-display mb-1 text-slate-900 dark:text-white tracking-tight">{stat.val}</div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">{stat.label}</div>
                    <div className="text-[8px] text-slate-400 dark:text-slate-600 uppercase tracking-widest">{stat.desc}</div>
                  </div>
                ))}
              </div>
              
              {/* Bottom active deal dashboard component */}
              <div className="mt-8 p-5 bg-white dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 rounded-2xl flex items-center justify-between shadow-inner">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-accent-secondary">Live Private Mandate</p>
                  </div>
                  <p className="text-xs font-bold text-slate-800 dark:text-white font-display">Offshore Tech Scale: +22% EBITDA Yield</p>
                </div>
                <div className="flex items-center gap-1">
                  <Cpu size={14} className="text-slate-400 dark:text-slate-500 animate-spin duration-[4000ms]" />
                  <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500">SYS_OK</span>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
