import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-app-bg border-t border-app-border pt-32 md:pt-48 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-app-glow blur-[100px] md:blur-[140px] opacity-10 rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-[2fr,1fr,1.5fr] gap-16 md:gap-32 pb-24 md:pb-32 border-b border-app-border">
          <div className="space-y-10 md:space-y-12">
            <h2 className="font-display text-5xl md:text-8xl tracking-tight text-app-text-primary font-medium italic max-w-sm">
              Ready to <br /> Partner?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 md:px-12 py-5 md:py-6 bg-app-text-primary text-app-bg text-[10px] font-bold uppercase tracking-[0.3em] rounded-full transition-all w-fit"
              >
                Start the Pitch
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--app-text-primary), 0.05)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 md:px-12 py-5 md:py-6 border border-app-border text-app-text-primary text-[10px] font-bold uppercase tracking-[0.3em] rounded-full transition-all w-fit flex items-center gap-2"
              >
                <Mail size={14} /> Global Office
              </motion.button>
            </div>
          </div>

          <div className="space-y-8 md:space-y-10">
             <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] text-app-text-secondary">Core Corridors</h4>
             <ul className="space-y-4 text-app-text-primary font-display text-xl md:text-2xl italic">
                <li className="hover:translate-x-2 transition-transform cursor-pointer">San Francisco, CA</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Abu Dhabi, UAE</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Tokyo, JP</li>
                <li className="hover:translate-x-2 transition-transform cursor-pointer">Riyadh, KSA</li>
             </ul>
          </div>

          <div className="space-y-8 md:space-y-10">
             <h4 className="text-[10px] font-bold uppercase tracking-[0.6em] text-app-text-secondary">Newsletter</h4>
             <p className="text-sm text-app-text-secondary leading-relaxed font-light mb-6 md:mb-8 max-w-xs">
                Direct access to our thesis on sovereign technology and institutional infrastructure.
             </p>
             <div className="flex border-b border-app-text-primary py-4 group">
               <input 
                type="email" 
                placeholder="Partner@Domain.Cap" 
                className="bg-transparent border-none outline-none flex-1 text-sm font-sans text-app-text-primary placeholder:text-app-text-secondary/40" 
               />
               <button className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-text-primary opacity-0 group-focus-within:opacity-100 transition-opacity">Submit</button>
             </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
           <div className="text-[9px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-app-text-secondary text-center md:text-left">
              © 2026 TRANSVENTURE CAPITAL // ALL MANDATES CONFIDENTIAL.
           </div>
           <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-[9px] font-bold uppercase tracking-[0.4em] text-app-text-secondary">
              <motion.a whileHover={{ x: 3, color: "var(--app-text-primary)" }} href="#" className="transition-all duration-300">Legal Nodes</motion.a>
              <motion.a whileHover={{ x: 3, color: "var(--app-text-primary)" }} href="#" className="transition-all duration-300">Security Protocol</motion.a>
              <motion.a whileHover={{ x: 3, color: "var(--app-text-primary)" }} href="#" className="transition-all duration-300">LP Portal</motion.a>
           </div>
        </div>
      </div>
    </footer>
  );
};
