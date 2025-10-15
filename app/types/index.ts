export interface Market {
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  lastPrice: number;
  change24h: number;
  volume24h: number;
  fundingRate: number;
  maxLeverage: number;
}

export interface Position {
  id: string;
  market: string;
  side: 'long' | 'short';
  size: number;
  entryPrice: number;
  markPrice: number;
  liquidationPrice: number;
  margin: number;
  unrealizedPnl: number;
  leverage: number;
}

export interface Order {
  id: string;
  market: string;
  type: 'limit' | 'market';
  side: 'buy' | 'sell';
  price: number;
  size: number;
  filled: number;
  status: 'open' | 'filled' | 'partial' | 'cancelled';
  timestamp: number;
}

export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export interface Trade {
  id: string;
  market: string;
  price: number;
  size: number;
  side: 'buy' | 'sell';
  timestamp: number;
}
