import { PageHeader } from '../../components/PageHeader';
import { motion } from 'motion/react';
import { Shield, Target, Compass, Award, Heart, Briefcase, Eye } from 'lucide-react';

export const AboutUs = () => {
  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="About Us // Corporate Profile"
        title="Who We Are."
        description="A specialized M&A and growth advisory firm dedicated to helping B2B technology enterprises scale and stabilize operations."
      />

      {/* Vision & Mission Grid */}
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div className="space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block">The Paradigm</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic leading-tight">Your Growth Partner for 10x Impact.</h2>
              <p className="text-lg text-app-text-secondary leading-relaxed font-light">
                Trans-Venture is a specialized M&A and growth advisory firm for IT services and technology companies. We help founders unlock 10x growth through strategic partnerships, acquisitions, GCC setups, global expansion, investor corridors, and fundraising support.
              </p>
              <p className="text-md text-app-text-secondary leading-relaxed font-light">
                As your co-founder on this journey, we act as corporate advocates and operational guides, ensuring your business is shockproof, scalable, and fully prepared for massive capital events.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {[
                {
                  icon: Eye,
                  title: "Our Vision",
                  desc: "To transform India as an IT powerhouse by partnering in 10x growth of entrepreneurs through mentoring, scaling systems, and expert operational support from veterans."
                },
                {
                  icon: Target,
                  title: "Our Mission",
                  desc: "To be an end-to-end partner enabling you to achieve newer heights without worrying about market turbulence, making you shockproof. We provide simple, practical, and highly scalable ways to go after your dreams with active handholding support."
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-8 bg-app-bg-accent/40 rounded-3xl border border-app-border flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-app-bg-accent flex items-center justify-center shrink-0 border border-app-border">
                      <Icon className="text-app-accent" size={20} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-medium text-app-text-primary mb-3">{item.title}</h3>
                      <p className="text-sm text-app-text-secondary leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Value System */}
      <section className="py-20 md:py-32 border-t border-app-border bg-app-bg-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Value System</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Transformation Architects.</h2>
            <p className="text-sm text-app-text-secondary leading-relaxed font-light mt-4">
              We help entrepreneurs transform their businesses structurally so as to achieve faster, sustainable, and highly structured equity value growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Shockproof Architecture",
                desc: "We build resilience into your business model so you can navigate regulatory adjustments and global economic volatility with complete confidence."
              },
              {
                title: "Actionable Mentorship",
                desc: "We don't just consult; we handhold. We leverage over 100+ combined years of operating experience to actively guide you through critical transactions."
              },
              {
                title: "Global Corridors",
                desc: "We map direct access pathways to strategic IT buyers and technology integration partners across the United States, Europe, Middle East, and Asia-Pacific."
              }
            ].map((v, idx) => (
              <div key={idx} className="p-10 bg-app-bg border border-app-border rounded-3xl hover:border-app-text-primary transition-all duration-700">
                <span className="text-[10px] font-mono font-bold text-app-accent block mb-4">Core Value 0{idx+1} //</span>
                <h4 className="text-xl font-display font-medium text-app-text-primary mb-4">{v.title}</h4>
                <p className="text-sm text-app-text-secondary leading-relaxed font-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
