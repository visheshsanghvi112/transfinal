import { PageHeader } from '../../components/PageHeader';
import { motion } from 'motion/react';
import { Shield, Sparkles, Database, Layers, Landmark, Network, Settings, Cpu } from 'lucide-react';

export const GCC = () => {
  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="What We Do // Global Delivery"
        title="Global Capability Centers."
        description="Setting up fully aligned, highly secure offshore hubs in India to scale innovation, engineering, data, and cloud delivery."
      />

      {/* Overview */}
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block">Offshore Leverage</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic text-app-text-primary leading-tight">What is a GCC?</h2>
              <p className="text-lg text-app-text-secondary leading-relaxed font-light">
                A Global Capability Center (GCC) is your dedicated offshore hub for delivering innovation, engineering, data, and cloud services at scale. Rather than standard outsourcing, a GCC acts as an extension of your own organization—giving you direct talent control, proprietary security, and full operational transparency.
              </p>
              <p className="text-md text-app-text-secondary leading-relaxed font-light">
                Trans-Venture assists global enterprise buyers and mid-market innovators in defining, designing, and operating high-performance GCC structures in India, acting as a sovereign advisor through the full lifecycle.
              </p>
            </div>
            
            <div className="p-10 bg-app-bg-accent/40 rounded-3xl border border-app-border">
              <h3 className="text-2xl font-display font-medium text-app-text-primary mb-6">India: The Global GCC Powerhouse</h3>
              <p className="text-sm text-app-text-secondary leading-relaxed font-light mb-6">
                India offers an unmatched depth of technical engineering talent, global compliance maturity, and cloud infrastructure scale. Over 1,500 global enterprises operate captive hubs in India, generating over 45% of their global analytics and technical innovations locally.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-app-border">
                <div>
                  <span className="text-3xl font-display font-medium text-app-accent block">1,500+</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-app-text-secondary">Established GCCs</span>
                </div>
                <div>
                  <span className="text-3xl font-display font-medium text-app-accent block">₹1.2Tr+</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-app-text-secondary">Market Valuation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GCC Types */}
      <section className="py-20 md:py-32 border-y border-app-border bg-app-bg-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Organizational Models</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Types of Global Capability Centers.</h2>
            <p className="text-sm text-app-text-secondary mt-4 font-light">Select the structural model that matches your operational maturity and technology roadmap.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Settings,
                title: "Execution Hubs",
                badge: "Process & Cost Optimized",
                desc: "Focused on core process execution, software quality assurance, back-office automation, and cost reduction. Engineered to standardize high-volume workflows while maintaining global SLA compliance."
              },
              {
                icon: Cpu,
                title: "Centers of Excellence",
                badge: "Data, Cloud & Security",
                desc: "Highly specialized technical nodes designed around bleeding-edge competencies like Snowflake analytics, ServiceNow workflow orchestration, Databricks engineering, cyber-security operations, and cloud migration."
              },
              {
                icon: Layers,
                title: "Strategic GCCs",
                badge: "Innovation & Full-Stack",
                desc: "Empowered node with product engineering ownership, custom AI/ML integration, global capability delivery, and direct go-to-market support. Functions as a core innovation engine for the global parent firm."
              }
            ].map((model, idx) => {
              const Icon = model.icon;
              return (
                <div key={idx} className="p-10 bg-app-bg border border-app-border rounded-3xl hover:border-app-text-primary transition-all duration-700">
                  <div className="w-12 h-12 bg-app-bg-accent rounded-2xl flex items-center justify-center mb-8 border border-app-border">
                    <Icon className="text-app-accent" size={20} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded bg-app-accent/10 text-app-accent border border-app-accent/20 block w-max mb-4">{model.badge}</span>
                  <h3 className="text-2xl font-display font-medium text-app-text-primary mb-4">{model.title}</h3>
                  <p className="text-sm text-app-text-secondary leading-relaxed font-light">{model.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Drivers */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Value Architecture</span>
              <h2 className="text-4xl md:text-6xl font-display font-medium italic">Why Global Capability Centers Work.</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Localized Control", desc: "Maintains full structural, organizational, and technological command over offshore teams rather than standard third-party contracting." },
                { title: "Sovereign Engineering", desc: "Accelerates internal product innovation through dedicated, long-term engineering, cloud data, and software architecture pipelines." },
                { title: "Cost Efficiency", desc: "Achieves upwards of 60% operational and technical cost reduction without compromising final engineering quality or execution speed." },
                { title: "Agile Ownership", desc: "Enables fast agile iterations, continuous operational readiness, and deep engineering team alignment under a singular brand culture." }
              ].map((val, idx) => (
                <div key={idx} className="p-8 bg-app-bg-accent/20 border border-app-border rounded-2xl">
                  <h4 className="text-md font-bold uppercase tracking-wider text-app-text-primary mb-2">{val.title}</h4>
                  <p className="text-xs text-app-text-secondary leading-relaxed font-light">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Trans-Venture */}
      <section className="py-20 md:py-32 border-t border-app-border bg-app-bg-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Partner Profile</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Why Partner With Us?</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "US Buyer Networks", desc: "Proven setup experience and strategic alignment directly with technology buyers in the U.S. and European corridors." },
              { title: "Exhaustive Playbook", desc: "End-to-end guidance covering specialized talent recruitment, IT infrastructure sourcing, compliance, and corporate governance." },
              { title: "Flexible Engagement", desc: "Setup structures matching your risk tolerance: Captive Hub, Joint Ventures, or build-operate-transfer (BOT) models." },
              { title: "Commercial Alignment", desc: "Complete support integrating local development workflows with international sales networks and delivery pipelines." }
            ].map((p, idx) => (
              <div key={idx} className="p-8 bg-app-bg border border-app-border rounded-2xl hover:border-app-accent transition-all duration-500">
                <span className="text-xl font-bold font-mono text-app-accent block mb-4">0{idx+1}.</span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-app-text-primary mb-2">{p.title}</h4>
                <p className="text-xs text-app-text-secondary leading-relaxed font-light">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
