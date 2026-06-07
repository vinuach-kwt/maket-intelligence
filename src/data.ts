import { FullMarketData } from './types';

export const INITIAL_MARKET_DATA: FullMarketData = {
  time: new Date().toISOString(),
  globalMarket: {
    sentiment: 'Bullish',
    score: 72,
    heatmap: {
      sAndP500: { symbol: 'SPX', name: 'S&P 500 Index', price: 5410.25, change: +34.50, changePercent: +0.64 },
      nasdaq: { symbol: 'IXIC', name: 'Nasdaq Composite', price: 17850.40, change: +182.10, changePercent: +1.03 },
      dowJones: { symbol: 'DJI', name: 'Dow Jones Ind.', price: 39985.60, change: -45.20, changePercent: -0.11 },
      russell2000: { symbol: 'RUT', name: 'Russell 2000', price: 2120.40, change: +15.80, changePercent: +0.75 },
      vix: { symbol: 'VIX', name: 'CBOE Volatility Index', price: 12.85, change: -0.65, changePercent: -4.81 },
      us10Y: { symbol: 'US10Y', name: 'US 10-Yr Treasury', price: 4.285, change: -0.042, changePercent: -0.97 },
      crudeOil: { symbol: 'CL1!', name: 'WTI Crude Oil', price: 78.45, change: +1.20, changePercent: +1.55 },
      gold: { symbol: 'GC1!', name: 'Gold Futures', price: 2385.60, change: +24.10, changePercent: +1.02 },
      silver: { symbol: 'SI1!', name: 'Silver Futures', price: 29.40, change: +0.65, changePercent: +2.26 },
      dxy: { symbol: 'DXY', name: 'US Dollar Index', price: 104.15, change: -0.32, changePercent: -0.31 },
      bitcoin: { symbol: 'BTC', name: 'Bitcoin / USD', price: 68420, change: +1850, changePercent: +2.78 },
      nikkei: { symbol: 'N225', name: 'Nikkei 225', price: 38850, change: +420, changePercent: +1.09 },
      ftse100: { symbol: 'FTSE', name: 'FTSE 100 Index', price: 8240, change: +38.50, changePercent: +0.47 }
    },
    reasons: {
      riskOn: true,
      riskOff: false,
      factors: ['Risk-On Sentiment', 'Decelerating Inflation', 'Tech Earnings Surge', 'Commodity Rally']
    },
    summary: 'Strong high-beta inflows driven by tech earnings and easing treasury yields. DXY softening acts as a catalyst for emerging market equities and precious metals.'
  },
  indianMarket: {
    bias: 'Bullish',
    confidence: 82,
    indices: {
      nifty50: { symbol: 'NIFTY', name: 'Nifty 50', price: 23510.50, change: +165.20, changePercent: +0.71 },
      bankNifty: { symbol: 'BANKNIFTY', name: 'Nifty Bank', price: 50450.15, change: +410.80, changePercent: +0.82 },
      finNifty: { symbol: 'FINNIFTY', name: 'Nifty Financial Services', price: 22680.40, change: +120.30, changePercent: +0.53 },
      midcap: { symbol: 'MIDCPNIFTY', name: 'Nifty Midcap 100', price: 53120.90, change: +580.40, changePercent: +1.11 },
      smallcap: { symbol: 'SMLCAP', name: 'Nifty Smallcap 100', price: 16940.30, change: +220.10, changePercent: +1.32 },
      indiaVix: { symbol: 'INDIAVIX', name: 'India VIX', price: 13.12, change: -0.58, changePercent: -4.23 }
    },
    reasons: [
      'Positive global setup with record-high runs on US indices.',
      'Strong FII (Foreign Institutional Investor) flows returning to large-cap banking.',
      'Midcap and Smallcap volume expanding past 20-day historical moving averages.',
      'Easing domestic crude costs improving petrochemical and oil marketing profit margins.',
      'Heavy Put writing seen at 23,400 strikes establishing a structural support floor.'
    ]
  },
  earnings: [
    {
      symbol: 'TRENT',
      name: 'Trent Limited',
      score: 94,
      revenueGrowth: '+31%',
      profitGrowth: '+48%',
      ebitda: '+38%',
      guidance: 'Positive',
      managementCommentary: 'Strong new store traction across Westside & Zudio formats. Operating efficiency improving margin yields.',
      expectedImpact: 'Strong Breakout Momentum',
      decision: 'Strong Buy Watch',
      probability: 88
    },
    {
      symbol: 'ABC_LTD',
      name: 'ABC Industries India',
      score: 85,
      revenueGrowth: '+18%',
      profitGrowth: '+22%',
      ebitda: '+20%',
      guidance: 'Positive',
      managementCommentary: 'Strong domestic order book and robust defense systems pipeline. Improving capacity utilization.',
      expectedImpact: 'Likely Gap-Up Opening',
      decision: 'Buy Watch',
      probability: 78
    },
    {
      symbol: 'HAL',
      name: 'Hindustan Aeronautics',
      score: 89,
      revenueGrowth: '+22%',
      profitGrowth: '+34%',
      ebitda: '+28%',
      guidance: 'Positive',
      managementCommentary: 'Export queries accelerating with solid pipeline order book of ₹94,000 Cr.',
      expectedImpact: 'Breakout above structural Consolidation',
      decision: 'Strong Buy Watch',
      probability: 84
    },
    {
      symbol: 'INFY',
      name: 'Infosys Limited',
      score: 62,
      revenueGrowth: '+4.5%',
      profitGrowth: '+3.1%',
      ebitda: '+2.8%',
      guidance: 'Neutral',
      managementCommentary: 'Discretionary tech spend remains moderately constrained in European theater. AI pilot monetizations scaling.',
      expectedImpact: 'Sideways Trading Range',
      decision: 'Neutral',
      probability: 65
    },
    {
      symbol: 'RELIANCE',
      name: 'Reliance Industries',
      score: 74,
      revenueGrowth: '+11.2%',
      profitGrowth: '+9.8%',
      ebitda: '+12.5%',
      guidance: 'Positive',
      managementCommentary: 'Retail expansion and digital services offset short-term softening in petrochemical gross refining margins.',
      expectedImpact: 'Steady Buy Accumulation',
      decision: 'Buy Watch',
      probability: 72
    }
  ],
  volumeExplosion: [
    {
      symbol: 'TATACHEM',
      name: 'Tata Chemicals Ltd',
      volumeMultiplier: 8.4,
      type: 'Institutional Buying',
      strengthMeter: 92,
      reason: 'Highest volume in last 60 sessions with single-day delivery spike of 48%.',
      priceChangePercent: +6.42,
      currentPrice: 1120.40
    },
    {
      symbol: 'COALINDIA',
      name: 'Coal India Ltd',
      volumeMultiplier: 5.2,
      type: 'Breakout Volume',
      strengthMeter: 84,
      reason: 'Broke above tight 30-day consolidations on 5x volume.',
      priceChangePercent: +4.15,
      currentPrice: 485.60
    },
    {
      symbol: 'HDFCBANK',
      name: 'HDFC Bank Ltd',
      volumeMultiplier: 3.8,
      type: 'Delivery Spike',
      strengthMeter: 78,
      reason: 'Aggressive block deals at market open with 64% delivery accumulation.',
      priceChangePercent: +1.84,
      currentPrice: 1594.20
    },
    {
      symbol: 'DLF',
      name: 'DLF Limited',
      volumeMultiplier: 11.5,
      type: 'Short Covering',
      strengthMeter: 96,
      reason: 'Overnight short squeeze trigger as stock clears resistance of ₹845.',
      priceChangePercent: +7.20,
      currentPrice: 862.30
    },
    {
      symbol: 'ZOMATO',
      name: 'Zomato Limited',
      volumeMultiplier: 2.4,
      type: 'Institutional Buying',
      strengthMeter: 68,
      reason: 'Steady block transactions matching institutional fund flows.',
      priceChangePercent: +2.10,
      currentPrice: 188.40
    }
  ],
  technicals: [
    {
      symbol: 'TRENT',
      trend: 'Bullish',
      strength: 95,
      risk: 'Medium',
      indicators: {
        vwap: 4180.40,
        rsi: 74.5,
        macd: 'Strong Bullish Crossover',
        supertrend: 'Buy',
        ema20: 3940.20,
        ema50: 3710.40,
        ema200: 3340.00
      },
      levels: {
        entryZone: '4190 - 4210',
        targetZone: '4350 / 4480',
        stopLoss: '4110'
      }
    },
    {
      symbol: 'TATAMOTORS',
      trend: 'Bullish',
      strength: 86,
      risk: 'Low',
      indicators: {
        vwap: 948.15,
        rsi: 64.2,
        macd: 'Bullish Crossover',
        supertrend: 'Buy',
        ema20: 928.00,
        ema50: 890.30,
        ema200: 812.50
      },
      levels: {
        entryZone: '945 - 952',
        targetZone: '985 / 1020',
        stopLoss: '924'
      }
    },
    {
      symbol: 'INFY',
      trend: 'Bearish',
      strength: 38,
      risk: 'Medium',
      indicators: {
        vwap: 1478.20,
        rsi: 41.5,
        macd: 'Bearish Crossover',
        supertrend: 'Sell',
        ema20: 1510.40,
        ema50: 1538.10,
        ema200: 1565.00
      },
      levels: {
        entryZone: '1465 - 1475',
        targetZone: '1420 / 1390',
        stopLoss: '1498'
      }
    },
    {
      symbol: 'RELIANCE',
      trend: 'Sideways',
      strength: 58,
      risk: 'Low',
      indicators: {
        vwap: 2845.60,
        rsi: 52.4,
        macd: 'Neutral Consolidation',
        supertrend: 'Buy',
        ema20: 2835.20,
        ema50: 2812.90,
        ema200: 2712.40
      },
      levels: {
        entryZone: '2830 - 2845',
        targetZone: '2910 / 2960',
        stopLoss: '2805'
      }
    }
  ],
  fAndO: [
    { rank: 1, symbol: 'TRENT', oiChangePercent: +18.4, type: 'Long Build-Up', pcr: 1.28, trendStrength: 95, oiStrength: 92, volumeStrength: 89, newsStrength: 94 },
    { rank: 2, symbol: 'TATAMOTORS', oiChangePercent: +14.2, type: 'Long Build-Up', pcr: 1.15, trendStrength: 88, oiStrength: 85, volumeStrength: 82, newsStrength: 80 },
    { rank: 3, symbol: 'DLF', oiChangePercent: +24.8, type: 'Short Covering', pcr: 1.02, trendStrength: 84, oiStrength: 94, volumeStrength: 96, newsStrength: 75 },
    { rank: 4, symbol: 'INFY', oiChangePercent: +11.5, type: 'Short Build-Up', pcr: 0.65, trendStrength: 35, oiStrength: 78, volumeStrength: 65, newsStrength: 45 },
    { rank: 5, symbol: 'TATACHEM', oiChangePercent: +28.4, type: 'Long Build-Up', pcr: 1.42, trendStrength: 82, oiStrength: 97, volumeStrength: 94, newsStrength: 88 },
    { rank: 6, symbol: 'HDFCBANK', oiChangePercent: +6.8, type: 'Long Build-Up', pcr: 1.08, trendStrength: 72, oiStrength: 65, volumeStrength: 78, newsStrength: 68 },
    { rank: 7, symbol: 'COALINDIA', oiChangePercent: +15.3, type: 'Long Build-Up', pcr: 1.21, trendStrength: 80, oiStrength: 84, volumeStrength: 85, newsStrength: 72 },
    { rank: 8, symbol: 'BPCL', oiChangePercent: -8.9, type: 'Short Covering', pcr: 0.95, trendStrength: 68, oiStrength: 62, volumeStrength: 74, newsStrength: 81 },
    { rank: 9, symbol: 'WIPRO', oiChangePercent: +4.2, type: 'Long Unwinding', pcr: 0.78, trendStrength: 45, oiStrength: 52, volumeStrength: 48, newsStrength: 50 },
    { rank: 10, symbol: 'HINDALCO', oiChangePercent: +12.1, type: 'Short Build-Up', pcr: 0.72, trendStrength: 38, oiStrength: 74, volumeStrength: 71, newsStrength: 64 }
  ],
  news: [
    {
      id: 'news-1',
      time: '10 mins ago',
      source: 'Bloomberg News',
      title: 'US Federal Reserve hints at possible interest rate pivot in upcoming September meeting as inflation core eases below key metrics.',
      impactScore: 88,
      classification: 'Bullish',
      sectorsAffected: ['Banking', 'IT', 'Auto']
    },
    {
      id: 'news-2',
      time: '22 mins ago',
      source: 'LiveMint',
      title: 'RBI Monetary Policy Update: Governor maintains repo rate with shifting stance to neutral, highlighting inflation stabilization.',
      impactScore: 78,
      classification: 'Bullish',
      sectorsAffected: ['Banking', 'Fintech', 'Real Estate']
    },
    {
      id: 'news-3',
      time: '45 mins ago',
      source: 'CNBC-TV18',
      title: 'Indian government allocates ₹42,000 Cr in new Defense contracts focusing on localized naval fleet builders and military aerospace suppliers.',
      impactScore: 92,
      classification: 'Bullish',
      sectorsAffected: ['Defence', 'Capital Goods', 'PSU']
    },
    {
      id: 'news-4',
      time: '1 hour ago',
      source: 'Reuters',
      title: 'Geopolitical tensions flare in Middle East sea routes, raising WTI Crude spot rates above $78.4 per barrel.',
      impactScore: 68,
      classification: 'Bearish',
      sectorsAffected: ['Aviation', 'Paints', 'Energy']
    }
  ],
  sectors: [
    { sector: 'Defence', heatmapValue: 94, rank: 1, moneyFlow: 'Increasing', leadingStocks: ['HAL', 'BEL', 'MAZAGONDOCK'] },
    { sector: 'Banking', heatmapValue: 88, rank: 2, moneyFlow: 'Increasing', leadingStocks: ['ICICIBANK', 'HDFCBANK', 'SBIN'] },
    { sector: 'Auto', heatmapValue: 84, rank: 3, moneyFlow: 'Increasing', leadingStocks: ['TATAMOTORS', 'M&M', 'MARUTI'] },
    { sector: 'PSU', heatmapValue: 79, rank: 4, moneyFlow: 'Increasing', leadingStocks: ['REC', 'PFC', 'COALINDIA'] },
    { sector: 'Energy', heatmapValue: 72, rank: 5, moneyFlow: 'Neutral', leadingStocks: ['RELIANCE', 'NTPC', 'ONGC'] },
    { sector: 'Capital Goods', heatmapValue: 68, rank: 6, moneyFlow: 'Increasing', leadingStocks: ['L&T', 'SIEMENS', 'ABB'] },
    { sector: 'Pharma', heatmapValue: 56, rank: 7, moneyFlow: 'Decreasing', leadingStocks: ['SUNPHARMA', 'CIPLA', 'DRREDDY'] },
    { sector: 'Metal', heatmapValue: 48, rank: 8, moneyFlow: 'Neutral', leadingStocks: ['HINDALCO', 'TATASTEEL', 'JSWSTEEL'] },
    { sector: 'FMCG', heatmapValue: 41, rank: 9, moneyFlow: 'Decreasing', leadingStocks: ['ITC', 'HUL', 'NESTLEIND'] },
    { sector: 'IT', heatmapValue: 35, rank: 10, moneyFlow: 'Decreasing', leadingStocks: ['INFY', 'TCS', 'WIPRO'] }
  ],
  watchlist: [
    {
      rank: 1,
      symbol: 'TRENT',
      name: 'Trent Limited',
      trend: 'Bullish',
      confidence: 87,
      risk: 'Medium',
      reason: 'Incredible quarterly earnings (+48% profit) driven by extreme Zudio store expansion, matched with 4x 30-day breakout volume and heavy long build-up.',
      scores: { market: 90, volume: 94, technical: 95, oi: 92, news: 94, sector: 88 }
    },
    {
      rank: 2,
      symbol: 'HAL',
      name: 'Hindustan Aeronautics Ltd',
      trend: 'Bullish',
      confidence: 85,
      risk: 'Low',
      reason: 'Huge beneficiary of government localization directives. Record ₹94K Cr order book and positive guidance triggers robust multi-month institutional inflows.',
      scores: { market: 88, volume: 85, technical: 89, oi: 86, news: 92, sector: 94 }
    },
    {
      rank: 3,
      symbol: 'DLF',
      name: 'DLF Limited',
      trend: 'Bullish',
      confidence: 83,
      risk: 'High',
      reason: 'Massive short covering rally triggered matching 11x volume explosion above ₹845 level. Short term technical triggers suggest momentum extensions.',
      scores: { market: 82, volume: 96, technical: 88, oi: 94, news: 75, sector: 84 }
    },
    {
      rank: 4,
      symbol: 'TATACHEM',
      name: 'Tata Chemicals Ltd',
      trend: 'Bullish',
      confidence: 81,
      risk: 'Medium',
      reason: 'Volume explosion exceeding 8.4x averages. Heavy institutional block buying and 28% expansion in long futures open interest provides trend stability.',
      scores: { market: 85, volume: 92, technical: 82, oi: 97, news: 88, sector: 68 }
    },
    {
      rank: 5,
      symbol: 'TATAMOTORS',
      name: 'Tata Motors Limited',
      trend: 'Bullish',
      confidence: 80,
      risk: 'Low',
      reason: 'Clean bullish MACD crossover above EMA20 and heavy long accumulation. Export projections and strong JLR earnings support long plays.',
      scores: { market: 88, volume: 82, technical: 88, oi: 85, news: 80, sector: 84 }
    },
    {
      rank: 6,
      symbol: 'COALINDIA',
      name: 'Coal India Ltd',
      trend: 'Bullish',
      confidence: 78,
      risk: 'Low',
      reason: 'Broke above a tight 30-day consolidations pattern on 5.2x volume explosion. High delivery allocation and robust high-yield dividend support base target.',
      scores: { market: 80, volume: 84, technical: 80, oi: 84, news: 72, sector: 79 }
    },
    {
      rank: 7,
      symbol: 'HDFCBANK',
      name: 'HDFC Bank Ltd',
      trend: 'Bullish',
      confidence: 76,
      risk: 'Low',
      reason: 'Strong FII fund inflows returning to larger cap banking units. Block deals matching rising delivery ratios create steady accumulation support floor.',
      scores: { market: 82, volume: 78, technical: 72, oi: 65, news: 68, sector: 88 }
    },
    {
      rank: 8,
      symbol: 'BPCL',
      name: 'Bharat Petroleum Corp.',
      trend: 'Bullish',
      confidence: 74,
      risk: 'Medium',
      reason: 'Short covering on news of easing crude input constraints. Steady high dividend play and improving diesel distribution margins.',
      scores: { market: 78, volume: 74, technical: 68, oi: 62, news: 81, sector: 72 }
    },
    {
      rank: 9,
      symbol: 'RELIANCE',
      name: 'Reliance Industries Ltd',
      trend: 'Bullish',
      confidence: 72,
      risk: 'Low',
      reason: 'Steady buy accumulation above major dynamic support EMA200. Heavy corporate interest in retail units hedges short-term refinery consolidation.',
      scores: { market: 76, volume: 68, technical: 58, oi: 60, news: 74, sector: 72 }
    },
    {
      rank: 10,
      symbol: 'RECLTD',
      name: 'REC Limited',
      trend: 'Bullish',
      confidence: 70,
      risk: 'High',
      reason: 'Power sector financing growth matches increasing money flows in the broader PSU finance thematic. Short term pullback triggers entry zones.',
      scores: { market: 79, volume: 72, technical: 75, oi: 70, news: 68, sector: 79 }
    }
  ],
  alerts: [
    {
      id: 'alert-1',
      time: '10:15 AM',
      type: 'Volume Explosion',
      stock: 'DLF',
      details: 'Volume triggers 11.5x average with huge call options sweeps at strike 860.',
      priority: 'Critical'
    },
    {
      id: 'alert-2',
      time: '10:04 AM',
      type: 'VWAP Breakout',
      stock: 'TRENT',
      details: 'Price crossed and sustained breakout above intraday VWAP of ₹4180.',
      priority: 'High'
    },
    {
      id: 'alert-3',
      time: '09:42 AM',
      type: 'OI Shift',
      stock: 'TATACHEM',
      details: 'Long Open interest build-up expands +28.4% with simultaneous Put writing support.',
      priority: 'High'
    },
    {
      id: 'alert-4',
      time: '09:30 AM',
      type: 'Sector Rotation',
      stock: 'Defence',
      details: 'Defense sector index leads session rotation with institutional money flow indices spiking to 94/100.',
      priority: 'Medium'
    }
  ]
};
