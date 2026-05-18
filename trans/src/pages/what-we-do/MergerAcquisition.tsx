import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, TrendingUp, ChevronRight, Layers, FileText, CheckCircle, ArrowRight } from 'lucide-react';

export const MergerAcquisition = () => {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');

  const maModels = [
    {
      model: "Step-up Buyout",
      structure: "49% – 51% (Gradual exit: 100% in 5 years)",
      desc: "Seller secures value realization over time, with transition assurance and minimized day-one risk.",
      advantage: "Continued involvement, gradual exit, long-term value unlocking."
    },
    {
      model: "Majority Control",
      structure: "30% – 70%",
      desc: "Seller retains a minority interest post-deal, with active board presence and operational influence during the transition.",
      advantage: "Opportunity for future upside, smoother cultural integration."
    },
    {
      model: "Joint Venture",
      structure: "50% – 50%",
      desc: "Seller co-owns the new venture while directly accessing the buyer’s global technological capability and channels.",
      advantage: "Shared risk, cross-border tech collaboration, extended market access."
    },
    {
      model: "Full Acquisition",
      structure: "100%",
      desc: "Seller exits completely, transferring full ownership and ongoing operations to the buyer on day one.",
      advantage: "Immediate monetization, strategic handover, potential earn-outs if structured."
    }
  ];

  const executionSteps = [
    { step: "01", title: "Develop M&A Strategy", desc: "Define clear corporate objectives, synergy expectations, and transactional boundaries." },
    { step: "02", title: "Set Search Criteria", desc: "Select target revenue brackets, geographic corridors, technology competencies, and client portfolios." },
    { step: "03", title: "Search Potential Targets", desc: "Leverage Trans-Venture's proprietary B2B database to map and screen target companies." },
    { step: "04", title: "Acquisition Planning", desc: "Establish preliminary contact and outline strategic interest under strict mutual non-disclosures." },
    { step: "05", title: "Perform Valuation", desc: "Execute precision cashflow, multiple-based, and comparable transaction valuation modeling." },
    { step: "06", title: "Initial Negotiations", desc: "Draft and align key term sheets and Letters of Intent (LOI) to outline high-level parameters." },
    { step: "07", title: "Execute Due Diligence", desc: "Perform exhaustive legal, tax, financial, and deep technical engineering code audits." },
    { step: "08", title: "Share Purchase Agreement (SPA)", desc: "Coordinate legal counsels to draft, review, and finalize binding contractual documents." },
    { step: "09", title: "Acquisition Financing", desc: "Arrange necessary private equity, debt syndication, or capital alignment if required." },
    { step: "10", title: "Closing the Deal", desc: "Complete regulatory compliance filings in India/US, transfer share certificates, and release capital." },
    { step: "11", title: "Post-Deal Integration", desc: "Align operational frameworks, unify IT systems, and migrate people and culture under a unified governance." },
    { step: "12", title: "Synergy Realization", desc: "Track, monitor, and optimize long-term operational and revenue synergies to ensure 10x growth." }
  ];

  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="What We Do // M&A Advisory"
        title="Merger & Acquisitions."
        description="Providing end-to-end handholding support for founders across cross-border buy-side and sell-side mandates."
      />

      {/* Tab Switcher */}
      <section className="pt-12 pb-6 bg-app-bg relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex border-b border-app-border">
            <button 
              onClick={() => setActiveTab('buyer')}
              className={`pb-4 px-6 text-sm font-bold uppercase tracking-[0.25em] transition-all relative ${activeTab === 'buyer' ? 'text-app-accent' : 'text-app-text-secondary hover:text-app-text-primary'}`}
            >
              Buyer-Side Mandates
              {activeTab === 'buyer' && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-px bg-app-accent" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab('seller')}
              className={`pb-4 px-6 text-sm font-bold uppercase tracking-[0.25em] transition-all relative ${activeTab === 'seller' ? 'text-app-accent' : 'text-app-text-secondary hover:text-app-text-primary'}`}
            >
              Seller-Side Mandates
              {activeTab === 'seller' && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-px bg-app-accent" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Content Render */}
      <AnimatePresence mode="wait">
        {activeTab === 'buyer' ? (
          <motion.div 
            key="buyer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pb-24 md:pb-40"
          >
            {/* Phase Grid */}
            <section className="py-16 md:py-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Structuring Value</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Buyer M&A Services.</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    {
                      phase: "Phase 1",
                      title: "Strategy & Structuring",
                      items: ["Strategic Fit Assessment", "Shareholding & Governance Planning", "Legal & Regulatory Support", "Integration Planning"]
                    },
                    {
                      phase: "Phase 2",
                      title: "Day-One Execution",
                      items: ["Day One Readiness Support", "Legal Entity Consolidation", "Compliance & Regulatory Filings", "Contractual Transition Support"]
                    },
                    {
                      phase: "Phase 3",
                      title: "Operational & People",
                      items: ["Finance Process Alignment", "IT Systems Integration", "People & Culture Integration", "HR & Organizational Structuring"]
                    },
                    {
                      phase: "Phase 4",
                      title: "Change Management",
                      items: ["Internal Communication Planning", "External Communication Support", "Operational Synergy Realization", "Customer & Vendor Migration"]
                    }
                  ].map((p, idx) => (
                    <div key={idx} className="p-8 bg-app-bg-accent/30 border border-app-border rounded-2xl hover:border-app-text-primary transition-all duration-700">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary block mb-2">{p.phase}</span>
                      <h3 className="text-2xl font-display font-medium text-app-text-primary mb-6">{p.title}</h3>
                      <ul className="space-y-4">
                        {p.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-app-text-secondary">
                            <span className="w-1.5 h-1.5 bg-app-accent rounded-full mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* M&A Models Table */}
            <section className="py-16 md:py-24 border-y border-app-border bg-app-bg-accent/10">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Strategic Frameworks</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Equity & M&A Models.</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-app-border text-left">
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Model</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">% Structure</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Description</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Strategic Advantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {maModels.map((m, idx) => (
                        <tr key={idx} className="border-b border-app-border/40 hover:bg-app-bg-accent/20 transition-all">
                          <td className="py-8 font-display text-xl font-medium text-app-text-primary">{m.model}</td>
                          <td className="py-8 text-sm font-mono text-app-accent">{m.structure}</td>
                          <td className="py-8 text-sm text-app-text-secondary max-w-sm pr-6 leading-relaxed">{m.desc}</td>
                          <td className="py-8 text-sm text-app-text-secondary max-w-sm leading-relaxed italic">{m.advantage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Acquisition Lifecycle */}
            <section className="py-16 md:py-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Mandate Coverage</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Acquisition Services.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      phase: "Pre-Deal Phase",
                      items: ["Target Acquisition Mapping & Shortlisting", "Target Assessment Profiles & Financial Audits", "Strategic Fit Evaluation", "Initial Valuation & Model Pricing Support", "Regulatory & Compliance Management (India/USA)", "Due Diligence Coordination & Oversight"]
                    },
                    {
                      phase: "Deal Execution",
                      items: ["End-to-End Negotiation Support", "Term Sheet & Letter of Intent (LOI) Alignment", "Final Valuation Refinement & Adjustments", "Purchase Agreement (SPA/APA) Drafting & Review", "Escrow & Closing Transaction Management"]
                    },
                    {
                      phase: "Post-Deal Integration",
                      items: ["Formal Transaction Closing & Asset Transfer", "Integrated Transition PMO & Governance Office", "Operational Architecture Planning & Execution", "Joint Stakeholder Change Management & Communication"]
                    }
                  ].map((p, idx) => (
                    <div key={idx} className="p-10 bg-app-bg-accent/20 border border-app-border rounded-3xl">
                      <h3 className="text-2xl font-display font-medium text-app-text-primary border-b border-app-border pb-4 mb-6">{p.phase}</h3>
                      <ul className="space-y-4">
                        {p.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-app-text-secondary leading-relaxed">
                            <span className="text-app-accent text-sm font-bold mt-0.5 font-mono">0{i+1}.</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 12-Step Playbook */}
            <section className="py-16 md:py-24 border-t border-app-border bg-app-bg-accent/10">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center max-w-xl mx-auto">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Transaction Playbook</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">12-Step M&A Process.</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {executionSteps.map((step, idx) => (
                    <div key={idx} className="p-8 bg-app-bg border border-app-border rounded-2xl relative overflow-hidden group hover:border-app-text-primary transition-all duration-500">
                      <span className="absolute top-4 right-6 text-5xl font-mono font-bold text-app-text-secondary opacity-15 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">{step.step}</span>
                      <h3 className="text-lg font-bold uppercase tracking-[0.1em] text-app-text-primary mb-3 mt-4">{step.title}</h3>
                      <p className="text-xs text-app-text-secondary leading-relaxed font-light">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div 
            key="seller"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pb-24 md:pb-40"
          >
            {/* Seller Phase Grid */}
            <section className="py-16 md:py-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">De-Risking the Promoter</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Seller M&A Services.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      phase: "Phase 1",
                      title: "Seamless Transition",
                      items: ["Pre-Merger Preparation & Integration Roadmap", "Day One Readiness & Transition Execution", "Legal Entity Transition & Corporate Compliance"]
                    },
                    {
                      phase: "Phase 2",
                      title: "Operational Alignment",
                      items: ["Contractual Adjustments & Vendor/Customer Migration", "Financial & IT Systems Alignment", "People & Culture Transition Strategy"]
                    },
                    {
                      phase: "Phase 3",
                      title: "Exit Support",
                      items: ["Value Protection & Synergy Execution", "Change Management & Communication Strategy", "Embedded PMO & Governance for Sellers"]
                    }
                  ].map((p, idx) => (
                    <div key={idx} className="p-8 bg-app-bg-accent/30 border border-app-border rounded-2xl hover:border-app-text-primary transition-all duration-700">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary block mb-2">{p.phase}</span>
                      <h3 className="text-2xl font-display font-medium text-app-text-primary mb-6">{p.title}</h3>
                      <ul className="space-y-4">
                        {p.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-app-text-secondary">
                            <span className="w-1.5 h-1.5 bg-app-accent rounded-full mt-1.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* M&A Models Table (Reused for consistency) */}
            <section className="py-16 md:py-24 border-y border-app-border bg-app-bg-accent/10">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Strategic Frameworks</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Equity & M&A Models.</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-app-border text-left">
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Model</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">% Structure</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Description</th>
                        <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-app-text-secondary">Strategic Advantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {maModels.map((m, idx) => (
                        <tr key={idx} className="border-b border-app-border/40 hover:bg-app-bg-accent/20 transition-all">
                          <td className="py-8 font-display text-xl font-medium text-app-text-primary">{m.model}</td>
                          <td className="py-8 text-sm font-mono text-app-accent">{m.structure}</td>
                          <td className="py-8 text-sm text-app-text-secondary max-w-sm pr-6 leading-relaxed">{m.desc}</td>
                          <td className="py-8 text-sm text-app-text-secondary max-w-sm leading-relaxed italic">{m.advantage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Seller side phases */}
            <section className="py-16 md:py-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Positioning & Positioning</span>
                  <h2 className="text-4xl md:text-6xl font-display font-medium italic">Acquisition Phases for Sellers.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      phase: "Phase 1: Prep & Positioning",
                      items: ["Target Buyer Mapping, Profiling & Direct Outreach", "Corporate & Business Financial Profiling", "Strategic Positioning & Asset Value Enhancement", "Valuation Modeling & Competitive Pricing Strategy"]
                    },
                    {
                      phase: "Phase 2: Deal Structuring",
                      items: ["India & US Cross-Border Regulatory Setup Support", "Virtual Data Room (VDR) & Due Diligence Preparedness", "Negotiation Advisory & Complex Deal Structuring", "Term Sheet & LOI Negotiation and Risk Mitigation", "Transaction Document Legal Review & SPA/APA Drafting"]
                    },
                    {
                      phase: "Phase 3: Closing & Integration",
                      items: ["End-to-End Deal Execution Oversight", "Formal Transaction Closing, Escrow Release & Asset Transfer", "Integrated Transition PMO & Support Office Setup", "Joint Stakeholder Change Management & Media Communications"]
                    }
                  ].map((p, idx) => (
                    <div key={idx} className="p-10 bg-app-bg-accent/20 border border-app-border rounded-3xl">
                      <h3 className="text-2xl font-display font-medium text-app-text-primary border-b border-app-border pb-4 mb-6">{p.phase}</h3>
                      <ul className="space-y-4">
                        {p.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-app-text-secondary leading-relaxed">
                            <span className="text-app-accent text-sm font-bold mt-0.5 font-mono">0{i+1}.</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
