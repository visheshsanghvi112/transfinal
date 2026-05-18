import { PageHeader } from '../../components/PageHeader';
import { motion } from 'motion/react';
import { Layers, Landmark, Target, Award, Shield, CheckCircle, Network, Users } from 'lucide-react';

export const WhatWeDo = () => {
  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="About Us // Overview"
        title="What We Do."
        description="We partner with digital and cloud-native enterprises to accelerate growth, expand global corridors, and unlock board equity value."
      />

      {/* Core Focus */}
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block">Mandate Execution</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic leading-tight">Our Core Focus.</h2>
              <p className="text-lg text-app-text-secondary leading-relaxed font-light">
                We partner with high-growth technology companies and cloud-native enterprises to maximize enterprise value. From M&A buy-side/sell-side coordination and debt restructuring to setting up dedicated Global Capability Centers (GCCs), we ensure execution certainty.
              </p>
              <p className="text-md text-app-text-secondary leading-relaxed font-light">
                Our advisors act as a bridge between founders, private equity groups, and global IT leaders, providing comprehensive handholding through complex transaction lifecycles.
              </p>
            </div>

            <div className="p-4 bg-app-surface border border-app-border rounded-3xl shadow-xl backdrop-blur-2xl">
              <div className="overflow-hidden rounded-2xl border border-app-border bg-app-bg-accent/20 mb-6 relative group">
                <img 
                  src="/images/500-IT-8.png" 
                  alt="500+ IT Ecosystem Partners" 
                  className="w-full h-auto object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
                />
              </div>
              <div className="p-4 pt-0">
                <h3 className="text-2xl font-display font-medium text-app-text-primary mb-4 italic">500+ IT Alliance Network</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['SAP S/4HANA', 'ServiceNow', 'Salesforce CRM', 'Databricks Cloud', 'Snowflake Data', 'Cloud-Native DevOps'].map((tech, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-app-text-secondary">
                      <span className="w-1.5 h-1.5 bg-app-accent-secondary rounded-full" />
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 md:py-32 border-y border-app-border bg-app-bg-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Service Catalog</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">What We Offer.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Buyer/Seller Identification",
                desc: "Connecting tech enterprises directly with qualified cross-border buyers and strategic sellers aligned with target product stacks."
              },
              {
                title: "End-to-End Deal Execution",
                desc: "Managing transaction lifecycles including financial diagnostics, technical code audits, due diligence, SPA drafting, and closing."
              },
              {
                title: "Growth Capital Support",
                desc: "Mapping capital requirements and aligning founders with Private Equity groups, Venture Capitalists, and family office syndications."
              },
              {
                title: "Go-to-Market & Sales",
                desc: "Helping B2B IT companies expand, schedule leads, and accelerate sales pipelines in U.S., UK, MEA & APAC corridors."
              },
              {
                title: "GCC Build & Scale",
                desc: "Setting up fully managed captive capability centers in India to provide global engineering leverage and secure operations."
              },
              {
                title: "Debt & Capital Advising",
                desc: "Syndicating corporate project loans, working capital facilities, and structuring turnarounds with domestic/international banks."
              }
            ].map((offer, idx) => (
              <div key={idx} className="p-8 bg-app-bg border border-app-border rounded-3xl hover:border-app-text-primary transition-all duration-700">
                <span className="text-sm font-mono font-bold text-app-accent block mb-4">0{idx+1} //</span>
                <h4 className="text-xl font-display font-medium text-app-text-primary mb-3">{offer.title}</h4>
                <p className="text-sm text-app-text-secondary leading-relaxed font-light">{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audiences */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Aligned Network</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Who We Work With.</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              "System Integrators",
              "Technology Partners",
              "Technology Alliance Partners",
              "Original Equipment Manufacturers (OEM)",
              "Global Integration Networks"
            ].map((who, idx) => (
              <div key={idx} className="p-8 bg-app-bg-accent/30 border border-app-border rounded-2xl text-center hover:border-app-accent transition-all duration-500">
                <span className="w-10 h-10 rounded-full bg-app-text-primary/5 border border-app-border flex items-center justify-center mx-auto mb-4 text-xs font-mono font-bold text-app-accent">0{idx+1}</span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-app-text-primary">{who}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
