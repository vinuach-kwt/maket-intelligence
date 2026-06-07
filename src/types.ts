export type MarketSentiment = 'Strong Bullish' | 'Bullish' | 'Neutral' | 'Bearish' | 'Strong Bearish';
export type MarketBias = 'Bullish' | 'Bearish' | 'Sideways';
export type AlertPriority = 'Critical' | 'High' | 'Medium' | 'Low';
export type WatchAction = 'Strong Buy Watch' | 'Buy Watch' | 'Neutral' | 'Sell Watch' | 'Strong Sell Watch' | 'Watch For Long' | 'Watch For Short';
export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface TicketStatus {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volumeMultiplier?: number;
  sentiment?: MarketSentiment;
}

export interface GlobalMarketScannerData {
  sentiment: MarketSentiment;
  score: number; // 0 - 100
  heatmap: {
    sAndP500: TicketStatus;
    nasdaq: TicketStatus;
    dowJones: TicketStatus;
    russell2000: TicketStatus;
    vix: TicketStatus;
    us10Y: TicketStatus;
    crudeOil: TicketStatus;
    gold: TicketStatus;
    silver: TicketStatus;
    dxy: TicketStatus;
    bitcoin: TicketStatus;
    nikkei: TicketStatus;
    ftse100: TicketStatus;
  };
  reasons: {
    riskOn: boolean;
    riskOff: boolean;
    factors: string[]; // ['Inflation', 'Geopolitical', 'Earnings', 'Interest Rate Impact']
  };
  summary: string;
}

export interface IndianMarketDirectionData {
  bias: MarketBias;
  confidence: number; // percentage
  indices: {
    nifty50: TicketStatus;
    bankNifty: TicketStatus;
    finNifty: TicketStatus;
    midcap: TicketStatus;
    smallcap: TicketStatus;
    indiaVix: TicketStatus;
  };
  reasons: string[];
}

export interface EarningsResult {
  symbol: string;
  name: string;
  score: number; // 0 - 100
  revenueGrowth: string; // "+18%"
  profitGrowth: string; // "+22%"
  ebitda: string;
  guidance: 'Positive' | 'Neutral' | 'Negative';
  managementCommentary: string;
  expectedImpact: string; // "Likely Gap-Up Opening"
  decision: WatchAction;
  probability: number; // e.g. 78%
}

export interface VolumeExplosionStock {
  symbol: string;
  name: string;
  volumeMultiplier: number; // e.g. 5.4 for 5.4x average
  type: 'Delivery Spike' | 'Institutional Buying' | 'Breakout Volume' | 'Short Covering';
  strengthMeter: number; // 0-100
  reason: string; // e.g. "Highest volume in last 60 sessions"
  priceChangePercent: number;
  currentPrice: number;
}

export interface TechnicalAnalysis {
  symbol: string;
  trend: 'Bullish' | 'Bearish' | 'Sideways';
  strength: number; // 0-100
  risk: RiskLevel;
  indicators: {
    vwap: number;
    rsi: number;
    macd: string; // 'Bullish Crossover'
    supertrend: 'Buy' | 'Sell';
    ema20: number;
    ema50: number;
    ema200: number;
  };
  levels: {
    entryZone: string;
    targetZone: string;
    stopLoss: string;
  };
}

export interface FandOStock {
  rank: number;
  symbol: string;
  oiChangePercent: number;
  type: 'Long Build-Up' | 'Short Build-Up' | 'Short Covering' | 'Long Unwinding';
  pcr: number;
  trendStrength: number;
  oiStrength: number;
  volumeStrength: number;
  newsStrength: number;
}

export interface NewsEventSentiment {
  id: string;
  time: string;
  source: string;
  title: string;
  impactScore: number; // 1-100
  classification: 'Bullish' | 'Bearish' | 'Neutral';
  sectorsAffected: string[];
}

export interface SectorRotationItem {
  sector: string;
  heatmapValue: number; // 1-100
  rank: number;
  moneyFlow: 'Increasing' | 'Decreasing' | 'Neutral';
  leadingStocks: string[];
}

export interface WatchlistStock {
  rank: number;
  symbol: string;
  name: string;
  trend: 'Bullish' | 'Bearish';
  confidence: number;
  risk: RiskLevel;
  reason: string;
  scores: {
    market: number;
    volume: number;
    technical: number;
    oi: number;
    news: number;
    sector: number;
  };
}

export interface SmartAlert {
  id: string;
  time: string;
  type: 'VWAP Breakout' | 'Volume Explosion' | 'OI Shift' | 'Result Announcement' | 'Sector Rotation' | 'Trend Reversal';
  stock: string;
  details: string;
  priority: AlertPriority;
}

export interface FullMarketData {
  time: string;
  globalMarket: GlobalMarketScannerData;
  indianMarket: IndianMarketDirectionData;
  earnings: EarningsResult[];
  volumeExplosion: VolumeExplosionStock[];
  technicals: TechnicalAnalysis[];
  fAndO: FandOStock[];
  news: NewsEventSentiment[];
  sectors: SectorRotationItem[];
  watchlist: WatchlistStock[];
  alerts: SmartAlert[];
}
