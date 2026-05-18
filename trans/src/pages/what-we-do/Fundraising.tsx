import { PageHeader } from '../../components/PageHeader';
import { motion } from 'motion/react';
import { Landmark, TrendingUp, Handshake, ShieldAlert, Award, FileSpreadsheet, Percent, Coins } from 'lucide-react';

export const Fundraising = () => {
  return (
    <div className="min-h-screen bg-app-bg text-app-text-primary">
      <PageHeader 
        category="What We Do // Capital Advisory"
        title="Fundraising & IPO Advisory."
        description="Assisting high-growth tech companies and IT services firms in securing expansion capital, debt syndication, and preparing for initial public offerings."
      />

      {/* Core Capital Philosophy */}
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            <div className="space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block">Strategic Funding</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic text-app-text-primary leading-tight">Accessing Capital Markets.</h2>
              <p className="text-lg text-app-text-secondary leading-relaxed font-light">
                Securing capital is not just about liquidity—it's about strategic alignment. At Trans-Venture, we coordinate with private equity groups, venture capital networks, family offices, and nationalized banks in India and global corridors to supply optimal funding structures for IT founders.
              </p>
              <p className="text-md text-app-text-secondary leading-relaxed font-light">
                Under the advisory of industry veterans like Mr. Sanjeev Bafna (former finance director of Adani Solar & Tata Exports) and Mr. Roshan Thapa (experienced angel investor), we de-risk the fundraising process, building bulletproof financial models and institutional-grade profiles.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { count: "₹500Cr+", label: "Capital Transaction Pipeline" },
                { count: "50+", label: "Aligned VC/PE Funds" },
                { count: "25+", label: "Years Underwriting Maturity" },
                { count: "100%", label: "Handholding Governance" }
              ].map((c, idx) => (
                <div key={idx} className="p-8 bg-app-bg-accent/40 rounded-2xl border border-app-border">
                  <span className="text-3xl font-display font-medium text-app-accent block mb-2">{c.count}</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-app-text-secondary">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Offerings */}
      <section className="py-20 md:py-32 border-y border-app-border bg-app-bg-accent/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Capital Solutions</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Our Fundraising Offerings.</h2>
            <p className="text-sm text-app-text-secondary mt-4 font-light">Comprehensive advisory structures designed around debt, equity, and public listings.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Coins,
                title: "Private Equity & VC placements",
                desc: "Connecting high-growth enterprise SaaS and IT service founders directly with Tier-1 Venture Capital and Private Equity funds. We manage the full lifecycle, from profile building and valuation to term-sheet negotiation."
              },
              {
                icon: Percent,
                title: "Debt Syndication & Structuring",
                desc: "Leveraging Mr. SP Jain's deep background in debt syndication, corporate turnarounds, and working capital lines. We syndicate structured debt, project loans, and lines of credit with domestic and international banks."
              },
              {
                icon: Landmark,
                title: "IPO Readiness & Public Listings",
                desc: "Transitioning private enterprises to public corporate status. We execute strict compliance reviews, regulatory filings planning (SEBI / SEC), financial restructurings, and underwriter selection coordination."
              }
            ].map((sol, idx) => {
              const Icon = sol.icon;
              return (
                <div key={idx} className="p-10 bg-app-bg border border-app-border rounded-3xl hover:border-app-text-primary transition-all duration-700">
                  <div className="w-12 h-12 bg-app-bg-accent rounded-2xl flex items-center justify-center mb-8 border border-app-border">
                    <Icon className="text-app-accent" size={20} />
                  </div>
                  <h3 className="text-2xl font-display font-medium text-app-text-primary mb-4">{sol.title}</h3>
                  <p className="text-sm text-app-text-secondary leading-relaxed font-light">{sol.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advisory Execution Framework */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-app-accent block mb-4">Advisory Journey</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">Our Capital Advisory Framework.</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { phase: "Stage 1", title: "Diagnostic & Valuation", desc: "Conducting diagnostic stress tests on internal balance sheets, identifying growth multipliers, and executing preliminary valuation reviews." },
              { phase: "Stage 2", title: "Profile Engineering", desc: "Drafting premium Information Memorandums (IM), building detailed 5-year exit financial projections, and tailoring positioning decks." },
              { phase: "Stage 3", title: "Investor Matching", desc: "Shortlisting and contacting targeted private equity groups, venture networks, and financial institutions under strict confidentiality." },
              { phase: "Stage 4", title: "Closing & Underwriting", desc: "Leading terminal negotiations, coordinating legal due diligence pipelines, validating SPAs, and managing escrow closing releases." }
            ].map((step, idx) => (
              <div key={idx} className="p-8 bg-app-bg-accent/20 border border-app-border rounded-2xl relative overflow-hidden group hover:border-app-accent transition-all duration-500">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-app-accent block mb-2">{step.phase}</span>
                <h4 className="text-lg font-bold uppercase tracking-wider text-app-text-primary mb-3">{step.title}</h4>
                <p className="text-xs text-app-text-secondary leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
