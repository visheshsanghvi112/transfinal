"use client";

import React from 'react';
import { TrendingUp, Twitter, Linkedin, Github, Mail, Phone, MapPin, ArrowRight, Instagram, Send } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white pt-32 pb-16 relative overflow-hidden">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Refined Top Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display leading-[1.1] mb-8 text-slate-900 dark:text-white">
              Transforming tech firms into <br />
              <span className="text-accent italic">market-leading</span> enterprises.
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-lg font-medium leading-relaxed">
              We provide the strategic framework, technology DNA, and global corridors required for mid-market firms to unlock their true potential.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/contact-us" 
                className="bg-white text-brand-primary px-10 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-accent hover:text-white transition-all flex items-center gap-3"
              >
                Book a Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-16 lg:pl-20">
            <div>
              <p className="text-accent font-black uppercase tracking-[0.2em] text-[11px] mb-4">Transactions</p>
              <h4 className="text-3xl font-display font-bold text-slate-900 dark:text-white">$5B+</h4>
              <p className="text-slate-500 text-xs font-medium mt-1">Total Enterprise Value Delivered</p>
            </div>
            <div>
              <p className="text-accent font-black uppercase tracking-[0.2em] text-[11px] mb-4">Mandates</p>
              <h4 className="text-3xl font-display font-bold text-slate-900 dark:text-white">200+</h4>
              <p className="text-slate-500 text-xs font-medium mt-1">High-Impact M&A Closures</p>
            </div>
            <div>
              <p className="text-accent font-black uppercase tracking-[0.2em] text-[11px] mb-4">Presence</p>
              <h4 className="text-3xl font-display font-bold text-slate-900 dark:text-white">12+</h4>
              <p className="text-slate-500 text-xs font-medium mt-1">Global Strategic Tech Hubs</p>
            </div>
            <div>
              <p className="text-accent font-black uppercase tracking-[0.2em] text-[11px] mb-4">Talent</p>
              <h4 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Top 1%</h4>
              <p className="text-slate-500 text-xs font-medium mt-1">Vetted Specialized Engineering</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 border-t border-white/5 pt-20 mb-24">
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-8 group">
              <img 
                src="/logo.png" 
                alt="Trans-Venture Footer Logo" 
                className="h-14 md:h-16 object-contain w-auto transition-transform duration-500 group-hover:scale-[1.02]" 
              />
            </Link>
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 max-w-sm">
              An elite growth advisory and M&A marketplace for the modern B2B tech enterprise.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-all border border-white/5 hover:border-accent">
                  <Icon size={16} className="text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-8">Solutions</h4>
            <ul className="space-y-4">
              {[
                { name: 'Buyer Mandates', path: '/solutions/merger-acquisitions-buyer' },
                { name: 'Founder Exits', path: '/solutions/merger-acquisitions-seller' },
                { name: 'Growth Scale', path: '/solutions/growth-advisory' },
                { name: 'Global GCC', path: '/solutions/gcc-setup' },
                { name: 'Capital Raising', path: '/solutions/fundraising-ipo' }
              ].map(link => (
                <li key={link.path}>
                   <Link href={link.path} className="text-slate-500 hover:text-accent transition-colors text-sm font-medium">
                     {link.name}
                   </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-8">Ecosystem</h4>
            <ul className="space-y-4">
              {[
                { name: 'Our Team', path: '/about-us' },
                { name: 'Intel & Blog', path: '/blog' },
                { name: 'Partner Network', path: '/solutions/ecosystem' },
                { name: 'Contact', path: '/contact-us' }
              ].map(link => (
                <li key={link.path}>
                   <Link href={link.path} className="text-slate-500 hover:text-accent transition-colors text-sm font-medium">
                     {link.name}
                   </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-8">Partner Insights</h4>
            <p className="text-slate-500 text-sm font-medium mb-6">Receive bi-monthly analysis on tech M&A trends.</p>
            <form className="relative max-w-sm" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Business Email" 
                className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-full px-6 py-4 focus:border-accent outline-none transition-all text-sm font-bold"
              />
              <button 
                className="absolute right-2 top-2 bg-accent text-white px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Join
              </button>
            </form>
          </div>
        </div>


      </div>
    </footer>
  );
}
