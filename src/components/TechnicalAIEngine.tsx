import React, { useState } from 'react';
import { Cpu, TrendingUp, TrendingDown, ShieldCheck, Activity, Target, Zap, ChevronRight } from 'lucide-react';
import { TechnicalAnalysis, RiskLevel } from '../types';

interface TechnicalAIEngineProps {
  technicals: TechnicalAnalysis[];
  onSelectStock?: (symbol: string) => void;
}

export default function TechnicalAIEngine({ technicals, onSelectStock }: TechnicalAIEngineProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = technicals[selectedIdx] || technicals[0];

  if (!current) return <div className="text-zinc-500 font-mono text-center p-4">No technical indexes loaded.</div>;

  const getTrendColor = (trend: string) => {
    if (trend === 'Bullish') return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/30';
    if (trend === 'Bearish') return 'text-red-400 bg-red-950/40 border-red-900/30';
    return 'text-zinc-400 bg-zinc-900 border-zinc-800';
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low': return 'text-emerald-400 border-emerald-900/30 bg-emerald-950/25';
      case 'Medium': return 'text-amber-400 border-amber-900/30 bg-amber-950/25';
      case 'High': return 'text-red-400 border-red-900/30 bg-red-950/25';
    }
  };

  const getRSIColor = (rsi: number) => {
    if (rsi > 70) return 'text-red-400 bg-red-950/20'; // overbought
    if (rsi < 30) return 'text-emerald-400 bg-emerald-950/20'; // oversold
    return 'text-zinc-300';
  };

  return (
    <div className="flex flex-col bg-zinc-900/90 border border-zinc-800/80 rounded-xl overflow-hidden p-4 flex-1 shadow-xl" id="technical-ai-module">
      
      {/* Title block */}
      <div className="flex justify-between items-center mb-4 border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100">Technical AI Intelligence Engine</h2>
            <p className="text-[9px] text-zinc-500 font-mono">SUPERTREND • OSCILLATORS • Entry/Exit Channels</p>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {technicals.map((tech, idx) => (
            <button
              key={tech.symbol}
              onClick={() => setSelectedIdx(idx)}
              className={`px-2.5 py-1 text-[10px] font-mono rounded border transition-all ${selectedIdx === idx ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800' : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-850'}`}
            >
              {tech.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Main Analysis grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Metric gauge */}
        <div className="md:col-span-5 bg-zinc-950/80 border border-zinc-850 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold font-mono tracking-wider text-zinc-100">{current.symbol}</span>
            <span className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-lg border ${getTrendColor(current.trend)}`}>
              {current.trend}
            </span>
          </div>

          {/* Strength Meter dial */}
          <div className="py-4 flex flex-col items-center justify-center relative">
            <div className="text-3xl font-extrabold font-mono text-zinc-100 relative">
              {current.strength}
              <span className="text-xs text-zinc-500 font-normal ml-0.5">%</span>
            </div>
            <div className="text-[9px] text-zinc-400 font-mono tracking-wide uppercase mt-1">Trend Strength Meter</div>
            
            {/* Visual colored progress bar */}
            <div className="w-full bg-zinc-900 rounded-full h-1.5 mt-2.5 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${current.trend === 'Bullish' ? 'bg-gradient-to-r from-emerald-500 to-green-400' : 'bg-gradient-to-r from-red-500 to-orange-400'}`}
                style={{ width: `${current.strength}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2 pt-2.5 border-t border-zinc-850">
            <div className="flex flex-col gap-0.5">
              <span className="text-[8px] font-mono text-zinc-500 uppercase">RISK BAND</span>
              <span className={`text-[10px] font-bold font-mono py-0.5 text-center rounded border ${getRiskColor(current.risk)}`}>
                {current.risk} Risk
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[8px] font-mono text-zinc-500 uppercase">SUPERTREND</span>
              <span className={`text-[10px] font-bold font-mono py-0.5 text-center rounded border ${current.indicators.supertrend === 'Buy' ? 'text-emerald-400 bg-emerald-950/20 border-emerald-950' : 'text-red-400 bg-red-950/20 border-red-950'}`}>
                {current.indicators.supertrend.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Pivot points & Indicator oscillators */}
        <div className="md:col-span-7 flex flex-col gap-3">
          
          {/* Target Zones boxes */}
          <div className="bg-zinc-950/60 border border-zinc-850 p-3 rounded-lg grid grid-cols-3 gap-2 align-middle">
            <div className="flex flex-col gap-0.5 text-center border-r border-zinc-850">
              <span className="text-[8px] font-mono text-zinc-500 uppercase">Entry Zone</span>
              <span className="text-xs font-bold text-emerald-400 font-mono">{current.levels.entryZone}</span>
            </div>
            <div className="flex flex-col gap-0.5 text-center border-r border-zinc-850">
              <span className="text-[8px] font-mono text-zinc-500 uppercase">Targets</span>
              <span className="text-xs font-bold text-zinc-100 font-mono">{current.levels.targetZone}</span>
            </div>
            <div className="flex flex-col gap-0.5 text-center">
              <span className="text-[8px] font-mono text-zinc-500 uppercase text-red-400">Stop Loss</span>
              <span className="text-xs font-bold text-red-400 font-mono">{current.levels.stopLoss}</span>
            </div>
          </div>

          {/* Technical indicators oscillators block */}
          <div className="flex-1 overflow-x-auto bg-zinc-950/40 border border-zinc-850 rounded-lg p-2.5">
            <h3 className="text-[9px] font-mono font-bold tracking-wider uppercase text-zinc-400 mb-2">INTELLIGENT INDICATORS FEEDS</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] font-mono">
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">VWAP Index:</span>
                <span className="text-zinc-300">₹{current.indicators.vwap.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">Relative RSI:</span>
                <span className={`px-1 rounded ${getRSIColor(current.indicators.rsi)}`}>
                  {current.indicators.rsi} ({current.indicators.rsi > 70 ? 'Overbought' : current.indicators.rsi < 30 ? 'Oversold' : 'Neutral'})
                </span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">MACD Sign:</span>
                <span className="text-emerald-400">{current.indicators.macd}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">EMA 20 Support:</span>
                <span className="text-zinc-300">₹{current.indicators.ema20.toFixed(1)}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">EMA 50 Average:</span>
                <span className="text-zinc-300">₹{current.indicators.ema50.toFixed(1)}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 py-1">
                <span className="text-zinc-500">EMA 200 Barrier:</span>
                <span className="text-zinc-300">₹{current.indicators.ema200.toFixed(1)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <div className="mt-3.5 bg-zinc-950 border border-zinc-850 p-2.5 rounded-lg flex items-center justify-between">
        <p className="text-[10px] text-zinc-500 font-mono leading-normal flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 animate-bounce" />
          <span>Supertrend targets auto-calculated using ATR Multiplier (Period: 10, Multiplier: 3.0)</span>
        </p>
        <button 
          onClick={() => onSelectStock && onSelectStock(current.symbol)}
          className="text-[9px] font-bold text-emerald-400 hover:text-emerald-300 font-mono tracking-widest uppercase flex items-center gap-0.5 hover:underline"
        >
          Dynamic Analysis
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
      
    </div>
  );
}
