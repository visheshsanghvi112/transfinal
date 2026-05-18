import { PageHeader } from '../../components/PageHeader';
import { motion } from 'motion/react';
import { Search, PhoneCall, Handshake, Users, ShieldAlert, Award, FileText, CheckCircle2, TrendingUp, Layers, Compass } from 'lucide-react';

export const GrowthAdvisory = () => {
  const bdSteps = [
    {
      icon: Search,
      title: "Market Research & Identification",
      desc: "Conducting thorough research utilizing advanced analytics platforms and industry reports to identify potential enterprise customers and system integrators tailored to your tech stack."
    },
    {
      icon: PhoneCall,
      title: "Outreach & Engagement",
      desc: "Our dedicated tele-calling and outreach team initiates contact with mapped prospects, scheduling warm introductions, following up on leads, and managing touchpoints via custom CRM tools."
    },
    {
      icon: Handshake,
      title: "Relationship & Partnership",
      desc: "Our business development managers coordinate joint go-to-market strategies, establish win-win pricing models, and facilitate formal onboarding processes to expand your channel reach."
    },
    {
      icon: Users,
      title: "Solution Consulting & Presales",
      desc: "Our consulting experts map client challenges with our service offerings, conducting engaging technical demos, addressing architecture queries, and bridging client-technical alignment."
    },
    {
      icon: FileText,
      title: "Proposal & Negotiation",
      desc: "Drafting customized, transparent commercial proposals outlining precise deliverables, timelines, and terms, followed by collaborative negotiations to ensure long-term alignment."
    },
    {
      icon: CheckCircle2,
      title: "Onboarding & Implementation",
      desc: "Ensuring a seamless onboarding experience for new clients by implementing agreed frameworks, SLA baselines, and GTM strategies in perfect alignment with internal execution teams."
    }
  ];

  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="What We Do // Acceleration"
        title="10X Growth Advisory."
        description="Meticulously crafted strategic consultation and operational frameworks designed for tech and digital enterprises seeking sustainable scaling."
      />

      {/* Core Approach */}
      <section className="py-20 md:py-32 bg-app-bg relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div className="space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block">The Mandate</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic text-app-text-primary leading-tight">Your Partner in Exponential Growth.</h2>
              <p className="text-lg text-app-text-secondary leading-relaxed font-light">
                At Trans-Venture, we understand the unique challenges businesses face in today’s dynamic technology landscape. Our business development strategies are meticulously crafted to help B2B enterprise companies navigate complexities and achieve sustainable, shockproof 10x growth.
              </p>
              <p className="text-md text-app-text-secondary leading-relaxed font-light">
                We take a comprehensive and collaborative approach, working closely with founders and leadership teams to understand specific objectives. Our team of experienced professionals leverages industry best practices, data-driven insights, and deep connections within the technology ecosystem.
              </p>
            </div>

            <div className="p-8 md:p-12 bg-app-bg-accent/40 rounded-3xl border border-app-border grid grid-cols-1 gap-8">
              {[
                { title: "Strategy Development", desc: "Formulating business models, scaling strategies, and strategic partnerships that align with board metrics." },
                { title: "Revenue Optimization", desc: "Aligning sales channels and identifying high-margin geographic corridors (US, UK, MEA & APAC)." },
                { title: "Organization Transformation", desc: "Mentoring founders, stabilizing execution processes, and building robust internal governance structures." },
                { title: "Product Positioning", desc: "Tailoring service differentiation and positioning models that stand out in the crowded IT services arena." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-app-text-primary/5 flex items-center justify-center shrink-0 border border-app-border">
                    <span className="text-xs font-mono font-bold text-app-accent">0{idx+1}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-app-text-primary mb-1">{item.title}</h4>
                    <p className="text-xs text-app-text-secondary font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BD Process */}
      <section className="py-20 md:py-32 border-y border-app-border bg-app-bg-accent/10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Tactical Execution</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Our Business Development Process.</h2>
            <p className="text-sm text-app-text-secondary mt-4 font-light">A structured, data-driven pipeline connecting you directly with the top 500 global and Indian enterprise buyers.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bdSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="p-10 bg-app-bg border border-app-border rounded-3xl hover:border-app-text-primary transition-all duration-700">
                  <div className="w-12 h-12 bg-app-bg-accent rounded-2xl flex items-center justify-center mb-8 border border-app-border">
                    <Icon className="text-app-accent" size={20} />
                  </div>
                  <h3 className="text-xl font-display font-medium text-app-text-primary mb-4">{step.title}</h3>
                  <p className="text-sm text-app-text-secondary leading-relaxed font-light">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BD Team Structure */}
      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4 font-bold">Execution Engine</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium italic">The BD Team Structure.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                role: "Market Research Team",
                desc: "Responsible for mapping potential enterprise customers, classifying system integrators by industry vertical, and identifying exact technological alliance targets based on active corporate priorities."
              },
              {
                role: "Tele-calling & Outreach Team",
                desc: "Acts as the strategic first point of contact for potential clients. Maintains persistent communication, schedules qualified intro meetings, and drives consistent lead-generation pipelines."
              },
              {
                role: "Business Development Managers",
                desc: "Primary architects of long-term relationships with global system integrators and tier-1 channel partners. Expert at expanding corporate alliances, setting pricing strategies, and expanding order book growth."
              },
              {
                role: "Presales & Solution Consultants",
                desc: "Serves as the vital bridge between business demands and complex technical architectures. Provides expert analysis, guides product demos, and coordinates custom presales scoping to secure deals."
              }
            ].map((t, idx) => (
              <div key={idx} className="p-8 bg-app-bg-accent/25 border border-app-border rounded-2xl">
                <span className="text-sm font-mono font-bold text-app-accent block mb-2">0{idx+1} //</span>
                <h4 className="text-lg font-bold uppercase tracking-wider text-app-text-primary mb-4">{t.role}</h4>
                <p className="text-xs text-app-text-secondary leading-relaxed font-light">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
