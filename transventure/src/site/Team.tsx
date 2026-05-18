"use client";

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Linkedin, Mail, Twitter, UserCheck } from 'lucide-react';
import SplitText from '../components/SplitText';

const team = [
  {
    name: "Mr. SP Jain",
    role: "Founder & Managing Director",
    bio: "First-generation entrepreneur who scaled Trimax IT to 5,000+ employees. Specializes in corporate advocacy, JVs, and turnaround restructuring.",
    image: "/images/SP-e1731494993390.png"
  },
  {
    name: "Mr. M A Khan",
    role: "Partner - IT & Cyber Security",
    bio: "Former MD & CEO of IDBI Intech and CISO of IDBI Bank. Over 39 years building and securing digital footprints in BFSI.",
    image: "/images/WhatsApp-Image-2024-11-11-at-19_35_50_15557f55-e17.jpg"
  },
  {
    name: "Mr. Sanjeev Bafna",
    role: "Partner - Finance, Strategy & M&A",
    bio: "CA & CS with 36+ years leading financial operations and demergers for industrial groups like Tata and Adani.",
    image: "/images/SB-e1731495998492.png"
  },
  {
    name: "Mr. Roshan Thapa",
    role: "Partner - Growth Capital & Angel Network",
    bio: "Active Angel Investor in SaaS and Healthcare portfolios. Former Sakal Money founder with 18+ years in investment banking.",
    image: "/images/roshan-e1731496344942.png"
  },
  {
    name: "Mr. Rajesh Gohar",
    role: "Partner - Market Access & PR",
    bio: "Seasoned BD director with 29+ years. Founder of Ambitions Consulting, facilitating high-end executive networking and PR.",
    image: "/images/Rajesh-Gohar.png"
  },
  {
    name: "Mr. Pratik Madrecha",
    role: "Advisor - ESG & Ratings",
    bio: "Sustainability professional and former EY lead consultant. Expert in ESG reporting frameworks, carbon accounting, and compliance.",
    image: "/images/pratik.jpg"
  }
];

export default function TeamPage() {
  return (
    <div className="pt-24 min-h-screen bg-brand-primary text-slate-900 dark:text-white">
      <section className="py-24 md:py-32 border-b border-border-light bg-brand-secondary/60">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-650 dark:text-slate-300 mb-6">
              <UserCheck className="h-4 w-4 text-accent" />
              The Architects of Growth
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              <SplitText text="Meet our team of experienced advisors" />
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {team.map((member) => (
            <motion.article key={member.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel overflow-hidden p-0 flex flex-col justify-between hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300">
              <div>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="h-80 w-full object-cover" 
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=091024&textColor=00e0d3`; }}
                />
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{member.name}</h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-3">{member.role}</p>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm font-normal">{member.bio}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="glass-panel p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">Join the network</p>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Strategic advisors, operators, and technology leaders.</h2>
            </div>
            <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity">
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}