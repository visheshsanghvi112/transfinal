"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Sparkles, AlertCircle, TrendingUp, Cpu, Shield, Globe } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { SpotlightCard } from './SpotlightCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface LoadingStep {
  text: string;
  progress: number;
}

const loadingSteps: LoadingStep[] = [
  { text: '📡 Establishing secure digital sandbox connection...', progress: 20 },
  { text: '🧠 Parsing technical architectures & SAP/Snowflake integrations...', progress: 40 },
  { text: '💰 Simulating international exit multiples & market demand...', progress: 60 },
  { text: '📊 Reconciling regulatory protocols & Indian GCC efficiency matrices...', progress: 80 },
  { text: '✨ Synthesizing final M&A advisor growth score & advice...', progress: 100 }
];

export default function PitchEvaluator() {
  const [pitch, setPitch] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  // Real-time keyword analysis for Recharts
  const analyzePitchMetrics = (text: string) => {
    const t = text.toLowerCase();
    let techMoat = 5;
    let tamScale = 5;
    let exitReadiness = 5;
    let capitalSynergy = 5;
    let gccEfficiency = 5;

    // Tech Moat
    if (t.includes('ai') || t.includes('intelligence') || t.includes('machine learning')) techMoat += 3;
    if (t.includes('blockchain') || t.includes('crypto') || t.includes('decentralized')) techMoat += 2;
    if (t.includes('saas') || t.includes('platform') || t.includes('proprietary')) techMoat += 2;
    if (t.includes('custom') || t.includes('consulting')) techMoat -= 1;

    // TAM Scale
    if (t.includes('global') || t.includes('world') || t.includes('scale') || t.includes('cross-border')) tamScale += 3;
    if (t.includes('enterprise') || t.includes('b2b') || t.includes('saas')) tamScale += 2;
    if (t.includes('local') || t.includes('retail') || t.includes('small')) tamScale -= 2;

    // Exit Readiness
    if (t.includes('revenue') || t.includes('profitable') || t.includes('ebitda') || t.includes('scale')) exitReadiness += 3;
    if (t.includes('m&a') || t.includes('exit') || t.includes('acquire')) exitReadiness += 2;

    // Capital Synergy
    if (t.includes('funding') || t.includes('raise') || t.includes('investor') || t.includes('capital')) capitalSynergy += 3;
    if (t.includes('synergy') || t.includes('partner') || t.includes('alliance')) capitalSynergy += 1;

    // GCC Efficiency
    if (t.includes('gcc') || t.includes('offshore') || t.includes('india') || t.includes('talent')) gccEfficiency += 4;
    if (t.includes('remote') || t.includes('hybrid') || t.includes('scale')) gccEfficiency += 1;

    const clamp = (val: number) => Math.max(3, Math.min(10, val));
    return [
      { subject: 'Tech Moat', value: clamp(techMoat), fullMark: 10 },
      { subject: 'TAM Scale', value: clamp(tamScale), fullMark: 10 },
      { subject: 'Exit Readiness', value: clamp(exitReadiness), fullMark: 10 },
      { subject: 'Capital Synergy', value: clamp(capitalSynergy), fullMark: 10 },
      { subject: 'GCC Efficiency', value: clamp(gccEfficiency), fullMark: 10 },
    ];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitch.trim()) return;

    setLoading(true);
    setLoadingStep(0);
    setError(null);
    setFeedback(null);

    // Dynamic metrics calculated immediately
    const computedMetrics = analyzePitchMetrics(pitch);
    setChartData(computedMetrics);

    // Simulate elite console progress logger
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);

    try {
      const response = await fetch('/api/pitch-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitch }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Something went wrong');
      
      // Delay response slightly to guarantee beautiful visual simulation sequence
      setTimeout(() => {
        setFeedback(data.feedback);
        setLoading(false);
        clearInterval(interval);
      }, 5500);

    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      clearInterval(interval);
    }
  };

  return (
    <section id="pitch-ai" className="py-24 bg-[#030712] text-white overflow-hidden relative cyber-grid">
      {/* Glowing backdrop elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8b5cf6]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-secondary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/10 text-[#00e0d3] border border-[#8b5cf6]/20 text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            <Sparkles className="h-4 w-4 text-[#00e0d3] animate-pulse" />
            AI Growth Readiness Analyst
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 font-display tracking-tight text-white uppercase">
            Validate Your <span className="text-gradient-neon">Growth Strategy</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto font-medium">
            Submit your elevator pitch or M&A strategy. Our automated intelligence engine will parse your model against international capital flows, scaling capabilities, and GCC feasibility.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Pitch Input */}
          <div className="lg:col-span-7">
            <SpotlightCard className="cyber-glow-hover" glowColor="rgba(0, 224, 211, 0.12)">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-xs font-black uppercase tracking-widest text-[#00e0d3]">
                      Strategic Business Description
                    </label>
                    <span className="text-[10px] text-slate-500 font-bold">Recommended: 100 - 300 words</span>
                  </div>
                  <textarea
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="Describe your tech business model, revenue scale, core technology stack (e.g. SAP/Snowflake/AI), global clients, and if you seek M&A advisory or offshore GCC setup support..."
                    className="w-full bg-slate-950/80 border border-white/5 rounded-2xl p-5 text-white placeholder:text-slate-600 focus:outline-none focus:border-[#8b5cf6] min-h-[220px] transition-all text-sm leading-relaxed"
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !pitch.trim()}
                  className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#00e0d3] disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 hover:scale-[1.01] group relative overflow-hidden shadow-2xl shadow-accent-secondary/10 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin text-white" />
                      Virtual Analyst Processing...
                    </>
                  ) : (
                    <>
                      Run Deal Room Simulation
                      <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* simulated visual progress logger */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8 border-t border-white/5 pt-6 space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">System Telemetry Log</span>
                      <span className="text-[10px] font-black text-[#00e0d3] tracking-widest">{loadingSteps[loadingStep].progress}% Complete</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#00e0d3]"
                        initial={{ width: '0%' }}
                        animate={{ width: `${loadingSteps[loadingStep].progress}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>

                    <div className="bg-black/40 rounded-xl p-4 border border-white/5 font-mono text-[11px] leading-relaxed text-[#00e0d3] space-y-2 h-[80px] flex items-center">
                      <span className="animate-pulse mr-2">❯</span>
                      <span>{loadingSteps[loadingStep].text}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-start gap-3"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </div>

          {/* Right Panel: Advanced Live Results & Recharts */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {feedback ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Radar Chart Spotlight Card */}
                  <SpotlightCard className="cyber-glow-hover" glowColor="rgba(139, 92, 246, 0.12)">
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#8b5cf6] mb-6 flex items-center gap-2">
                      <TrendingUp size={14} className="text-[#8b5cf6]" />
                      Strategic Index Footprint
                    </h3>
                    
                    <div className="w-full h-[220px] flex justify-center items-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                          <PolarGrid stroke="rgba(255,255,255,0.05)" />
                          <PolarAngleAxis 
                            dataKey="subject" 
                            stroke="rgba(255,255,255,0.6)" 
                            fontSize={10} 
                            fontWeight="bold"
                          />
                          <PolarRadiusAxis 
                            angle={30} 
                            domain={[0, 10]} 
                            stroke="rgba(255,255,255,0.2)"
                            fontSize={8}
                          />
                          <Radar 
                            name="Synergy Vector" 
                            dataKey="value" 
                            stroke="#00e0d3" 
                            fill="#8b5cf6" 
                            fillOpacity={0.35} 
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </SpotlightCard>

                  {/* Advisor Detailed Text */}
                  <SpotlightCard className="cyber-glow-hover" glowColor="rgba(0, 224, 211, 0.1)">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-full bg-[#00e0d3]/10 flex items-center justify-center text-[#00e0d3]">
                        <Sparkles size={16} />
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-[#00e0d3]">Virtual Partner Synthesis</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Trans-Venture Boardroom Advisory</p>
                      </div>
                    </div>
                    
                    <div className="prose prose-invert prose-sm max-w-none text-slate-300 font-medium leading-relaxed space-y-4">
                      <ReactMarkdown>{feedback}</ReactMarkdown>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[rgba(15,23,42,0.3)] border border-white/5 rounded-[32px] p-12 text-center h-[450px] flex flex-col justify-center items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#8b5cf6] mb-6 animate-pulse">
                    <Cpu size={28} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white">Simulation Awaiting Input</h3>
                  <p className="text-slate-500 text-xs font-medium max-w-xs leading-relaxed">
                    Once you submit your business description on the left, the interactive SVG radar telemetry and boardroom synthesis will generate here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
