import { useState, useEffect, useMemo } from 'react';
import { 
  ArrowRight, Search, Shield, Globe, Users, 
  TrendingUp, Coins, Cpu, Layers, Mail, Phone, MapPin, 
  Sliders, X, ChevronRight, Image as ImageIcon, FileText, 
  Database, Activity, Menu, Sun, Moon, Sparkles,
  BarChart
} from 'lucide-react';
import scrapedDataImport from './scraped_data.json';

// Type definitions for scraped data
interface SEOMeta {
  title: string;
  description: string;
  keywords: string;
  og_title: string;
  og_description: string;
  og_image: string;
  og_url: string;
  twitter_card: string;
  robots: string;
  viewport: string;
}

interface ContentBlock {
  type: string;
  text: string;
  role: string;
}

interface ScrapedImage {
  original_src: string;
  local_path: string | null;
  alt: string;
  title: string;
}

interface PageData {
  url: string;
  seo: SEOMeta;
  content_blocks: ContentBlock[];
  images: ScrapedImage[];
}

const scrapedData = scrapedDataImport as Record<string, PageData>;

function App() {
  // Application State
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [showIntelligenceHub, setShowIntelligenceHub] = useState(false);
  
  // Interactive EBITDA Planner State
  const [ebitda, setEbitda] = useState(10); // in Crores INR
  const [growthRate, setGrowthRate] = useState(25); // annual %
  
  // Team Modal State
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  
  // Tech Services Filter
  const [techFilter, setTechFilter] = useState<'all' | 'enterprise' | 'data' | 'ecosystem'>('all');
  
  // Intelligence Hub State
  const [hubActiveTab, setHubActiveTab] = useState<'dashboard' | 'pages' | 'images' | 'search'>('dashboard');
  const [hubSelectedPageUrl, setHubSelectedPageUrl] = useState<string>('https://trans-venture.in/');
  const [hubSearchQuery, setHubSearchQuery] = useState('');
  
  // SEO Status Calculations
  const seoAuditStats = useMemo(() => {
    const pages = Object.values(scrapedData);
    const totalPages = pages.length;
    let missingDescriptions = 0;
    let missingAlts = 0;
    let totalImages = 0;
    let totalTextCharacters = 0;
    
    pages.forEach(p => {
      if (!p.seo.description) missingDescriptions++;
      p.images.forEach(img => {
        totalImages++;
        if (!img.alt) missingAlts++;
      });
      p.content_blocks.forEach(b => {
        totalTextCharacters += b.text.length;
      });
    });
    
    return {
      totalPages,
      missingDescriptions,
      totalImages,
      missingAlts,
      totalTextCharacters
    };
  }, []);

  // Sync light/dark theme class to body
  useEffect(() => {
    if (isLightTheme) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [isLightTheme]);

  // EBITDA Partial Exit vs Full Exit Calculations
  const calculations = useMemo(() => {
    // Current Valuation at base multiplier of 12x
    const currentVal = ebitda * 12;
    
    // In 5 Years under Promoter Partial Exit Strategy (25% initial partial exit at 12x, then 10x Growth over 5 years and final exit at 18x)
    // Formula based on client methodology:
    // Year 0 Partial Sale: 25% sold = currentVal * 0.25
    const initialCashInHand = currentVal * 0.25;
    
    // Business grows at growthRate per year for 5 years
    // Year 5 EBITDA:
    let finalEbitda = ebitda;
    for (let i = 0; i < 5; i++) {
      finalEbitda = finalEbitda * (1 + growthRate / 100);
    }
    
    // Value creation on remaining 75% equity:
    // Final valuation at premium exit multiple (18x multiplier due to scale and GCC alliance)
    const finalValuation = finalEbitda * 18;
    const finalPromoterShareValue = finalValuation * 0.75;
    
    // Total Wealth Created: initial partial exit + final exit value
    const totalWealthCreated = initialCashInHand + finalPromoterShareValue;
    
    // Full Exit today at standard valuation:
    const standardFullExitToday = currentVal;
    
    // Multiplier Impact
    const impactFactor = (totalWealthCreated / standardFullExitToday).toFixed(1);
    
    return {
      currentValuation: currentVal.toFixed(1),
      initialCashOut: initialCashInHand.toFixed(1),
      year5Ebitda: finalEbitda.toFixed(1),
      finalValuation: finalValuation.toFixed(1),
      finalCashOut: finalPromoterShareValue.toFixed(1),
      totalWealth: totalWealthCreated.toFixed(1),
      fullExitToday: standardFullExitToday.toFixed(1),
      impactFactor
    };
  }, [ebitda, growthRate]);

  // Filtered Tech Services
  const techServices = [
    { id: 'sap', title: 'SAP Enablement', category: 'enterprise', icon: Cpu, desc: 'Enterprise Resource Planning & Business Transformation architect, leveraging digital cores to scale operations securely.', img: 'SAP.png' },
    { id: 'servicenow', title: 'ServiceNow Orchestration', category: 'enterprise', icon: Layers, desc: 'IT Service Delivery workflow automation, building interconnected employee and operational ecosystems.', img: 'Service-Now.png' },
    { id: 'snowflake', title: 'Snowflake Data Cloud', category: 'data', icon: Database, desc: 'Next-generation cloud data warehousing, enabling real-time analytics, instant scaling and unified sharing.', img: 'Snowflake.png' },
    { id: 'databricks', title: 'Databricks Unified Analytics', category: 'data', icon: Activity, desc: 'Sleek Lakehouse systems combining data engineering, machine learning, and business intelligence pipelines.', img: 'Databricks_Logo.png' },
    { id: 'cloud', title: 'Cloud Infrastructures', category: 'enterprise', icon: Globe, desc: 'Multi-cloud architecture, DevOps automation and legacy-to-cloud server migration pathways.', img: 'cloud.png' },
    { id: 'reconciliation', title: 'Operational Resiliency & Reconciliation', category: 'enterprise', icon: Shield, desc: 'Hardened transaction audits, financial risk modeling and automated error-resolution pipelines.', img: 'reconciliation-removebg-preview-e1734610324424.png' },
    { id: 'hrms', title: 'Unified Workday & HRMS', category: 'enterprise', icon: Users, desc: 'Empowering employee management, global payroll workflows, and performance indicators under one visual hub.', img: 'human-resources-removebg-preview-e1734610457804.png' },
    { id: 'bfsi', title: 'BFSI Technology Ecosystem', category: 'ecosystem', icon: Coins, desc: 'Custom banking terminals, high-frequency clearing systems, and compliance reporting networks.', img: 'BFSI.png' },
    { id: 'manufacturing', title: 'Manufacturing Data Ecosystem', category: 'ecosystem', icon: Sliders, desc: 'IoT sensor telemetry, factory floor intelligence, and end-to-end supply chain logistics modeling.', img: 'Manufacturing-removebg-preview.png' },
    { id: 'sourcing', title: 'Resource Sourcing Platform', category: 'ecosystem', icon: Users, desc: 'Top 1% vetted IT engineering and advisory talent augmentation to accelerate execution timelines.', img: 'sourcing_logo-removebg-preview.png' }
  ];

  const filteredTech = techServices.filter(service => {
    if (techFilter === 'all') return true;
    return service.category === techFilter;
  });

  // Team Data
  const team = [
    {
      id: 'spjain',
      name: 'Mr. SP Jain',
      role: 'Founder & Managing Director',
      avatar: 'SP-e1731494993390.png',
      experience: '25+ Years',
      bio: 'Surya Prakash Jain is a first-generation entrepreneur who founded Trimax IT Infrastructure & Services Ltd in 1996, scaling it to 5,000+ employees across 440 Indian cities. Trimax supported over 30,000 bank branches and 80,000 transit systems. His core expertise lies in corporate advocacy, strategic Joint Ventures, and debt-restructuring turnarounds that stabilize and scale operations for founders.'
    },
    {
      id: 'makhan',
      name: 'Mr. M A Khan',
      role: 'Partner - IT & Cyber Security',
      avatar: 'WhatsApp-Image-2024-11-11-at-19_35_50_15557f55-e17.jpg',
      experience: '39+ Years',
      bio: 'Former MD & CEO of IDBI Intech Ltd and Chief General Manager (IT) / CISO of IDBI Bank. Built and secured IDBI Bank\'s digital imprint in the BFSI arena. A veteran in operational risk, captive Security Operation Center (SOC) setups, and fraud detection. He is a recipient of the Top 100 CISO Award and holds degrees and management certifications from IIM-A and Buffalo University, NY.'
    },
    {
      id: 'sanjeev',
      name: 'Mr. Sanjeev Bafna',
      role: 'Partner - Finance, M&A & Strategy',
      avatar: 'SB-e1731495998492.png',
      experience: '36+ Years',
      bio: 'Distinguished Chartered Accountant & Company Secretary. Formerly led financial functions, secretarial, taxation, and demergers for elite industrial houses like Tata Exports, Aditya Birla Group, and Adani Group (Solar). Expert in fundraising, F&A restructuring, investment banking and strategic capital deployment.'
    },
    {
      id: 'roshan',
      name: 'Mr. Roshan Thapa',
      role: 'Partner - Growth Capital & Angel Network',
      avatar: 'roshan-e1731496344942.png',
      experience: '18+ Years',
      bio: 'Prominent Angel Investor and former founder of Sakal Money Fintech. Possesses over 18 years of investment banking experience. Specializes in funding tech-enabled ventures, healthcare, SaaS, D2C startups, and navigating early-stage growth investments.'
    },
    {
      id: 'rajesh',
      name: 'Mr. Rajesh Gohar',
      role: 'Partner - Market Access & PR',
      avatar: 'Rajesh-Gohar.png',
      experience: '29+ Years',
      bio: 'Seasoned marketing executive with an MBA in Marketing. Formerly at Zenith Steels, YES Bank, and Walltracts LLC. Founder of Ambitions Consulting, facilitating high-end networking and PR for sectors including manufacturing, BFSI, auto, and retail.'
    },
    {
      id: 'pratik',
      name: 'Mr. Pratik Madrecha',
      role: 'Advisor - ESG, Decarbonization & Ratings',
      avatar: 'pratik.jpg',
      experience: '10+ Years',
      bio: 'Sustainability professional. Formerly led ESG practice groups at Ernst & Young (EY). Developed comprehensive ESG compliance reporting frameworks, materiality baselines, and carbon footprint reduction roadmaps for international portfolios across India, UAE, and Australia.'
    }
  ];

  // Search Results for Intelligence Hub
  const hubSearchResults = useMemo(() => {
    if (!hubSearchQuery) return [];
    const query = hubSearchQuery.toLowerCase();
    const results: { pageUrl: string; pageTitle: string; matchType: string; matchedText: string }[] = [];
    
    Object.entries(scrapedData).forEach(([url, data]) => {
      // Check SEO meta fields
      if (data.seo.title.toLowerCase().includes(query)) {
        results.push({ pageUrl: url, pageTitle: data.seo.title, matchType: 'SEO Title', matchedText: data.seo.title });
      }
      if (data.seo.description.toLowerCase().includes(query)) {
        results.push({ pageUrl: url, pageTitle: data.seo.title, matchType: 'SEO Description', matchedText: data.seo.description });
      }
      
      // Check text blocks
      data.content_blocks.forEach(block => {
        if (block.text.toLowerCase().includes(query)) {
          results.push({
            pageUrl: url,
            pageTitle: data.seo.title || 'Page',
            matchType: `Body Text (${block.type})`,
            matchedText: block.text
          });
        }
      });
      
      // Check image alt/titles
      data.images.forEach(img => {
        if (img.alt.toLowerCase().includes(query) || img.title.toLowerCase().includes(query)) {
          results.push({
            pageUrl: url,
            pageTitle: data.seo.title || 'Page',
            matchType: 'Image Alt/Title',
            matchedText: `Image: ${img.alt || '[No alt]'} | Title: ${img.title || '[No title]'}`
          });
        }
      });
    });
    
    return results.slice(0, 40); // Cap at 40 matching items
  }, [hubSearchQuery]);

  // Selected Hub Page details
  const hubSelectedPage = scrapedData[hubSelectedPageUrl] || scrapedData['https://trans-venture.in/'] || Object.values(scrapedData)[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      
      {/* PERSISTENT SCAPE & SEO INTELLIGENCE BAR */}
      <div className="intelligence-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} className="text-gradient" style={{ animation: 'pulse 2s infinite' }} />
          <span>Scraper Intelligence Hub Active: <strong>{seoAuditStats.totalPages}</strong> Pages & <strong>{seoAuditStats.totalImages}</strong> Images Analyzed</span>
        </div>
        <button className="intelligence-btn" onClick={() => setShowIntelligenceHub(true)}>
          <BarChart size={14} />
          Launch SEO Audit Panel
        </button>
      </div>

      {/* HEADER */}
      <header>
        <div className="container nav-wrapper">
          <div className="logo-container" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
            <img src="/images/Trans-Venture-8.png" className="logo-img" alt="Trans-Venture Logo" />
            <span className="logo-text text-gradient">Trans-Venture</span>
          </div>

          <nav className={mobileMenuOpen ? 'open' : ''}>
            <ul>
              <li><a href="#home" className={activeTab === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('home'); setMobileMenuOpen(false); }}>Home</a></li>
              <li><a href="#services" className={activeTab === 'services' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('services'); setMobileMenuOpen(false); }}>Solutions</a></li>
              <li><a href="#tech" className={activeTab === 'tech' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('tech'); setMobileMenuOpen(false); }}>Technology</a></li>
              <li><a href="#team" className={activeTab === 'team' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('team'); setMobileMenuOpen(false); }}>Our Team</a></li>
              <li><a href="#contact" className={activeTab === 'contact' ? 'active' : ''} onClick={(e) => { e.preventDefault(); setActiveTab('contact'); setMobileMenuOpen(false); }}>Contact</a></li>
              <li>
                <button 
                  onClick={() => setIsLightTheme(!isLightTheme)} 
                  style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  title="Toggle Theme"
                >
                  {isLightTheme ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </li>
            </ul>
          </nav>

          <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* HOME PAGE VIEW */}
      {activeTab === 'home' && (
        <main style={{ flex: 1 }}>
          {/* HERO SECTION */}
          <section className="hero-section">
            <div className="hero-glow"></div>
            <div className="container hero-content">
              <div className="hero-tag">
                <Sparkles size={14} />
                Strategic Growth Engine
              </div>
              <h1 className="hero-title">
                Unleash Your Potential,<br/>
                <span className="text-gradient">Transform Your Future</span>
              </h1>
              <p className="hero-desc">
                10x Growth Marketplace for B2B Enterprises in Technology and Innovation. We help founders unlock massive value through strategic partnerships, premium M&A exits, global capability centers, and corporate fundraising.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => setActiveTab('services')}>
                  Explore Solutions <ArrowRight size={16} />
                </button>
                <button className="btn btn-secondary" onClick={() => setShowIntelligenceHub(true)}>
                  Inspect Scraped SEO Data <FileText size={16} />
                </button>
              </div>
            </div>

            {/* METRIC COUNTER GRID */}
            <div className="container">
              <div className="stats-container">
                <div className="stat-item">
                  <div className="stat-number text-gradient">25+</div>
                  <div className="stat-label">Years Operating Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number text-gradient">10x</div>
                  <div className="stat-label">Promoter EBITDA Growth</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number text-gradient">₹500Cr+</div>
                  <div className="stat-label">M&A Transaction pipeline</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number text-gradient">100%</div>
                  <div className="stat-label">End-to-End Handholding Support</div>
                </div>
              </div>
            </div>
          </section>

          {/* DYNAMIC PROMOTER EBITDA CALCULATOR - STUNNING INTERACTIVE ADDITION */}
          <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Interactive Exit Planner</span>
                <h2 className="section-title">The 5-Year Promoter Journey Calculator</h2>
                <p className="section-desc">See the mathematical power of a <strong>Strategic Alliance Partial Exit</strong> vs a traditional full exit today. Compare values and plan your wealth creation path.</p>
              </div>

              <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '3rem', maxWidth: '1000px', margin: '0 auto', background: 'rgba(9, 16, 36, 0.6)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>Adjust Variables</h3>
                  
                  <div className="form-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-primary)' }}>
                      <label>Current Annual EBITDA</label>
                      <strong>₹ {ebitda} Crores</strong>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="100" 
                      value={ebitda} 
                      onChange={(e) => setEbitda(Number(e.target.value))}
                      style={{ cursor: 'pointer', accentColor: 'rgb(var(--accent-rgb))' }}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Founders typically start with ₹ 5Cr - ₹ 30Cr EBITDA.</span>
                  </div>

                  <div className="form-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-primary)' }}>
                      <label>Annualized Growth Rate</label>
                      <strong>{growthRate}% YoY</strong>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="50" 
                      value={growthRate} 
                      onChange={(e) => setGrowthRate(Number(e.target.value))}
                      style={{ cursor: 'pointer', accentColor: 'rgb(var(--accent-rgb))' }}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Alliances drive higher growth (standard organic is ~12-15%).</span>
                  </div>

                  <div style={{ padding: '1rem', background: 'rgba(0, 224, 211, 0.05)', border: '1px dashed rgba(0, 224, 211, 0.2)', borderRadius: '8px', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', color: 'rgb(var(--accent-rgb))', fontWeight: '600', marginBottom: '0.25rem' }}>
                      <Shield size={16} />
                      Strategic Advantage
                    </div>
                    By completing a 25% partial exit today with a premium strategic partner, you de-risk yourself while retaining 75% equity. The partner infuses market-access to scale your revenue 10x!
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>Projection Comparison</h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                      <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Standard Full Exit Today</div>
                        <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.25rem 0' }}>₹ {calculations.fullExitToday} Cr</div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>At flat 12x EBITDA valuation.</span>
                      </div>
                      
                      <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.08)', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                        <div style={{ fontSize: '0.85rem', color: 'rgb(var(--accent-secondary-rgb))', fontWeight: '600' }}>Trans-Venture Journey Wealth</div>
                        <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'rgb(var(--accent-rgb))', margin: '0.25rem 0' }}>₹ {calculations.totalWealth} Cr</div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sum of Year 0 partial + Year 5 exit.</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                        <span>Year 0: Partial De-Risking Exit Cash (25%)</span>
                        <strong style={{ color: 'var(--text-primary)' }}>₹ {calculations.initialCashOut} Cr</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                        <span>Projected Year 5 EBITDA (at {growthRate}% CAGR)</span>
                        <strong style={{ color: 'var(--text-primary)' }}>₹ {calculations.year5Ebitda} Cr / Yr</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                        <span>Year 5 exit value for remaining 75% equity (at 18x multiple)</span>
                        <strong style={{ color: 'var(--text-primary)' }}>₹ {calculations.finalCashOut} Cr</strong>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: '2rem', padding: '1.25rem', background: 'rgba(0, 224, 211, 0.08)', border: '1px solid rgba(0, 224, 211, 0.3)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontStyle: 'italic', fontSize: '0.85rem' }}>Net Wealth Multiplier Effect</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>Create <span className="text-gradient">{calculations.impactFactor}x More Value</span></div>
                    </div>
                    <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }} onClick={() => setActiveTab('contact')}>
                      Execute Strategy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* METHODOLOGY: promoter's journey */}
          <section>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">How We Scale Founders</span>
                <h2 className="section-title">The Strategic Alliance Methodology</h2>
                <p className="section-desc">Our framework takes founders from operational strain to robust enterprise value creation through a meticulous 3-stage collaboration.</p>
              </div>

              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-card glass-card">
                    <div className="timeline-step">Stage 01: Partial Exit (Year 0)</div>
                    <h3>Strategic Alliance & Market Access</h3>
                    <p>Unlock immediate liquidity by selling 25% of your equity to a larger IT provider or strategic alliance partner. This de-risks your personal portfolio while securing robust global distribution, sales networks, and mutual service expansion.</p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-card glass-card">
                    <div className="timeline-step">Stage 02: Scaling (Years 1-4)</div>
                    <h3>10x Business EBITDA Implementation</h3>
                    <p>Integrate our technology enablement suites (Snowflake, SAP, ServiceNow, Databricks) and establish your dedicated Global Capability Center (GCC). Stabilize operations, boost operational margins, and grow EBITDA exponentially.</p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-card glass-card">
                    <div className="timeline-step">Stage 03: Full Exit (Year 5)</div>
                    <h3>Premium Institutional Value Realization</h3>
                    <p>Execute your final, complete exit at scale. With your proven 10x EBITDA growth, you attract top-tier global buyers or prepare for institutional IPO fundraising, exiting at a premium multiple (18x-24x) for absolute value realization.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* SOLUTIONS VIEW */}
      {activeTab === 'services' && (
        <main style={{ flex: 1 }}>
          <section className="hero-section" style={{ padding: '5rem 0 3rem' }}>
            <div className="container text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="hero-tag">Solutions & Pillars</div>
              <h2>Comprehensive Advisory Services to Accelerate Growth</h2>
              <p style={{ marginTop: '1rem' }}>We function as your growth co-founder, handling structural finance, market entry, and technology integration under structured M&A and GCC frameworks.</p>
            </div>
          </section>

          <section style={{ paddingBottom: '6rem' }}>
            <div className="container">
              <div className="services-grid">
                
                <div className="glass-card service-card">
                  <div className="service-icon"><TrendingUp size={24} /></div>
                  <h3>10x Growth Advisory</h3>
                  <p>Scale your B2B enterprise aggressively. We mentor and work side-by-side with promoters to stabilize operations, identify inefficiencies, expand global market access, and execute business growth frameworks that drive 10x EBITDA scaling.</p>
                  <a href="#contact" className="service-link" onClick={() => setActiveTab('contact')}>Request consultation <ChevronRight size={14} /></a>
                </div>

                <div className="glass-card service-card">
                  <div className="service-icon"><Coins size={24} /></div>
                  <h3>Merger & Acquisition (Buyer / Seller)</h3>
                  <p>Full-scope transaction management. For buyers, we identify target IT companies that match synergy profiles. For sellers, we construct premium teasers, source strategic acquirers, negotiate valuations, and design de-risked transaction earn-outs.</p>
                  <a href="#contact" className="service-link" onClick={() => setActiveTab('contact')}>Speak to M&A Specialist <ChevronRight size={14} /></a>
                </div>

                <div className="glass-card service-card">
                  <div className="service-icon"><Globe size={24} /></div>
                  <h3>Global Capability Center (GCC)</h3>
                  <p>Build, operate, and scale dedicated offshore engineering hubs in India. Establish operational excellence hubs, control costs, and capture absolute engineering sovereignty for your parent international technology entity.</p>
                  <a href="#contact" className="service-link" onClick={() => setActiveTab('contact')}>Explore GCC Blueprints <ChevronRight size={14} /></a>
                </div>

                <div className="glass-card service-card">
                  <div className="service-icon"><Shield size={24} /></div>
                  <h3>Fundraising & IPO Advisory</h3>
                  <p>Prepare your corporate capitalization table for capital injection. We construct investor-ready financial models, facilitate access to private equity and venture pools, and formulate roadmap preparation for listing on public exchanges.</p>
                  <a href="#contact" className="service-link" onClick={() => setActiveTab('contact')}>Inquire for Capital <ChevronRight size={14} /></a>
                </div>

              </div>
            </div>
          </section>
        </main>
      )}

      {/* TECHNOLOGY & ECOSYSTEM VIEW */}
      {activeTab === 'tech' && (
        <main style={{ flex: 1 }}>
          <section className="hero-section" style={{ padding: '5rem 0 3rem' }}>
            <div className="container text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="hero-tag">Technology & Integration</div>
              <h2>Ecosystem Enablement for Maximum Scale</h2>
              <p style={{ marginTop: '1rem' }}>We scale digital operations by integrating leading enterprise technologies and building data-driven ecosystem networks for IT partners.</p>
            </div>
          </section>

          <section style={{ padding: '2rem 0 6rem' }}>
            <div className="container">
              {/* Category Filter Tabs */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem', flexWrap: 'wrap' }}>
                <button 
                  className={`btn ${techFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setTechFilter('all')}
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                >
                  All Technologies
                </button>
                <button 
                  className={`btn ${techFilter === 'enterprise' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setTechFilter('enterprise')}
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                >
                  Enterprise SaaS
                </button>
                <button 
                  className={`btn ${techFilter === 'data' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setTechFilter('data')}
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                >
                  Data & Cloud
                </button>
                <button 
                  className={`btn ${techFilter === 'ecosystem' ? 'btn-primary' : 'btn-secondary'}`} 
                  onClick={() => setTechFilter('ecosystem')}
                  style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                >
                  Industry Ecosystems
                </button>
              </div>

              <div className="services-grid">
                {filteredTech.map(tech => {
                  const IconComp = tech.icon;
                  return (
                    <div className="glass-card service-card" key={tech.id} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        {/* Display Scraped Images directly, with fallback to Lucide Icon */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                          <div className="service-icon"><IconComp size={24} /></div>
                          <img 
                            src={`/images/${tech.img}`} 
                            alt={tech.title} 
                            style={{ height: '36px', width: 'auto', objectFit: 'contain', opacity: 0.85, filter: 'grayscale(30%) contrast(110%)' }}
                            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                          />
                        </div>
                        <h3>{tech.title}</h3>
                        <p>{tech.desc}</p>
                      </div>
                      <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Category: {tech.category}</span>
                        <a href="#contact" className="service-link" style={{ fontSize: '0.85rem' }} onClick={() => setActiveTab('contact')}>
                          Deploy <ChevronRight size={12} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* TEAM VIEW */}
      {activeTab === 'team' && (
        <main style={{ flex: 1 }}>
          <section className="hero-section" style={{ padding: '5rem 0 3rem' }}>
            <div className="container text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="hero-tag">Who We Are</div>
              <h2>Mentored by Industry Veterans</h2>
              <p style={{ marginTop: '1rem' }}>Our management team brings more than 150 collective years of corporate leadership, IT delivery, M&A finance, and sovereign cyber-security expertise.</p>
            </div>
          </section>

          <section style={{ paddingBottom: '6rem' }}>
            <div className="container">
              <div className="team-grid">
                {team.map(member => (
                  <div className="glass-card team-card" key={member.id}>
                    <div className="team-avatar-container">
                      <img 
                        src={`/images/${member.avatar}`} 
                        className="team-avatar" 
                        alt={member.name}
                        onError={(e) => {
                          // Fallback to initial
                          (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=091024&textColor=00e0d3`;
                        }}
                      />
                    </div>
                    <h3 className="team-name">{member.name}</h3>
                    <div className="team-role">{member.role}</div>
                    
                    <div style={{ display: 'inline-flex', padding: '0.2rem 0.75rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', borderRadius: '100px', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                      Experience: {member.experience}
                    </div>
                    
                    <p className="team-bio">{member.bio}</p>
                    
                    <button 
                      className="read-more-btn" 
                      style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                      onClick={() => setSelectedMember(member.id)}
                    >
                      View Executive Bio <ChevronRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* CONTACT VIEW */}
      {activeTab === 'contact' && (
        <main style={{ flex: 1 }}>
          <section className="hero-section" style={{ padding: '5rem 0 3rem' }}>
            <div className="container text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="hero-tag">Get in Touch</div>
              <h2>Partner with Us for Lasting Growth</h2>
              <p style={{ marginTop: '1rem' }}>Ready to propel your business to 10x scale? Connect with our strategic advisory board today to explore M&A exit potentials, fundraising or GCC setup.</p>
            </div>
          </section>

          <section style={{ paddingBottom: '6rem' }}>
            <div className="container">
              <div className="contact-wrapper">
                
                {/* Contact details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                  <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>Executive Office</h3>
                    <div className="contact-info-list">
                      <div className="contact-info-item">
                        <div className="contact-info-icon"><MapPin size={20} /></div>
                        <div className="contact-info-text">
                          <h4>Address</h4>
                          <p>Mumbai, Maharashtra, India</p>
                        </div>
                      </div>

                      <div className="contact-info-item">
                        <div className="contact-info-icon"><Phone size={20} /></div>
                        <div className="contact-info-text">
                          <h4>Call Us</h4>
                          <p>+91 77380 81878</p>
                        </div>
                      </div>

                      <div className="contact-info-item">
                        <div className="contact-info-icon"><Mail size={20} /></div>
                        <div className="contact-info-text">
                          <h4>Email Inquiries</h4>
                          <p>alliance@trans-venture.in</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card" style={{ background: 'rgba(0, 224, 211, 0.02)', borderColor: 'rgba(0, 224, 211, 0.1)' }}>
                    <h4 style={{ color: 'rgb(var(--accent-rgb))', marginBottom: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: '600' }}>Advisory Matchmaker</h4>
                    <p style={{ fontSize: '0.85rem' }}>
                      Trans-Venture operates a secure matching network where qualified founders connect with verified strategic buyers under absolute NDA conditions. Your outreach remains completely confidential.
                    </p>
                  </div>
                </div>

                {/* Form */}
                <div className="glass-card">
                  <h3 style={{ marginBottom: '1.5rem' }}>Submit Advisory Inquiry</h3>
                  <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Advisory Inquiry submitted successfully! Our strategic partners will reach out within 24 hours."); }}>
                    <div className="form-group-row">
                      <div className="form-group">
                        <label>Your Name</label>
                        <input type="text" placeholder="e.g. Surya Prakash" required />
                      </div>
                      <div className="form-group">
                        <label>Company Name</label>
                        <input type="text" placeholder="e.g. Trimax IT" required />
                      </div>
                    </div>

                    <div className="form-group-row">
                      <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="e.g. sp@company.com" required />
                      </div>
                      <div className="form-group">
                        <label>Contact Number</label>
                        <input type="tel" placeholder="e.g. +91 99999 99999" required />
                      </div>
                    </div>

                    <div className="form-group-row">
                      <div className="form-group">
                        <label>Current Annual EBITDA</label>
                        <select required>
                          <option value="">Select range...</option>
                          <option value="under5">Below ₹5 Crores</option>
                          <option value="5to15">₹5 Crores - ₹15 Crores</option>
                          <option value="15to30">₹15 Crores - ₹30 Crores</option>
                          <option value="above30">Above ₹30 Crores</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Area of Interest</label>
                        <select required>
                          <option value="">Select strategy...</option>
                          <option value="ma_partial">Strategic Alliance (Partial Exit)</option>
                          <option value="ma_full">Complete M&A Sale (Full Exit)</option>
                          <option value="gcc">Global Capability Center Setup</option>
                          <option value="growth">10x EBITDA Growth Advisory</option>
                          <option value="fundraising">Capital Raising & IPO</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Additional Notes / Details</label>
                      <textarea rows={4} placeholder="Describe your corporate objectives, sector niche, and timing expectations..." required></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                      Submit Secure Inquiry <ArrowRight size={16} />
                    </button>
                  </form>
                </div>

              </div>
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <div className="logo-container" style={{ marginBottom: '1rem' }}>
                <img src="/images/Trans-Venture-8.png" className="logo-img" alt="Footer Logo" />
                <span className="logo-text text-gradient">Trans-Venture</span>
              </div>
              <p>
                Specialized growth enablement marketplace, de-risking and scaling technology companies. We serve as co-founders on the M&A scaling journey to secure founders premium wealth exits.
              </p>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Alliance desk: <a href="mailto:alliance@trans-venture.in" style={{ color: 'rgb(var(--accent-rgb))' }}>alliance@trans-venture.in</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Solutions</h4>
              <ul>
                <li><a href="#services" onClick={() => { setActiveTab('services'); }}>10x Growth Advisory</a></li>
                <li><a href="#services" onClick={() => { setActiveTab('services'); }}>M&A Buyer Advisory</a></li>
                <li><a href="#services" onClick={() => { setActiveTab('services'); }}>M&A Seller Advisory</a></li>
                <li><a href="#services" onClick={() => { setActiveTab('services'); }}>Offshore GCC Setup</a></li>
                <li><a href="#services" onClick={() => { setActiveTab('services'); }}>Fundraising & IPO</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Technology</h4>
              <ul>
                <li><a href="#tech" onClick={() => { setActiveTab('tech'); setTechFilter('enterprise'); }}>SAP & ServiceNow</a></li>
                <li><a href="#tech" onClick={() => { setActiveTab('tech'); setTechFilter('data'); }}>Snowflake & Databricks</a></li>
                <li><a href="#tech" onClick={() => { setActiveTab('tech'); setTechFilter('data'); }}>Cloud Migrations</a></li>
                <li><a href="#tech" onClick={() => { setActiveTab('tech'); setTechFilter('ecosystem'); }}>BFSI & Manufacturing Data</a></li>
                <li><a href="#tech" onClick={() => { setActiveTab('tech'); setTechFilter('ecosystem'); }}>Staff Augmentation</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              &copy; {new Date().getFullYear()} Trans-Venture Advisory Marketplace. All rights reserved.
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)' }}>
              <a href="#privacy">Privacy Agreement</a>
              <a href="#terms">Terms of Service</a>
              <a href="#disclosures">M&A Disclosures</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- EXECUTIVE BIO DETAIL MODAL --- */}
      {selectedMember && (() => {
        const member = team.find(m => m.id === selectedMember);
        if (!member) return null;
        return (
          <div className="intelligence-hub-overlay" style={{ justifyContent: 'center', alignItems: 'center' }} onClick={() => setSelectedMember(null)}>
            <div className="glass-card" style={{ maxWidth: '600px', width: '90%', background: 'var(--bg-secondary)', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setSelectedMember(null)}
                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
              
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgb(var(--accent-rgb))' }}>
                  <img src={`/images/${member.avatar}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={member.name} onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${member.name}&backgroundColor=091024&textColor=00e0d3`; }} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.4rem' }}>{member.name}</h3>
                  <div style={{ color: 'rgb(var(--accent-rgb))', fontWeight: '600', fontSize: '0.9rem', textTransform: 'uppercase', marginTop: '0.25rem' }}>{member.role}</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Experience: {member.experience}</span>
                </div>
              </div>

              <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {member.bio.split('\n\n').map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '1rem' }}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* --- SCAPE & SEO INTELLIGENCE TERMINAL HUB MODAL PANEL --- */}
      {showIntelligenceHub && (
        <div className="intelligence-hub-overlay" onClick={() => setShowIntelligenceHub(false)}>
          <div className="intelligence-hub-panel" onClick={(e) => e.stopPropagation()}>
            
            {/* HUB HEADER */}
            <div className="hub-header">
              <div className="hub-header-title">
                <Database size={22} className="text-gradient" />
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>Scraper & SEO Intelligence Hub</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Real-Time Data Telemetry & Compliance Inspector</span>
                </div>
              </div>
              <button className="hub-close-btn" onClick={() => setShowIntelligenceHub(false)}>
                <X size={24} />
              </button>
            </div>

            {/* HUB TABS */}
            <div className="hub-tabs">
              <button className={`hub-tab-btn ${hubActiveTab === 'dashboard' ? 'active' : ''}`} onClick={() => setHubActiveTab('dashboard')}>
                Overview Audit
              </button>
              <button className={`hub-tab-btn ${hubActiveTab === 'pages' ? 'active' : ''}`} onClick={() => setHubActiveTab('pages')}>
                Page Inspector ({seoAuditStats.totalPages})
              </button>
              <button className={`hub-tab-btn ${hubActiveTab === 'images' ? 'active' : ''}`} onClick={() => setHubActiveTab('images')}>
                Scraped Images ({seoAuditStats.totalImages})
              </button>
              <button className={`hub-tab-btn ${hubActiveTab === 'search' ? 'active' : ''}`} onClick={() => setHubActiveTab('search')}>
                Deep Search
              </button>
            </div>

            {/* HUB SCROLLABLE CONTENT */}
            <div className="hub-content">

              {/* TABS 1: DASHBOARD */}
              {hubActiveTab === 'dashboard' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  
                  {/* Cards overview */}
                  <div className="seo-overview">
                    <div className="seo-card">
                      <div className="seo-card-val text-gradient">{seoAuditStats.totalPages}</div>
                      <div className="seo-card-lbl">Total Pages Scraped</div>
                    </div>
                    <div className="seo-card" style={{ borderColor: seoAuditStats.missingDescriptions > 0 ? 'rgba(245, 158, 11, 0.3)' : 'var(--border-light)' }}>
                      <div className={`seo-card-val ${seoAuditStats.missingDescriptions > 0 ? 'text-gradient-gold' : 'text-gradient'}`}>{seoAuditStats.missingDescriptions}</div>
                      <div className="seo-card-lbl">Missing Meta Descs</div>
                    </div>
                    <div className="seo-card" style={{ borderColor: seoAuditStats.missingAlts > 0 ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-light)' }}>
                      <div className="seo-card-val" style={{ color: seoAuditStats.missingAlts > 0 ? '#ef4444' : 'rgb(var(--accent-rgb))' }}>{seoAuditStats.missingAlts}</div>
                      <div className="seo-card-lbl">Images Lacking Alt SEO</div>
                    </div>
                  </div>

                  {/* Crawled Details */}
                  <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Activity size={18} style={{ color: 'rgb(var(--accent-rgb))' }} />
                      Crawl Telemetry Summary
                    </h4>
                    <table className="audit-table">
                      <tbody>
                        <tr>
                          <td><strong>Target Domain</strong></td>
                          <td><code>trans-venture.in</code> (Original SSL Verified)</td>
                        </tr>
                        <tr>
                          <td><strong>Crawl Engine</strong></td>
                          <td>Python 3 + BeautifulSoup4 Scraper</td>
                        </tr>
                        <tr>
                          <td><strong>Total Characters Scraped</strong></td>
                          <td><code>{seoAuditStats.totalTextCharacters.toLocaleString()}</code> raw text characters</td>
                        </tr>
                        <tr>
                          <td><strong>Saved File Assets</strong></td>
                          <td>29 Markdown documents, 1 master JSON, 77 download images</td>
                        </tr>
                        <tr>
                          <td><strong>Local Storage Path</strong></td>
                          <td><code>/scraped_content/images/</code> & <code>/scraped_content/pages/</code></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Action Recommendations */}
                  <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid rgb(var(--accent-rgb))', background: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Redesign & SEO Strategy Checklist</h4>
                    <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                      Based on our automated scan of their legacy WordPress site, here are critical items we must address during their redesign process to boost organic search presence:
                    </p>
                    <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Fix Meta Descriptions:</strong> {seoAuditStats.missingDescriptions} pages had empty descriptions. We need to write keyword-optimized descriptions (120-160 chars) for each.</li>
                      <li><strong>Insert Image Alts:</strong> {seoAuditStats.missingAlts} of the 77 images lacked alternative texts, damaging accessibility scores. We will hardcode descriptive keywords in the new React frontend.</li>
                      <li><strong>Normalize Page Titles:</strong> Several services used default headers that were too short (under 30 chars). We will configure standard semantic headlines.</li>
                      <li><strong>Eliminate Dead WordPress Assets:</strong> The scraper identified broken links pointing to <code>wk3.themad.in</code>. These will be purged in our unified single-page React app.</li>
                    </ul>
                  </div>

                </div>
              )}

              {/* TABS 2: PAGE INSPECTOR */}
              {hubActiveTab === 'pages' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  
                  <div className="custom-select-wrapper">
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Select Scraped Page to Audit</label>
                    <select 
                      className="custom-select" 
                      value={hubSelectedPageUrl} 
                      onChange={(e) => setHubSelectedPageUrl(e.target.value)}
                    >
                      {Object.keys(scrapedData).map(url => (
                        <option key={url} value={url}>
                          {scrapedData[url].seo.title || url.replace('https://trans-venture.in', '') || 'Home'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {hubSelectedPage && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      
                      {/* SEO Tags Grid */}
                      <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Page Meta Tag Audit</h4>
                        <table className="audit-table">
                          <thead>
                            <tr>
                              <th>Meta Element</th>
                              <th>Scraped Content</th>
                              <th>Audit Score</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><strong>Title Tag</strong></td>
                              <td><code>{hubSelectedPage.seo.title || '[None]'}</code></td>
                              <td>
                                {hubSelectedPage.seo.title ? (
                                  hubSelectedPage.seo.title.length < 30 ? <span style={{ color: '#f59e0b' }}>⚠️ Short ({hubSelectedPage.seo.title.length}c)</span> : <span style={{ color: '#10b981' }}>✅ Strong</span>
                                ) : <span style={{ color: '#ef4444' }}>❌ Missing</span>}
                              </td>
                            </tr>
                            <tr>
                              <td><strong>Description</strong></td>
                              <td><code>{hubSelectedPage.seo.description || '[Empty description detected]'}</code></td>
                              <td>
                                {hubSelectedPage.seo.description ? <span style={{ color: '#10b981' }}>✅ OK</span> : <span style={{ color: '#ef4444' }}>❌ Missing</span>}
                              </td>
                            </tr>
                            <tr>
                              <td><strong>Keywords</strong></td>
                              <td><code>{hubSelectedPage.seo.keywords || '[None]'}</code></td>
                              <td>-</td>
                            </tr>
                            <tr>
                              <td><strong>OG:Title</strong></td>
                              <td><code>{hubSelectedPage.seo.og_title || '[None]'}</code></td>
                              <td>-</td>
                            </tr>
                            <tr>
                              <td><strong>Robots Tag</strong></td>
                              <td><code>{hubSelectedPage.seo.robots || '[None]'}</code></td>
                              <td>-</td>
                            </tr>
                            <tr>
                              <td><strong>Viewport</strong></td>
                              <td><code>{hubSelectedPage.seo.viewport || 'width=device-width, initial-scale=1.0'}</code></td>
                              <td>✅ Responsive Ready</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Extracted Headings & Outline */}
                      <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Text & Headings hierarchy ({hubSelectedPage.content_blocks.length} elements)</h4>
                        <div style={{ maxHeight: '250px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
                          {hubSelectedPage.content_blocks.map((block, idx) => (
                            <div key={idx} style={{ 
                              paddingLeft: block.type.startsWith('h') ? `${(Number(block.type.substring(1)) - 1) * 1}rem` : '1.5rem',
                              borderLeft: block.type.startsWith('h') ? '2px solid rgb(var(--accent-rgb))' : '1px dashed var(--border-light)',
                              fontSize: block.type.startsWith('h') ? '0.95rem' : '0.85rem',
                              color: block.type.startsWith('h') ? 'var(--text-primary)' : 'var(--text-secondary)',
                              fontWeight: block.type.startsWith('h') ? '600' : '400'
                            }}>
                              <span style={{ 
                                fontSize: '0.7rem', 
                                background: 'rgba(255,255,255,0.05)', 
                                padding: '0.1rem 0.3rem', 
                                borderRadius: '3px', 
                                marginRight: '0.5rem',
                                color: 'var(--text-muted)',
                                textTransform: 'uppercase'
                              }}>{block.type}</span>
                              {block.text}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Page Images */}
                      <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Page Images ({hubSelectedPage.images.length})</h4>
                        {hubSelectedPage.images.length === 0 ? (
                          <p style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>No images scraped on this page.</p>
                        ) : (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                            {hubSelectedPage.images.map((img, idx) => {
                              const localFilename = img.local_path ? img.local_path.replace('images\\', '').replace('images/', '') : '';
                              return (
                                <div key={idx} style={{ border: '1px solid var(--border-light)', borderRadius: '6px', overflow: 'hidden', fontSize: '0.75rem', background: 'rgba(255,255,255,0.01)' }}>
                                  <div style={{ height: '70px', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}>
                                    {localFilename ? (
                                      <img 
                                        src={`/images/${localFilename}`} 
                                        alt={img.alt} 
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/120x60/091024/00e0d3?text=BrokenImg'; }}
                                      />
                                    ) : <ImageIcon size={24} style={{ color: 'var(--text-muted)' }} />}
                                  </div>
                                  <div style={{ padding: '0.5rem' }}>
                                    <div style={{ fontWeight: '600', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={img.alt || '[No alt]'}>
                                      Alt: {img.alt || '[MISSING ALT]'}
                                    </div>
                                    <div style={{ color: img.alt ? '#10b981' : '#ef4444', fontWeight: '600', fontSize: '0.65rem', marginTop: '0.25rem' }}>
                                      {img.alt ? '✅ Alt Preset' : '❌ SEO Penalty Warning'}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                </div>
              )}

              {/* TABS 3: SCRAEPD IMAGES */}
              {hubActiveTab === 'images' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <p style={{ fontSize: '0.9rem' }}>
                    Below is the visual catalog of all <strong>77 downloaded image assets</strong>. These have been indexed, renamed with safe filenames, and copied directly into our new React codebase at <code>/public/images/</code> to ensure zero broken links.
                  </p>
                  
                  <div className="image-scraped-grid">
                    {/* Extract unique images from all pages */}
                    {(() => {
                      const uniqueImagesMap = new Map<string, { alt: string; local: string }>();
                      Object.values(scrapedData).forEach(page => {
                        page.images.forEach(img => {
                          if (img.local_path && !img.local_path.startsWith('[')) {
                            const filename = img.local_path.replace('images\\', '').replace('images/', '');
                            uniqueImagesMap.set(filename, {
                              alt: img.alt || 'No Alt Attribute',
                              local: filename
                            });
                          }
                        });
                      });
                      
                      const uniqueImages = Array.from(uniqueImagesMap.values());
                      
                      if (uniqueImages.length === 0) {
                        return <p style={{ gridColumn: '1/-1', fontStyle: 'italic', textAlign: 'center' }}>No local image assets downloaded.</p>;
                      }
                      
                      return uniqueImages.map((img, idx) => (
                        <div className="image-scraped-card" key={idx}>
                          <div className="image-scraped-preview">
                            <img 
                              src={`/images/${img.local}`} 
                              alt={img.alt} 
                              onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/100x60/091024/00e0d3?text=LocalImg'; }}
                            />
                          </div>
                          <div className="image-scraped-info">
                            <div className="image-scraped-alt" title={img.alt}>{img.alt}</div>
                            <div className="image-scraped-size" style={{ fontSize: '0.65rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={img.local}>
                              {img.local}
                            </div>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              )}

              {/* TABS 4: DEEP SEARCH */}
              {hubActiveTab === 'search' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <p style={{ fontSize: '0.9rem' }}>
                    Type a query to run a deep index-search across every single text block, heading, tag, and alt-attribute in the entire scraped database. Perfect for identifying obscure corporate references or specific copy paragraphs from the old website.
                  </p>
                  
                  <div className="form-group" style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      placeholder="Search keywords (e.g. SP Jain, EBITDA, Trimax, Databricks, SEO, mission)..." 
                      value={hubSearchQuery} 
                      onChange={(e) => setHubSearchQuery(e.target.value)}
                      style={{ paddingLeft: '2.5rem' }}
                    />
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: 'var(--text-muted)' }} />
                  </div>

                  {hubSearchQuery && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <h4 style={{ color: 'var(--text-primary)' }}>Search Results ({hubSearchResults.length} matches)</h4>
                      
                      {hubSearchResults.length === 0 ? (
                        <p style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>No matches found in the entire crawled database. Try checking your spelling or searching for generic terms like "IT" or "partners".</p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto' }}>
                          {hubSearchResults.map((res, idx) => (
                            <div key={idx} style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '6px', background: 'rgba(255,255,255,0.01)' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <span style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                                  {res.pageTitle}
                                </span>
                                <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', background: 'rgba(0, 224, 211, 0.1)', color: 'rgb(var(--accent-rgb))', borderRadius: '4px', fontWeight: '600' }}>
                                  {res.matchType}
                                </span>
                              </div>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic', wordBreak: 'break-word' }}>
                                "{res.matchedText}"
                              </p>
                              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem', wordBreak: 'break-all' }}>
                                Found at: {res.pageUrl}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {!hubSearchQuery && (
                    <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.01)', border: '1px dashed var(--border-light)', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                      <Search size={32} />
                      <span>Ready to query. Enter your search term above.</span>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
