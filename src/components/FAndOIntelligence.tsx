import React, { useState } from 'react';
import { Percent, TrendingUp, Filter, BarChart3, Database } from 'lucide-react';
import { FandOStock } from '../types';

interface FAndOIntelligenceProps {
  fAndO: FandOStock[];
}

export default function FAndOIntelligence({ fAndO }: FAndOIntelligenceProps) {
  const [sortBy, setSortBy] = useState<'rank' | 'trendStrength' | 'oiStrength' | 'volumeStrength' | 'oiChangePercent'>('rank');

  // Sort logic
  const sortedStocks = [...fAndO].sort((a, b) => {
    if (sortBy === 'oiChangePercent') {
      return Math.abs(b.oiChangePercent) - Math.abs(a.oiChangePercent);
    }
    return (b[sortBy] as number) - (a[sortBy] as number);
  });

  const getBuildUpStyle = (type: string) => {
    switch (type) {
      case 'Long Build-Up':
        return 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/60';
      case 'Short Build-Up':
        return 'bg-red-950/50 text-red-400 border border-red-900/60';
      case 'Short Covering':
        return 'bg-amber-950/50 text-amber-400 border border-amber-900/60';
      case 'Long Unwinding':
        return 'bg-orange-950/50 text-orange-400 border border-orange-900/60';
      default:
        return 'bg-zinc-900 text-zinc-400 border border-zinc-800';
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex-1 shadow-xl flex flex-col" id="f-and-o-module">
      
      {/* Title & Sorters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-400 animate-pulse" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100">F&O Derivatives Intelligence</h2>
            <p className="text-[9px] text-zinc-500 font-mono">Open Interest Shift • PCR Ratios • Position Spikes</p>
          </div>
        </div>
        
        {/* Toggle selectors */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-mono text-zinc-500 uppercase mr-1 hidden md:inline">Sort By:</span>
          <button 
            onClick={() => setSortBy('rank')} 
            className={`px-2 py-0.5 text-[9px] font-mono rounded border transition-all ${sortBy === 'rank' ? 'bg-zinc-100 text-zinc-950 border-white' : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-800'}`}
          >
            Rank
          </button>
          <button 
            onClick={() => setSortBy('trendStrength')} 
            className={`px-2 py-0.5 text-[9px] font-mono rounded border transition-all ${sortBy === 'trendStrength' ? 'bg-zinc-100 text-zinc-950 border-white' : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-800'}`}
          >
            Trend %
          </button>
          <button 
            onClick={() => setSortBy('oiChangePercent')} 
            className={`px-2 py-0.5 text-[9px] font-mono rounded border transition-all ${sortBy === 'oiChangePercent' ? 'bg-zinc-100 text-zinc-950 border-white' : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-800'}`}
          >
            OI Change
          </button>
          <button 
            onClick={() => setSortBy('volumeStrength')} 
            className={`px-2 py-0.5 text-[9px] font-mono rounded border transition-all ${sortBy === 'volumeStrength' ? 'bg-zinc-100 text-zinc-950 border-white' : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-800'}`}
          >
            Vol Scale
          </button>
        </div>
      </div>

      {/* Responsive list/table scrollable inside UI */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse text-[11px] font-mono min-w-[620px] lg:min-w-0">
          <thead>
            <tr className="border-b border-zinc-850 text-zinc-500 pb-2">
              <th className="pb-2 text-center w-8">RANK</th>
              <th className="pb-2 pl-2">SYMBOL</th>
              <th className="pb-2 text-center">BUILD-UP STATUS</th>
              <th className="pb-2 text-right">OI CHANGE %</th>
              <th className="pb-2 text-right">PCR RATE</th>
              <th className="pb-2 text-center">TREND</th>
              <th className="pb-2 text-center">OI VITALITY</th>
              <th className="pb-2 text-center">VOL PWR</th>
            </tr>
          </thead>
          <tbody>
            {sortedStocks.map((stock, index) => (
              <tr 
                key={stock.symbol} 
                className={`border-b border-zinc-850/60 hover:bg-zinc-850/45 transition-colors align-middle h-9`}
              >
                <td className="text-center font-bold text-zinc-400">{index + 1}</td>
                <td className="pl-2 font-bold text-zinc-100 text-xs">{stock.symbol}</td>
                <td className="text-center">
                  <span className={`px-2 py-0.5 text-[9px] rounded font-bold uppercase tracking-wider inline-block leading-none ${getBuildUpStyle(stock.type)}`}>
                    {stock.type}
                  </span>
                </td>
                <td className={`text-right font-bold ${stock.oiChangePercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stock.oiChangePercent >= 0 ? '+' : ''}{stock.oiChangePercent.toFixed(1)}%
                </td>
                <td className={`text-right font-bold ${stock.pcr >= 1.0 ? 'text-emerald-400' : stock.pcr < 0.7 ? 'text-red-400' : 'text-zinc-300'}`}>
                  {stock.pcr.toFixed(2)}
                </td>
                <td className="text-center">
                  {/* Gauge bar */}
                  <div className="w-12 bg-zinc-800 h-1 rounded overflow-hidden mx-auto">
                    <div className="bg-emerald-500 h-full" style={{ width: `${stock.trendStrength}%` }} />
                  </div>
                </td>
                <td className="text-center">
                  <div className="w-12 bg-zinc-800 h-1 rounded overflow-hidden mx-auto">
                    <div className="bg-cyan-500 h-full" style={{ width: `${stock.oiStrength}%` }} />
                  </div>
                </td>
                <td className="text-center">
                  <div className="w-12 bg-zinc-800 h-1 rounded overflow-hidden mx-auto">
                    <div className="bg-amber-500 h-full" style={{ width: `${stock.volumeStrength}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
