import React from 'react';
import { Newspaper, ArrowUpRight, ArrowDownRight, Megaphone, HelpCircle } from 'lucide-react';
import { NewsEventSentiment } from '../types';

interface LiveNewsImpactProps {
  news: NewsEventSentiment[];
}

export default function LiveNewsImpact({ news }: LiveNewsImpactProps) {
  
  const getClassificationStyle = (sentiment: 'Bullish' | 'Bearish' | 'Neutral') => {
    switch (sentiment) {
      case 'Bullish':
        return 'text-emerald-400 border border-emerald-900/60 bg-emerald-950/40';
      case 'Bearish':
        return 'text-red-400 border border-red-900/60 bg-red-950/40';
      case 'Neutral':
        return 'text-zinc-400 border border-zinc-800 bg-zinc-950';
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-xl p-4 flex-1 shadow-xl flex flex-col" id="news-impact-module">
      
      {/* Module Title */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-zinc-805/80">
        <Newspaper className="w-4 h-4 text-emerald-400 animate-pulse" />
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-100">Live News & Sentiment Impact Feed</h2>
          <p className="text-[9px] text-zinc-500 font-mono">FED POLICY • RBI DIRECTIVES • REGULATORY TRIGGERS</p>
        </div>
      </div>

      {/* Narrative feed container */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto max-h-[360px] pr-1.5 scrollbar-thin">
        {news.map((n) => (
          <div 
            key={n.id} 
            className="p-3 bg-zinc-950/80 border border-zinc-850 rounded-lg hover:border-zinc-800 transition-all flex flex-col gap-2"
          >
            {/* Meta tags header */}
            <div className="flex justify-between items-center text-[9px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-400 font-bold uppercase tracking-normal">{n.source}</span>
                <span className="text-zinc-650">•</span>
                <span className="text-zinc-500">{n.time}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-md text-[8px] uppercase tracking-wider font-bold inline-block leading-none ${getClassificationStyle(n.classification)}`}>
                {n.classification}
              </span>
            </div>

            {/* Headline body */}
            <h3 className="text-xs font-medium text-zinc-200 leading-normal tracking-wide">
              {n.title}
            </h3>

            {/* Sectors impacted and impact score metrics */}
            <div className="flex justify-between items-center text-[10px] font-mono leading-none pt-1 border-t border-zinc-900">
              <div className="flex flex-wrap gap-1 items-center">
                <span className="text-[9px] text-zinc-500 uppercase mr-1">Impacted:</span>
                {n.sectorsAffected.map((sec) => (
                  <span 
                    key={sec} 
                    className="bg-zinc-900 border border-zinc-850 px-1.5 py-0.2 rounded text-[8px] text-zinc-400"
                  >
                    {sec}
                  </span>
                ))}
              </div>

              {/* Dynamic Impact score bar */}
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-zinc-500 uppercase">Impact Score:</span>
                <span className={`font-bold ${n.classification === 'Bullish' ? 'text-emerald-400' : n.classification === 'Bearish' ? 'text-red-400' : 'text-zinc-400'}`}>
                  {n.impactScore}
                </span>
                <div className="w-10 bg-zinc-850 h-1 rounded overflow-hidden">
                  <div 
                    className={`h-full ${n.classification === 'Bullish' ? 'bg-emerald-500' : n.classification === 'Bearish' ? 'bg-red-500' : 'bg-zinc-500'}`} 
                    style={{ width: `${n.impactScore}%` }}
                  />
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* News footnote */}
      <div className="mt-3 bg-zinc-950/40 p-2 border border-zinc-850 rounded-lg text-center text-[10px] text-zinc-500 font-mono flex items-center justify-center gap-1.5">
        <Megaphone className="w-3.5 h-3.5 text-emerald-400" />
        <span>Sentiment classification runs automatically via NLP context models</span>
      </div>

    </div>
  );
}
