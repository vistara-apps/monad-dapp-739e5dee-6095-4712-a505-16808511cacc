export interface BotConfig {
  id: string;
  name: string;
  strategy: 'arbitrage' | 'sentiment' | 'hybrid';
  isActive: boolean;
  tradingPair: string;
  budgetAllocation: number;
  stopLoss: number;
  profitTarget: number;
  sentimentThreshold?: number;
}

export interface TradeHistory {
  id: string;
  timestamp: number;
  pair: string;
  action: 'buy' | 'sell';
  amount: number;
  price: number;
  pnl: number;
  sentimentScore?: number;
  txHash: string;
}

export interface PerformanceMetrics {
  totalTrades: number;
  successRate: number;
  totalPnL: number;
  avgPnL: number;
  activeBots: number;
}
