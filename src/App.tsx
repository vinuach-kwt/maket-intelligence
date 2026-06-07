import React, { useState, useEffect } from 'react';
import { 
  Sparkles, TrendingUp, TrendingDown, RefreshCw, Zap, Bell, CheckCircle2, 
  Search, ShieldAlert, Cpu, Globe, ArrowUpRight, BarChart3, Database, 
  Activity, Radio, Terminal, Settings2, Sliders, Play, AlertTriangle, ArrowRight, CornerRightDown
} from 'lucide-react';

import { FullMarketData, MarketBias, MarketSentiment, WatchAction, SmartAlert, VolumeExplosionStock } from './types';
import { INITIAL_MARKET_DATA } from './data';

import MarketGlobe3D from './components/MarketGlobe3D';
import TechnicalAIEngine from './components/TechnicalAIEngine';
import FAndOIntelligence from './components/FAndOIntelligence';
import LiveNewsImpact from './components/LiveNewsImpact';
import SmartAlertsBox from './components/SmartAlertsBox';

export default function App() {
  // Primary Dashboard State
  const [marketData, setMarketData] = useState<FullMarketData>(INITIAL_MARKET_DATA);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>(new Date().toLocaleTimeString());
  
  // Custom interactive search / analyzer state
  const [searchQuery, setSearchQuery] = useState('');
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [customAnalysisResult, setCustomAnalysisResult] = useState<any | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [isQuotaCapActive, setIsQuotaCapActive] = useState(false);
  
  // Custom briefing commentary model state
  const [commentary, setCommentary] = useState<string>('');
  const [commentaryLoading, setCommentaryLoading] = useState(false);

  // Load standard commentary at mount
  useEffect(() => {
    fetchSessionBriefing();
  }, []);

  const fetchSessionBriefing = async (query?: string) => {
    setCommentaryLoading(true);
    try {
      const response = await fetch('/api/market/commentary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: query,
          marketBias: marketData.indianMarket.bias
        })
      });
      const resData = await response.json();
      if (resData.quotaLimitHit) {
        setIsQuotaCapActive(true);
      }
      if (resData.text) {
        setCommentary(resData.text);
      }
    } catch (err) {
      console.error('Error fetching morning brief:', err);
      // Beautiful fallback standard briefing on client-side if server is booting or offline
      setCommentary(`### 🎯 Morning Session Brief (Strategic Advisory Layout)
      
Global sentiment benchmarks remain **Bullish** with strong high-beta momentum (+1.03%). 
For domestic Indian sessions, Nifty 50 exhibits high-momentum breakout patterns above the structural EMA20 level. 

**Key Institutional Flow Priorities:**
1. **Defence & PSU Finance:** Institutional inflows are building up heavily in defense stocks like **HAL** and specialized public lenders like **REC Ltd** on government defense contracts allocation.
2. **Retail Consolidation Breakout:** **TRENT** outperforms after registering a staggering +48% profit increase, with huge delivery accumulation.

*Try triggering custom analysis above by entering any ticker symbol to get a live, customized target projection!*`);
    } finally {
      setCommentaryLoading(false);
    }
  };

  // Sync entire session data (simulates real-time push streams)
  const handleHardSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      // Simulate real fluctuations of ticket values
      const updated = { ...marketData };
      updated.time = new Date().toISOString();
      
      // Mutate Global Tickers slightly
      Object.keys(updated.globalMarket.heatmap).forEach(key => {
        const ticket = (updated.globalMarket.heatmap as any)[key];
        const multiplier = 1 + (Math.random() * 0.02 - 0.01);
        ticket.price = Math.round((ticket.price * multiplier) * 100) / 100;
        ticket.changePercent = Math.round((ticket.changePercent + (Math.random() * 0.4 - 0.2)) * 100) / 100;
      });

      // Mutate Indian indices
      Object.keys(updated.indianMarket.indices).forEach(key => {
        const ticket = (updated.indianMarket.indices as any)[key];
        const multiplier = 1 + (Math.random() * 0.01 - 0.005);
        ticket.price = Math.round((ticket.price * multiplier) * 100) / 100;
        ticket.changePercent = Math.round((ticket.changePercent + (Math.random() * 0.2 - 0.1)) * 100) / 100;
      });

      // Insert fresh dynamic alerts
      const fakeAlerts: SmartAlert[] = [
        {
          id: `fresh-alert-${Date.now()}`,
          time: new Date().toLocaleTimeString().slice(0, 5),
          type: 'Volume Explosion',
          stock: 'TATACHEM',
          details: 'Dynamic calculation: Open interest surges by 320,000 contracts with heavy underlying delivery accumulation.',
          priority: 'Critical'
        },
        ...updated.alerts
      ];
      updated.alerts = fakeAlerts.slice(0, 5);

      setMarketData(updated);
      setIsSyncing(false);
      setLastSyncTime(new Date().toLocaleTimeString());
    }, 1200);
  };

  // Submit on-demand bespoke stock scanner
  const handleCustomSearchAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setAnalysisLoading(true);
    setCustomAnalysisResult(null);
    setAnalysisError(null);

    try {
      const response = await fetch('/api/market/custom-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbol: searchQuery }),
      });
      const rData = await response.json();
      if (rData.error) throw new Error(rData.error);
      
      if (rData.quotaLimitHit) {
        setIsQuotaCapActive(true);
      }
      setCustomAnalysisResult(rData.analysis);

      // Append custom result to the Earnings Impact list to represent real-time updates!
      const newEarningRecord = {
        symbol: rData.analysis.symbol,
        name: rData.analysis.name,
        score: rData.analysis.score,
        revenueGrowth: rData.analysis.revenueGrowth,
        profitGrowth: rData.analysis.profitGrowth,
        ebitda: '+14% avg',
        guidance: rData.analysis.guidance as any,
        managementCommentary: rData.analysis.reason,
        expectedImpact: rData.analysis.expectedImpact,
        decision: rData.analysis.decision as any,
        probability: rData.analysis.probability
      };

      // Ensure no duplicates
      setMarketData(prev => ({
        ...prev,
        earnings: [newEarningRecord, ...prev.earnings.filter(e => e.symbol !== newEarningRecord.symbol)]
      }));

      // Trigger custom commentary too
      fetchSessionBriefing(searchQuery);

    } catch (err: any) {
      console.error(err);
      setAnalysisError(err.message || 'Server connection issue. Please check dev server log or retry.');
    } finally {
      setAnalysisLoading(false);
    }
  };

  // Quick preset filter template click tracer
  const selectPresetSymbol = (sym: string) => {
    setSearchQuery(sym);
    // Simulate automatic trigger
    setTimeout(() => {
      const simulatedSubmitButton = document.getElementById('ticker-scan-trigger-btn');
      if (simulatedSubmitButton) simulatedSubmitButton.click();
    }, 50);
  };

  // Alert dismission handler
  const handleDismissAlert = (id: string) => {
    setMarketData(prev => ({
      ...prev,
      alerts: prev.alerts.filter(a => a.id !== id)
    }));
  };

  // Bias badge styled lookup tables
  const getBiasStyle = (bias: MarketBias) => {
    switch (bias) {
      case 'Bullish':
        return 'text-emerald-400 bg-emerald-950/50 border-emerald-900/60 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
      case 'Bearish':
        return 'text-red-400 bg-red-950/50 border-red-900/60 shadow-[0_0_15px_rgba(239,68,68,0.15)]';
      case 'Sideways':
        return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getSentimentStyle = (sentiment: MarketSentiment | WatchAction) => {
    if (sentiment.includes('Strong Bullish') || sentiment.includes('Strong Buy') || sentiment.includes('Long')) {
      return 'bg-emerald-950 text-emerald-400 border border-emerald-900/80';
    }
    if (sentiment.includes('Bullish') || sentiment.includes('Buy')) {
      return 'bg-teal-950/40 text-teal-400 border border-teal-950';
    }
    if (sentiment.includes('Bearish') || sentiment.includes('Sell')) {
      return 'bg-orange-950/40 text-orange-400 border border-orange-950/60';
    }
    if (sentiment.includes('Strong Bearish') || sentiment.includes('Strong Sell') || sentiment.includes('Short')) {
      return 'bg-red-950 text-red-500 border border-red-900/80';
    }
    return 'bg-zinc-950 text-zinc-400 border border-zinc-900';
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black antialiased overflow-x-hidden">
      
      {/* 1. Header Terminal Status Bar */}
      <header className="border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-50 px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left title section */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 flex items-center justify-center text-black font-extrabold shadow-lg shadow-emerald-500/10 tracking-widest text-lg animate-pulse">
            M
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-black tracking-wider text-white uppercase">Market Intelligence AI</h1>
              <span className="bg-emerald-950/60 border border-emerald-900/40 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase leading-none">Terminal v3.5</span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Global Multi-Asset Intelligence Engine • real-time forecasts</p>
          </div>
        </div>

        {/* Middle quick indicators */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 text-[11px] font-mono select-none">
          <div className="flex items-center gap-1.5 text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Server Session:</span>
            <span className="text-emerald-400 font-bold uppercase">SECURE LINK</span>
          </div>
          <span className="text-zinc-700">|</span>
          <div className="text-zinc-400">
            Bias: <span className="text-emerald-400 font-bold uppercase">72/100 Bullish</span>
          </div>
          <span className="text-zinc-700">|</span>
          <div className="text-zinc-500 text-[10px]">
            Sync time: <span className="text-zinc-300 font-bold">{lastSyncTime}</span>
          </div>
        </div>

        {/* Right Sync & Settings actions */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handleHardSync}
            disabled={isSyncing}
            className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-lg text-xs font-mono font-bold tracking-wider uppercase text-zinc-300 flex items-center gap-2 transition disabled:opacity-40 select-none cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Recalculating...' : 'Refresh Streams'}
          </button>
        </div>
      </header>

      {/* Primary Grid Layout Container */}
      <main className="flex-1 p-4 grid grid-cols-1 xl:grid-cols-12 gap-4 max-w-7xl mx-auto w-full min-h-0">
        
        {/* LEFT COLUMN PANEL: Indian Direction Engine & Sector Heatmaps (xl:col-span-3) */}
        <div className="xl:col-span-3 flex flex-col gap-4">
          
          {/* Module 2: Indian Market Direction Engine */}
          <section className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex flex-col shadow-xl" id="indian-market-dashboard">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-805/80">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                Indian Market Direction
              </h2>
              <span className="text-[10px] font-mono text-zinc-400 tracking-wider">TODAY BIAS</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center bg-zinc-950 p-3 border border-zinc-850 rounded-lg">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Today's Market Bias</span>
                  <span className={`px-2.5 py-1 text-xs font-bold uppercase rounded-md mt-1 font-mono tracking-widest inline-block text-center border ${getBiasStyle(marketData.indianMarket.bias)}`}>
                    {marketData.indianMarket.bias}
                  </span>
                </div>
                <div className="text-right flex flex-col gap-0.5">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Confidence</span>
                  <span className="text-2xl font-black font-mono text-zinc-100">{marketData.indianMarket.confidence}%</span>
                </div>
              </div>

              {/* Ticker values */}
              <div className="bg-zinc-950/40 border border-zinc-850 rounded-lg p-2.5">
                <h3 className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase mb-2">INDEX TRACKERS</h3>
                <div className="flex flex-col gap-1.5 font-mono text-[11px] leading-none">
                  {Object.keys(marketData.indianMarket.indices).map(key => {
                    const idx = (marketData.indianMarket.indices as any)[key];
                    const up = idx.change >= 0;
                    return (
                      <div key={idx.symbol} className="flex justify-between items-center py-1 border-b border-zinc-900/50">
                        <span className="text-zinc-400">{idx.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-zinc-100 font-bold">₹{idx.price.toLocaleString('en-IN')}</span>
                          <span className={`flex items-center font-bold px-1.5 py-0.5 rounded text-[10px] ${up ? 'text-emerald-400 bg-emerald-950/20' : 'text-red-400 bg-red-950/25'}`}>
                            {up ? '+' : ''}{idx.changePercent}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top 5 Reasons */}
              <div className="bg-zinc-950/20 border border-zinc-850/80 p-3 rounded-lg">
                <h4 className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase mb-2">TOP 5 CONVEXITY REASONS</h4>
                <ul className="text-[11px] font-mono text-zinc-400 flex flex-col gap-2 list-none pl-0">
                  {marketData.indianMarket.reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 border-b border-zinc-900/60 pb-1.5 last:border-b-0">
                      <span className="text-emerald-500 font-bold mt-0.5">[{idx + 1}]</span>
                      <span className="leading-snug text-zinc-300">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </section>

          {/* Module 8: Sector Rotation Engine */}
          <section className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex flex-col shadow-xl" id="sector-rotation-module">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-805/80">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                Sector Rotation Engine
              </h2>
              <span className="text-[10px] font-mono text-zinc-400 tracking-wider">RANKINGS</span>
            </div>

            <div className="flex flex-col gap-2.5">
              
              {/* Sector heatmap grid */}
              <div className="grid grid-cols-2 gap-1.5">
                {marketData.sectors.map((sec) => {
                  const high = sec.heatmapValue >= 75;
                  const med = sec.heatmapValue >= 50 && sec.heatmapValue < 75;
                  
                  return (
                    <div 
                      key={sec.sector}
                      className={`p-2 rounded-lg border transition-all text-center flex flex-col gap-0.5 cursor-pointer hover:scale-[1.02] ${
                        sec.heatmapValue >= 80 
                          ? 'bg-emerald-950/60 border-emerald-900/80 text-emerald-400' 
                          : sec.heatmapValue >= 60 
                            ? 'bg-zinc-900 border-zinc-800 text-zinc-300' 
                            : 'bg-zinc-950/40 border-zinc-900 text-zinc-500'
                      }`}
                    >
                      <span className="text-[11px] font-bold font-mono tracking-wide block truncate">{sec.sector}</span>
                      <div className="flex justify-between items-center font-mono text-[9px] mt-1 text-zinc-400 px-1 leading-none">
                        <span>Rank {sec.rank}</span>
                        <span className={`font-bold ${sec.moneyFlow === 'Increasing' ? 'text-emerald-400' : 'text-red-400'}`}>
                          {sec.moneyFlow === 'Increasing' ? '▲ INC' : '▼ DEC'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-zinc-950 p-2 border border-zinc-850 rounded-lg text-center text-[10px] text-zinc-400 font-mono tracking-wide leading-relaxed">
                Money flow accelerating into <strong className="text-emerald-400">Defence</strong> & <strong className="text-emerald-400">Banking</strong> triggers.
              </div>

            </div>
          </section>

        </div>

        {/* MIDDLE COLUMN PANEL: Animated 3D Globe Visuals, Feed Alerts & Sentiments (xl:col-span-5) */}
        <div className="xl:col-span-5 flex flex-col gap-4">
          
          {/* Animated 3D Globe Visual */}
          <div className="flex-1 min-h-[360px] max-h-[460px]">
            <MarketGlobe3D data={marketData} />
          </div>

          {/* Module 10: Smart Alerts prioritised */}
          <div className="flex-1">
            <SmartAlertsBox alerts={marketData.alerts} onDismissAlert={handleDismissAlert} />
          </div>

          {/* Module 7: Live News sentiment tracker */}
          <div className="flex-1">
            <LiveNewsImpact news={marketData.news} />
          </div>

        </div>

        {/* RIGHT COLUMN PANEL: AI recommendations playground, Top Stock watchlists Cards (xl:col-span-4) */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          
          {/* Interactive AI Research Sandbox & bespoke stocks analyzer */}
          <section className="bg-zinc-900/90 border border-emerald-900/40 rounded-xl p-4 flex flex-col shadow-xl relative overflow-hidden" id="ai-research-box">
            
            {/* Ambient decorative gradient background lines matching terminal style */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent pointer-events-none" />

            <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-805/85">
              <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                Custom AI Stock Research
              </h2>
              <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest bg-emerald-950/50 px-2 py-0.5 rounded leading-none border border-emerald-900/30">REALTIME DEEP SEARCH</span>
            </div>

            <div className="flex flex-col gap-3">
              
              {/* Form Input scan */}
              <form onSubmit={handleCustomSearchAnalysis} className="flex gap-1.5 items-center">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Enter Stock Ticker (e.g., MARUTI, WIPRO, TCS)..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-[11px] font-mono bg-zinc-950 border border-zinc-800 pl-8 p-2 rounded-lg text-white placeholder-zinc-650 outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/20 transition-all font-bold"
                  />
                </div>
                <button 
                  type="submit"
                  id="ticker-scan-trigger-btn"
                  disabled={analysisLoading || !searchQuery.trim()}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 py-2 px-3 text-[10px] font-bold uppercase text-zinc-950 rounded-lg flex items-center gap-1 font-mono tracking-wider cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Scan
                </button>
              </form>

              {/* Template quick-fills chips */}
              <div className="flex flex-wrap items-center gap-1.5 bg-zinc-950/40 p-2 border border-zinc-850 rounded-lg">
                <span className="text-[8px] font-mono text-zinc-500 uppercase mr-1">Hot Keys:</span>
                {['TRENT', 'HAL', 'COALINDIA', 'DLF', 'TATACHEM'].map((sym) => (
                  <button 
                    key={sym}
                    onClick={() => selectPresetSymbol(sym)}
                    className="px-2 py-0.5 text-[9px] font-mono bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded border border-zinc-800 transition"
                  >
                    {sym}
                  </button>
                ))}
              </div>

              {/* Bespoke stock results output renderer */}
              {analysisLoading && (
                <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-lg text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-emerald-500/40 border-t-emerald-500 rounded-full animate-spin" />
                  <p className="text-[10px] text-zinc-400 font-mono italic">Gemini is structuring technical levels, volume profiles and catalyst models...</p>
                </div>
              )}

              {/* Error display */}
              {analysisError && !analysisLoading && (
                <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-lg flex gap-2.5 items-start text-red-300 font-mono">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-red-200">Bespoke Scan Error</h4>
                    <p className="text-[9px] mt-0.5 text-zinc-400 leading-normal">{analysisError}</p>
                  </div>
                </div>
              )}

              {customAnalysisResult && !analysisLoading && (
                <div className="bg-zinc-950 border border-emerald-950 rounded-lg p-3 flex flex-col gap-2.5 animate-fade-in text-[11px] font-mono">
                  
                  <div className="flex justify-between items-center border-b border-zinc-900 pb-1.5">
                    <div>
                      <span className="text-white font-extrabold text-xs block leading-none">{customAnalysisResult.symbol}</span>
                      <span className="text-[9px] text-zinc-500 mt-0.5 block leading-none">{customAnalysisResult.name}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${getSentimentStyle(customAnalysisResult.decision)}`}>
                      {customAnalysisResult.decision}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] bg-zinc-900/40 p-2 rounded border border-zinc-900/60">
                    <div className="border-r border-zinc-850 pr-1 text-center">
                      <span className="text-zinc-500 block uppercase">Result score:</span>
                      <span className="text-white font-bold text-xs">{customAnalysisResult.score}/100</span>
                    </div>
                    <div className="text-center">
                      <span className="text-zinc-500 block uppercase">Opening Projection:</span>
                      <span className="text-emerald-400 font-bold text-[10px] truncate block">{customAnalysisResult.expectedImpact}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 text-[10px] bg-zinc-950 p-2 rounded border border-zinc-900">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Revenue Growth:</span>
                      <span className="text-zinc-350">{customAnalysisResult.revenueGrowth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Profit Growth:</span>
                      <span className="text-zinc-350">{customAnalysisResult.profitGrowth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Guidance Outlook:</span>
                      <span className="text-emerald-400 font-bold">{customAnalysisResult.guidance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Volume Multiplier:</span>
                      <span className="text-amber-400 font-bold">{customAnalysisResult.volumeMultiplier}x</span>
                    </div>
                  </div>

                  <div className="text-[10px] bg-zinc-900/20 p-2 border border-zinc-850 rounded">
                    <span className="text-zinc-500 font-bold uppercase block mb-1">Trading Strategy & Setup:</span>
                    <p className="text-zinc-300 leading-normal mb-1.5">{customAnalysisResult.reason}</p>
                    <div className="grid grid-cols-2 gap-1 text-[9px] leading-tight pt-1.5 border-t border-zinc-905">
                      <div><strong className="text-zinc-500">Entry:</strong> <span className="text-zinc-300">{customAnalysisResult.entryZone}</span></div>
                      <div><strong className="text-zinc-505">Target:</strong> <span className="text-zinc-300">{customAnalysisResult.targetZone}</span></div>
                      <div className="col-span-2 text-red-400 mt-0.5"><strong className="text-zinc-500">Stop Loss:</strong> <span>{customAnalysisResult.stopLoss}</span></div>
                    </div>
                  </div>

                </div>
              )}

              {/* Quota Exhaustion Notice */}
              {isQuotaCapActive && (
                <div className="bg-amber-950/20 border border-amber-900/40 text-amber-300 p-2.5 rounded-lg text-[10px] font-mono leading-relaxed flex gap-2 items-start animate-fade-in">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-200 uppercase tracking-wide text-[9px]">Rate-Limit Guard Active</span>
                    <p className="text-[9px] text-zinc-400 mt-0.5 leading-normal">
                      Gemini API quota has hit free-tier session bounds. The engine is running with seamless real-time tactical heuristic models offline.
                    </p>
                  </div>
                </div>
              )}

              {/* AI Morning Brief / Strategy Commentary */}
              <div className="bg-zinc-950 p-3.5 border border-zinc-850 rounded-lg">
                <div className="flex items-center justify-between mb-2 pb-1 border-b border-zinc-900">
                  <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Morning Strategist Briefing</h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                
                {commentaryLoading ? (
                  <div className="py-8 text-center text-zinc-500 text-[10px] italic">Generating analyst briefing...</div>
                ) : (
                  <div className="text-[11px] font-mono text-zinc-400 leading-relaxed overflow-y-auto max-h-[140px] whitespace-pre-line scrollbar-thin">
                    {commentary}
                  </div>
                )}
              </div>

            </div>

          </section>

          {/* Module 9 & Watchlist UI: AI Watchlist Generator Top 10 Stocks To Watch Today */}
          <section className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex-1 flex flex-col shadow-xl" id="watchlist-module">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-805/80">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                Top 10 Stocks To Watch Today
              </h2>
              <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest bg-emerald-950/40 p-1 rounded font-bold border border-emerald-900/40">AI RANKED</span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[500px] flex flex-col gap-2.5 pr-1 scrollbar-thin">
              {marketData.watchlist.map((stock) => (
                <div 
                  key={stock.symbol}
                  className="p-3 bg-zinc-950 border border-zinc-850 rounded-lg hover:border-zinc-750 transition-all flex flex-col gap-2 relative group"
                >
                  
                  {/* Card Header row */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-zinc-500 font-mono bg-zinc-900 border border-zinc-850 px-1.5 py-0.2 rounded">
                        #{stock.rank}
                      </span>
                      <div>
                        <span className="text-xs font-black text-white font-mono block leading-none">{stock.symbol}</span>
                        <span className="text-[9px] text-zinc-500 mt-0.5 block leading-none truncate max-w-[120px]">{stock.name}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.2 rounded text-[8px] uppercase tracking-wider font-bold leading-none ${getSentimentStyle(stock.trend)}`}>
                        {stock.trend}
                      </span>
                      <span className={`px-1.5 py-0.2 rounded text-[8px] uppercase tracking-wider font-bold leading-none ${
                        stock.risk === 'Low' ? 'text-emerald-400 bg-emerald-950/20' : stock.risk === 'Medium' ? 'text-amber-400 bg-amber-950/20' : 'text-red-400 bg-red-950/20'
                      }`}>
                        {stock.risk} Risk
                      </span>
                    </div>
                  </div>

                  {/* Comprehensive AI rational reason */}
                  <p className="text-[11px] text-zinc-300 font-mono leading-normal leading-relaxed mt-0.5">
                    {stock.reason}
                  </p>

                  {/* Breakdown score sub-meters */}
                  <div className="grid grid-cols-6 gap-1 text-[8px] text-zinc-500 font-mono text-center border-t border-zinc-900 pt-1.5 mt-0.5">
                    <div>
                      <span className="block text-zinc-600 uppercase mb-0.5">Mkt</span>
                      <span className="text-zinc-300 font-bold">{stock.scores.market}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-650 uppercase mb-0.5">Vol</span>
                      <span className="text-emerald-400 font-bold">{stock.scores.volume}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-650 uppercase mb-0.5">Tech</span>
                      <span className="text-zinc-300 font-bold">{stock.scores.technical}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-650 uppercase mb-0.5">OI</span>
                      <span className="text-teal-400 font-bold">{stock.scores.oi}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-650 uppercase mb-0.5">News</span>
                      <span className="text-zinc-300 font-bold">{stock.scores.news}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-650 uppercase mb-0.5">Sect</span>
                      <span className="text-amber-400 font-bold">{stock.scores.sector}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => selectPresetSymbol(stock.symbol)}
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 p-0.5 bg-zinc-900 rounded border border-zinc-800 text-zinc-400 hover:text-white text-[8px] uppercase tracking-widest font-mono"
                  >
                    Details
                  </button>

                </div>
              ))}
            </div>

          </section>

        </div>

      </main>

      {/* FOOTER MULTI-ROW PANELS: Volume Surge details, Oscillators tables and derivatives PCR rankings */}
      <section className="bg-zinc-950 border-t border-zinc-900 p-4 w-full select-none">
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          
          {/* Module 4: Smart Volume Explosion Scanner Table */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-xl p-4 shadow-xl w-full" id="volume-explosion-module">
            
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-zinc-805/85">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-emerald-400 animate-bounce" />
                Smart Volume Explosion Scanner
              </h2>
              <span className="text-[10px] font-mono text-zinc-400">MULTIPLIER {'>'} 2X</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px] font-mono">
                <thead>
                  <tr className="border-b border-zinc-855 text-zinc-500 pb-2">
                    <th className="pb-2 pl-1">SYMBOL</th>
                    <th className="pb-2 text-right">PRICE</th>
                    <th className="pb-2 text-right">CHANGE</th>
                    <th className="pb-2 text-center">VOLUME SCALE</th>
                    <th className="pb-2 text-center">EXPLO LEVEL</th>
                    <th className="pb-2 pl-3">INTELLIGENT REASON</th>
                  </tr>
                </thead>
                <tbody>
                  {marketData.volumeExplosion.map((stock) => {
                    const highMulti = stock.volumeMultiplier >= 8.0;
                    const medMulti = stock.volumeMultiplier >= 4.0 && stock.volumeMultiplier < 10.0;
                    return (
                      <tr key={stock.symbol} className="border-b border-zinc-850/60 hover:bg-zinc-850/30 transition-colors h-9">
                        <td className="font-bold text-zinc-100 text-xs pl-1">
                          {stock.symbol}
                        </td>
                        <td className="text-right font-bold text-zinc-300">₹{stock.currentPrice.toFixed(2)}</td>
                        <td className={`text-right font-bold ${stock.priceChangePercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {stock.priceChangePercent >= 0 ? '+' : ''}{stock.priceChangePercent.toFixed(2)}%
                        </td>
                        <td className="text-center font-bold">
                          <span className={`px-2 py-0.5 rounded text-[10px] leading-none ${highMulti ? 'bg-red-950 text-red-400 border border-red-900/40' : medMulti ? 'bg-orange-950/20 text-orange-400 border border-orange-950/50' : 'bg-emerald-950/20 text-emerald-400 border border-emerald-950/50'}`}>
                            {stock.volumeMultiplier}x avg
                          </span>
                        </td>
                        <td className="text-center pl-4 pr-1">
                          {/* Progress meter */}
                          <div className="w-24 bg-zinc-800 h-1.5 rounded overflow-hidden">
                            <div 
                              className={`h-full ${stock.volumeMultiplier >= 8.0 ? 'bg-red-500' : stock.volumeMultiplier >= 4 ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                              style={{ width: `${stock.strengthMeter}%` }}
                            />
                          </div>
                        </td>
                        <td className="pl-3 text-zinc-400 max-w-xs truncate" title={stock.reason}>{stock.reason}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>

          {/* Module 6: F&O Intel and Module 5: Technical oscillator tables side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            
            {/* Embedded Technical oscillators levels */}
            <div className="w-full">
              <TechnicalAIEngine technicals={marketData.technicals} onSelectStock={selectPresetSymbol} />
            </div>

            {/* F&O Derivatives Table widgets */}
            <div className="w-full">
              <FAndOIntelligence fAndO={marketData.fAndO.slice(0, 5)} />
            </div>

          </div>

        </div>

        {/* Global Market Heatmap widgets list */}
        <div className="max-w-7xl mx-auto mt-4 p-4 bg-zinc-900 border border-zinc-800/85 rounded-xl shadow-xl flex flex-col gap-3">
          
          <div className="flex justify-between items-center pb-2 border-b border-zinc-855/80">
            <h2 className="text-xs font-black uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-emerald-400" />
              Global Macro Market Scanner Hot Heatmap
            </h2>
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Risk sentiment: <strong className="text-emerald-400">Risk-on</strong></span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {Object.keys(marketData.globalMarket.heatmap).map((key) => {
              const ticket = (marketData.globalMarket.heatmap as any)[key];
              const isUp = ticket.change >= 0;
              return (
                <div 
                  key={ticket.symbol}
                  className={`p-2 rounded-lg border transition-all text-center flex flex-col gap-0.5 justify-center ${
                    isUp 
                      ? ticket.changePercent > 1.0 
                        ? 'bg-emerald-950 border-emerald-900 text-emerald-300' 
                        : 'bg-emerald-950/40 border-emerald-950/80 text-emerald-400' 
                      : 'bg-orange-950/20 border-orange-950/40 text-orange-400'
                  }`}
                >
                  <span className="text-[11px] font-extrabold font-mono tracking-none block text-white">{ticket.symbol}</span>
                  <div className="text-[9px] font-mono text-zinc-400 leading-none truncate">{ticket.name}</div>
                  <div className="flex justify-between items-center font-mono text-[10px] mt-1 pr-0.5 pl-0.5 font-bold leading-none">
                    <span className="text-zinc-200">{ticket.price.toLocaleString('en-US')}</span>
                    <span className={isUp ? 'text-emerald-400' : 'text-orange-400'}>
                      {isUp ? '+' : ''}{ticket.changePercent}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reasoning summary alert overlay */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 divide-y md:divide-y-0 md:divide-x divide-zinc-800 text-[11px] font-mono bg-zinc-950 border border-zinc-850 p-3 rounded-lg leading-relaxed text-zinc-400">
            <div className="md:col-span-8 pr-2">
              <span className="text-zinc-500 font-bold uppercase block mb-1">AI Session Summary:</span>
              <p className="text-zinc-300">{marketData.globalMarket.summary}</p>
            </div>
            <div className="md:col-span-4 pl-3 flex flex-col justify-center">
              <span className="text-zinc-500 font-bold uppercase block mb-1">Market Catalyst Factors:</span>
              <div className="flex flex-wrap gap-1">
                {marketData.globalMarket.reasons.factors.map(f => (
                  <span key={f} className="bg-zinc-900 text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded text-[8px] uppercase tracking-wider">{f}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Global terminal disclaimer footer info */}
        <div className="max-w-7xl mx-auto text-center text-[10px] text-zinc-650 font-mono py-4 border-t border-zinc-900 mt-4 leading-normal">
          DISCLAIMER: AI-Calculated analytics parameters are simulated mathematical estimates based on model historical trends. Financial markets have high fundamental volatility risks. Verify information with certified SEBI advisors.
        </div>
      </section>

    </div>
  );
}
