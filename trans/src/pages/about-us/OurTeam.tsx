import { motion } from 'motion/react';

export const OurTeam = () => {
  const members = [
    {
      name: "Mr. SP Jain",
      role: "Founder & Managing Director",
      bio: "First-generation entrepreneur who founded Trimax IT Infrastructure & Services Ltd in 1996, scaling it to 5,000+ employees across 440 cities. Trimax supported over 30,000 bank branches. Specializes in corporate advocacy, Joint Ventures, strategic partnerships, and turnaround restructuring.",
      avatar: "/images/SP-e1731494993390.png"
    },
    {
      name: "Mr. M A Khan",
      role: "Partner - IT & Cyber Security",
      bio: "Former MD & CEO of IDBI Intech Ltd and Chief General Manager (IT) / CISO of IDBI Bank. Built and secured IDBI Bank's digital footprint in the BFSI arena. 39+ years of experience in IT Service Delivery, SOC setup, and cyber risk management. Recipient of consecutive Top 100 CISO Awards.",
      avatar: "/images/WhatsApp-Image-2024-11-11-at-19_35_50_15557f55-e17.jpg"
    },
    {
      name: "Mr. Sanjeev Bafna",
      role: "Partner - Finance, Strategy & M&A",
      bio: "Distinguished Chartered Accountant & Company Secretary with over 36 years of experience leading financial operations, corporate tax, and demergers for industrial groups like Tata Exports, Aditya Birla, and Adani Group (Solar). Expert in capital raising and F&A de-risking.",
      avatar: "/images/SB-e1731495998492.png"
    },
    {
      name: "Mr. Roshan Thapa",
      role: "Partner - Growth Capital & Angel Network",
      bio: "Active Angel Investor in SaaS, Healthcare, and D2C portfolios. Former founder of Sakal Money Fintech with 18+ years of investment banking experience navigating early-stage capital and strategic market expansions.",
      avatar: "/images/roshan-e1731496344942.png"
    },
    {
      name: "Mr. Rajesh Gohar",
      role: "Partner - Market Access & PR",
      bio: "Seasoned business development director with 29+ years of experience. Formerly held marketing leadership roles at YES Bank, Zenith Steels, and Walltracts LLC. Founder of Ambitions Consulting, facilitating executive corporate networking.",
      avatar: "/images/Rajesh-Gohar.png"
    },
    {
      name: "Mr. Pratik Madrecha",
      role: "Advisor - ESG, Decarbonization & Ratings",
      bio: "Sustainability professional and former EY lead consultant. Expert in ESG reporting frameworks, materiality baselines, carbon accounting, and compliance portfolios across India, UAE, and Australia.",
      avatar: "/images/pratik.jpg"
    }
  ];

  return (
    <section id="team" className="py-32 md:py-48 bg-app-bg pt-48 md:pt-64">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
          <div className="space-y-8 md:space-y-12">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-app-text-secondary mb-6 md:mb-8">Executive Team</h2>
              <h3 className="font-display text-5xl md:text-8xl font-medium tracking-tight text-app-text-primary italic leading-none mb-12">
                Serious <br /> Thinking.
              </h3>
            </div>
            <p className="text-lg md:text-xl text-app-text-secondary font-light max-w-sm md:max-w-md leading-relaxed italic">
               We aren't just advisors. We are architects who have built and run the infrastructure we now scale.
            </p>
          </div>

          <div className="space-y-8 md:space-y-12">
            {members.map((m, i) => (
              <motion.div 
                key={m.name}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-baseline py-10 md:py-12 border-b border-app-border group-hover:border-app-text-primary transition-all duration-700">
                  <div className="w-40 md:w-48 overflow-hidden rounded-lg aspect-square grayscale hover:grayscale-0 transition-all duration-1000 border border-app-border shrink-0 bg-app-bg-accent/20">
                    <img 
                      src={m.avatar} 
                      alt={m.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${m.name}&backgroundColor=091024&textColor=00e0d3`; }}
                    />
                  </div>
                  <div className="flex-1 space-y-3 md:space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2">
                      <h4 className="text-3xl md:text-4xl font-display font-medium text-app-text-primary lowercase italic">{m.name}</h4>
                      <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-app-accent">{m.role}</p>
                    </div>
                    <p className="text-sm text-app-text-secondary leading-relaxed font-light font-sans max-w-sm">
                      {m.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

