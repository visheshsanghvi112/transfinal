import React from 'react';

const partners = [
  { name: 'SAP', logo: '/images/SAP.png', glow: 'bg-[#008FD3]/5 dark:bg-[#008FD3]/10' },
  { name: 'Databricks', logo: '/images/databricks.png', glow: 'bg-[#FF6728]/5 dark:bg-[#FF6728]/10' },
  { name: 'Snowflake', logo: '/images/Snowflake.png', glow: 'bg-[#29BAF5]/5 dark:bg-[#29BAF5]/10' },
  { name: 'Salesforce', logo: '/images/Salesforce.png', glow: 'bg-[#00A1E0]/5 dark:bg-[#00A1E0]/10' },
  { name: 'Microsoft', logo: '/images/MIcrosoft.png', glow: 'bg-[#F25022]/5 dark:bg-[#F25022]/10' },
  { name: 'Oracle', logo: '/images/Oracle.png', glow: 'bg-[#F01C24]/5 dark:bg-[#F01C24]/10' },
  { name: 'ServiceNow', logo: '/images/Service-Now.png', glow: 'bg-[#81DCC3]/5 dark:bg-[#81DCC3]/10' },
  { name: 'Workday', logo: '/images/Workday_Logo.png', glow: 'bg-[#E89A1B]/5 dark:bg-[#E89A1B]/10' },
];

export default function EcosystemLogos() {
  return (
    <section className="bg-white dark:bg-[#020617] border-y border-slate-200 dark:border-white/[0.02] py-24 sm:py-32 relative overflow-hidden font-sans transition-colors duration-300">
      {/* Background architectural fine lines grid & ambient light overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-accent/5 blur-[180px] rounded-full opacity-0 dark:opacity-100 pointer-events-none" />

      {/* Fully responsive narrative grid */}
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 mb-16 sm:mb-20 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-16">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-secondary">
                // CO-ENGINEERED ECOSYSTEMS
              </span>
              <span className="h-px w-8 bg-slate-200 dark:bg-white/10" />
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-green-500/20 bg-green-500/5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[8px] font-mono tracking-wider text-green-600 dark:text-green-400 uppercase">Sync Active</span>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display leading-[1.0] text-slate-900 dark:text-white tracking-tighter">
              Syndicated with the World’s <br className="hidden sm:inline" />
              Leading Enterprise Platforms.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
              We orchestrate growth by aligning exits and Global Capability Centers (GCCs) with key enterprise platforms. We build seamless structural synergy across cloud, database, and core workflow environments to unlock premium EBITDA valuations.
            </p>
          </div>
        </div>
      </div>

      {/* Top Laser divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.05] to-transparent mb-8" />

      {/* Premium Horizontal Marquee */}
      <div className="relative w-full overflow-hidden py-4 z-10">
        {/* Apple-level edge fading masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 md:w-64 bg-gradient-to-r from-white dark:from-[#020617] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 md:w-64 bg-gradient-to-l from-white dark:from-[#020617] to-transparent z-10 pointer-events-none" />

        {/* Slow seamless marquee container */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] transition-all duration-500">
          
          {/* Track 1 */}
          <div className="flex gap-16 sm:gap-24 md:gap-32 items-center px-8 md:px-16">
            {partners.map((partner, idx) => (
              <div 
                key={`${partner.name}-m1-${idx}`} 
                className="h-16 sm:h-20 flex items-center justify-center group relative px-4"
              >
                {/* Soft backdrop blur highlight (pure glow, no physical borders or capsules) */}
                <div className={`absolute inset-0 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 mx-auto ${partner.glow}`} />
                
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} Logo`} 
                  className="h-8 sm:h-10 md:h-12 object-contain w-auto max-w-[120px] sm:max-w-[150px] opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-out cursor-pointer relative z-10" 
                />
              </div>
            ))}
          </div>

          {/* Track 2 (Duplicate for seamless loop) */}
          <div className="flex gap-16 sm:gap-24 md:gap-32 items-center px-8 md:px-16" aria-hidden="true">
            {partners.map((partner, idx) => (
              <div 
                key={`${partner.name}-m2-${idx}`} 
                className="h-16 sm:h-20 flex items-center justify-center group relative px-4"
              >
                {/* Soft backdrop blur highlight (pure glow, no physical borders or capsules) */}
                <div className={`absolute inset-0 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 mx-auto ${partner.glow}`} />
                
                <img 
                  src={partner.logo} 
                  alt={`${partner.name} Logo`} 
                  className="h-8 sm:h-10 md:h-12 object-contain w-auto max-w-[120px] sm:max-w-[150px] opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-out cursor-pointer relative z-10" 
                />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Laser divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.05] to-transparent mt-8" />
    </section>
  );
}
