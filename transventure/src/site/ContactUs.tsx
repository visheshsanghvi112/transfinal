"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import SplitText from '../components/SplitText';

export default function ContactUsPage() {
  const [formState, setFormState] = useState({ name: '', email: '', service: 'Growth Advisory', message: '' });

  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-slate-900 dark:text-white">
      <section className="py-24 md:py-32 border-b border-border-light bg-brand-secondary/60">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            <SplitText text="Let's talk growth." />
          </motion.h1>
          <p className="mt-6 text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            If the business needs sharper strategy, better systems, or stronger market access, this is the right starting point.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact</h2>
              <div className="space-y-5 text-slate-500 dark:text-slate-400">
                <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-accent" /> Mumbai, Maharashtra, India</p>
                <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-accent" /> +91 77380 81878</p>
                <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-accent" /> alliance@trans-venture.in</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form className="glass-panel p-8 md:p-10 grid gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <input className="w-full rounded-2xl border border-border-light bg-brand-primary px-5 py-4 text-slate-900 dark:text-white" placeholder="Full name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
                <input className="w-full rounded-2xl border border-border-light bg-brand-primary px-5 py-4 text-slate-900 dark:text-white" placeholder="Business email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} />
              </div>
              <select className="w-full rounded-2xl border border-border-light bg-brand-primary px-5 py-4 text-slate-900 dark:text-white" value={formState.service} onChange={(e) => setFormState({ ...formState, service: e.target.value })}>
                <option>Growth Advisory</option>
                <option>M&A (Buyer)</option>
                <option>M&A (Seller)</option>
                <option>GCC Setup</option>
                <option>Fundraising & IPO</option>
              </select>
              <textarea className="min-h-[160px] w-full rounded-2xl border border-border-light bg-brand-primary px-5 py-4 text-slate-900 dark:text-white" placeholder="Tell us about the business and what needs to change." value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} />
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity w-fit">
                Send inquiry <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}