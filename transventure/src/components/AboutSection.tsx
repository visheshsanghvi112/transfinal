"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Eye, Target, MapPin, Phone, Mail } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-primary overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4">Who We Are</h4>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 md:mb-8 leading-tight text-slate-900 dark:text-white">
              A Specialized Advisory Firm for IT and Tech Impact
            </h2>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-6 md:mb-8 leading-relaxed font-medium">
              Trans-Venture is a specialized M&A and growth advisory firm for IT services and tech companies. We help founders unlock 10x growth through strategic partnerships, acquisitions, GCC setup, global expansion, and fundraising support. 
            </p>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 md:mb-10 leading-relaxed font-semibold italic border-l-4 border-accent pl-6">
              "We act as your co-founder on this journey, helping stabilize and scale operations to ensure long-term success."
            </p>

            <div className="space-y-6 md:space-y-8">
              <div className="flex gap-4 md:gap-5">
                <div className="bg-accent/10 p-3 rounded-xl shrink-0 h-fit">
                  <Eye className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg md:text-xl mb-1 text-slate-800 dark:text-white">Our Vision</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed font-medium">To transform India as an IT powerhouse by partnering in 10x growth of entrepreneurs through mentoring and expert support.</p>
                </div>
              </div>
              <div className="flex gap-4 md:gap-5">
                <div className="bg-accent/10 p-3 rounded-xl shrink-0 h-fit">
                  <Target className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg md:text-xl mb-1 text-slate-800 dark:text-white">Our Mission</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed font-medium">To be a partner to enable you to achieve newer heights without worrying about the environment, making you shock proof.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 bg-brand-secondary rounded-[32px] md:rounded-[48px] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-sm border border-border-light transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <h3 className="text-2xl md:text-3xl font-extrabold mb-6 md:mb-8 text-slate-800 dark:text-white">Value System</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 md:mb-10 leading-relaxed font-semibold">
              We are the business Transformation Architects. We help entrepreneurs transform their businesses so as to achieve faster and sustainable growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {[
                'Strategic Advisory',
                'Technology Enablement',
                'Global Expansion',
                'Investor Access',
                'Fundraising Support',
                'M&A Strategy'
              ].map((val) => (
                <div key={val} className="flex items-center gap-3 bg-brand-primary p-4 rounded-2xl shadow-sm border border-border-light hover:border-accent/30 transition-all duration-300">
                  <ShieldCheck className="h-4 w-4 md:h-5 md:w-5 text-green-500 shrink-0" />
                  <span className="text-xs md:text-sm font-bold text-slate-800 dark:text-white">{val}</span>
                </div>
              ))}
            </div>

            <div id="contact" className="mt-10 md:mt-16 pt-10 md:pt-16 border-t border-border-light">
              <h4 className="font-bold mb-6 md:mb-8 text-lg font-display uppercase tracking-widest text-slate-400">Reach Out</h4>
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 group">
                  <div className="bg-brand-primary p-2.5 rounded-lg shadow-sm border border-border-light group-hover:text-accent transition-colors">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="text-sm md:text-base font-semibold">Mumbai, Maharashtra</span>
                </div>
                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 group">
                  <div className="bg-brand-primary p-2.5 rounded-lg shadow-sm border border-border-light group-hover:text-accent transition-colors">
                    <Phone className="h-5 w-5" />
                  </div>
                  <span className="text-sm md:text-base font-bold">+91 77380 81878</span>
                </div>
                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 group">
                  <div className="bg-brand-primary p-2.5 rounded-lg shadow-sm border border-border-light group-hover:text-accent transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="text-sm md:text-base font-bold">alliance@trans-venture.in</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
