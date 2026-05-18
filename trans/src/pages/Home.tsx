import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 pb-20 md:py-32 overflow-hidden bg-app-bg">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-app-glow rounded-full blur-[80px] md:blur-[160px] opacity-15 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[600px] h-[250px] md:h-[600px] bg-app-accent-secondary/10 rounded-full blur-[70px] md:blur-[140px] opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-12 lg:gap-20 items-center">
          
          {/* Left Column - Elite Copy */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 md:space-y-10"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] text-app-accent block opacity-90">
              Corporate Advisory & Technology Marketplace // Est. 2024
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[clamp(3.5rem,5.5vw,7.5rem)] leading-[0.95] md:leading-[0.9] font-medium tracking-tighter text-app-text-primary">
              10x Growth for B2B Tech <span className="italic text-gradient">Enterprises.</span>
            </h1>
            <p className="text-lg md:text-xl text-app-text-secondary leading-relaxed font-light max-w-xl">
              We coordinate high-stakes M&A advisory, construct offshore Global Capability Centers (GCCs), and syndicate private growth capital for digital infrastructure architects.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const el = document.getElementById('thesis');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-app-accent to-app-accent-secondary text-white text-[10px] font-bold uppercase tracking-[0.3em] transition-all rounded-full group flex items-center shadow-[0_10px_30px_rgba(139,92,246,0.25)] dark:shadow-[0_10px_30px_rgba(139,92,246,0.35)]"
              >
                Pitch Strategy <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column - Premium Branded Graphic Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-app-accent/20 to-app-accent-secondary/10 rounded-[32px] filter blur-3xl -z-10 opacity-70" />
            <div className="p-2.5 bg-app-surface border border-app-border rounded-[32px] shadow-2xl backdrop-blur-2xl">
              <div className="overflow-hidden rounded-[24px] aspect-[4/3] border border-app-border relative group">
                <img 
                  src="/images/Mergers-Acquisitions.jpg" 
                  alt="Transventure M&A" 
                  className="w-full h-full object-cover grayscale brightness-90 contrast-[1.05] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-app-accent-secondary mb-1">Exclusive Mandate</div>
                  <h3 className="text-lg md:text-xl font-display font-medium text-white italic leading-snug">"Unlocking premium 18x–24x EBITDA exits for technology founders."</h3>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden lg:flex"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-app-text-secondary">Scroll Down</span>
        <div className="w-px h-12 bg-app-border overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-full h-1/4 bg-app-text-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};

const Thesis = () => {
  const beliefs = [
    {
      id: "01",
      title: "Hard Infrastructure",
      desc: "Capital flows toward truth. We focus on the compute, energy, and connectivity layers that underpin the modern sovereign state.",
    },
    {
      id: "02",
      title: "Asymmetric Intelligence",
      desc: "Algorithm-driven efficiency is no longer an edge, it's a requisite. We invest in vertically specialized AI that dominates markets.",
    },
    {
      id: "03",
      title: "Global Corridors",
      desc: "Markets are no longer isolated. The GCC-Asia-US corridor is the new engine of institutional expansion and strategic partnership.",
    },
  ];

  return (
    <section id="thesis" className="py-24 md:py-48 bg-app-bg-accent/30 border-y border-app-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-16 lg:gap-24">
          <div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-app-text-secondary mb-6 md:mb-8">Investment Thesis</h2>
            <h3 className="font-display text-5xl md:text-7xl font-medium tracking-tight text-app-text-primary leading-tight mb-8 italic">
              Our Core <br /> Beliefs.
            </h3>
            <p className="text-lg text-app-text-secondary leading-relaxed font-light font-sans max-w-sm">
              We operate at the nexus of private capital and frontier engineering, identifying the architectures of future dominance.
            </p>
          </div>

          <div className="space-y-0">
            {beliefs.map((b, i) => (
              <motion.div 
                key={b.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="py-10 md:py-16 border-b border-app-border flex gap-6 md:gap-12 group"
              >
                <span className="text-[10px] font-bold text-app-text-secondary mt-2 opacity-40 shrink-0">{b.id}</span>
                <div className="flex-1 space-y-4 md:space-y-6">
                  <h4 className="text-2xl md:text-5xl font-display font-medium text-app-text-primary group-hover:italic transition-all duration-500">{b.title}</h4>
                  <p className="text-lg md:text-xl text-app-text-secondary leading-relaxed max-w-2xl font-light">
                    {b.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const companies = [
    { name: "Merger & Acquisition Mandates", category: "Corporate M&A exits", img: "/images/Copy-of-Copy-of-MA-Services-Deck-B1-e1753321328927.png" },
    { name: "10X Growth Advisory Hub", category: "Promoter Scaling Systems", img: "/images/FROMLE1.png" },
    { name: "Global Capability Captive Centers (GCC)", category: "Offshore Engineering Hubs", img: "/images/GCC.png" },
    { name: "Enterprise Technology Enablement", category: "SaaS Ecosystems (Snowflake / SAP)", img: "/images/500-IT-8.png" },
    { name: "Private PE/VC & Debt Syndication", category: "Growth Capital Placement", img: "/images/Copy-of-Copy-of-MA-Services-Deck-B1-1.png" },
    { name: "AI Resource Sourcing Platform", category: "Vetted Technology Talent", img: "/images/sourcing_logo-removebg-preview.png" },
  ];

  return (
    <section id="portfolio" className="py-24 md:py-48 bg-app-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 md:mb-32 gap-8 md:gap-12">
          <h2 className="font-display text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight text-app-text-primary italic leading-none">
            Strategic Pillars.
          </h2>
          <div className="flex items-center gap-4 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-app-text-secondary border border-app-border rounded-full px-4 md:px-6 py-2 md:py-3">
             Institutional Capabilities v2.0 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 md:gap-y-24 gap-x-8 md:gap-x-12">
          {companies.map((c, i) => (
            <motion.div 
              key={c.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 md:mb-8 border border-app-border relative bg-app-bg-accent/40">
                <img 
                  src={c.img} 
                  alt={c.name} 
                  className="w-full h-full object-cover grayscale brightness-[85%] contrast-[1.05] group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 transition-all duration-1000 ease-in-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-app-bg opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-app-bg rounded-full flex items-center justify-center shadow-xl">
                    <ExternalLink size={16} className="text-app-text-primary md:w-[18px] md:h-[18px]" />
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-xl md:text-2xl font-display font-medium text-app-text-primary group-hover:text-app-accent transition-colors">{c.name}</h4>
                <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-app-text-secondary opacity-60">{c.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 md:mt-32 pt-12 md:pt-16 border-t border-app-border text-center">
           <button className="text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] text-app-text-secondary hover:text-app-text-primary transition-all group">
              View Exit Portfolio <ChevronRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </section>
  );
};

const Insights = () => {
  const posts = [
    {
      title: "The Compute Sovereign: Why Nations are Building Private Clouds.",
      tag: "Research",
      date: "May 14, 2026",
    },
    {
      title: "Asymmetric Intelligence in Enterprise M&A Multiples.",
      tag: "Strategy",
      date: "Apr 22, 2026",
    },
    {
      title: "Frontier Engineering: The 2027 Infrastructure Roadmap.",
      tag: "Report",
      date: "Mar 05, 2026",
    },
  ];

  return (
    <section id="insights" className="py-24 md:py-48 bg-app-bg-accent/40 border-y border-app-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 md:gap-12">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-app-text-secondary mb-6 md:mb-8">Intelligence</h2>
            <h3 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-app-text-primary leading-none">
              Deep <span className="italic">Reading.</span>
            </h3>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-primary pb-2 border-b-2 border-app-text-primary transition-all shrink-0"
          >
            All Research
          </motion.button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {posts.map((post, i) => (
            <motion.div 
              key={post.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1 }}
              className="group cursor-pointer"
            >
              <div className="p-8 md:p-10 bg-app-bg h-full flex flex-col justify-between border border-app-border rounded-2xl group-hover:border-app-text-primary transition-all duration-500 shadow-sm">
                <div className="space-y-6 md:space-y-8">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-app-accent">{post.tag}</span>
                    <ArrowRight size={14} className="text-app-text-secondary group-hover:text-app-text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </div>
                  <h4 className="text-2xl md:text-3xl font-display font-medium text-app-text-primary leading-snug group-hover:italic">
                    {post.title}
                  </h4>
                </div>
                <div className="mt-12 md:mt-16 text-[9px] font-bold uppercase tracking-[0.4em] text-app-text-secondary opacity-40">
                  {post.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <>
      <Hero />
      
      {/* Thesis Overview Statement */}
      <section className="py-20 md:py-32 bg-app-bg overflow-hidden border-b border-app-border flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
           <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5 }}
             className="flex flex-col md:flex-row items-start gap-10 md:gap-24"
           >
              <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.6em] md:tracking-[0.8em] text-app-text-secondary leading-none border-l-2 border-app-accent pl-6 md:pl-10 py-2 md:py-3 shrink-0">
                 Institutional Alignment
              </div>
              <div className="flex-1">
                 <p className="text-xl md:text-3xl lg:text-5xl font-display font-medium tracking-tight text-app-text-primary leading-tight italic opacity-80 hover:opacity-100 transition-all duration-1000">
                    We invest in the <span className="opacity-20 not-italic font-sans">0.1%</span> of companies that build the literal infrastructure of the next state. Engineering high-stakes outcomes through deep-tech mastery and global institutional networks.
                 </p>
              </div>
           </motion.div>
        </div>
      </section>

      <Thesis />
      <Portfolio />
      <Insights />
      
      {/* Simple Professional Social Proof Banner */}
      <section className="py-20 md:py-32 border-t border-app-border bg-app-bg/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-wrap justify-between items-center gap-x-12 md:gap-x-20 gap-y-10 md:gap-y-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
              {['Goldman Sachs', 'BlackRock', 'PIF', 'Mubadala', 'Sequoia', 'A16Z'].map(p => (
                <span key={p} className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.8em] text-app-text-primary whitespace-nowrap">{p}</span>
              ))}
           </div>
        </div>
      </section>
    </>
  );
};
