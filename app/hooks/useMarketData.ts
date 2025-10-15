'use client';

import { useState, useEffect } from 'react';
import { Market, OrderBookEntry, Trade } from '../types';

export function useMarketData(symbol: string) {
  const [market, setMarket] = useState<Market | null>(null);
  const [orderBook, setOrderBook] = useState<{ bids: OrderBookEntry[]; asks: OrderBookEntry[] }>({
    bids: [],
    asks: [],
  });
  const [recentTrades, setRecentTrades] = useState<Trade[]>([]);

  useEffect(() => {
    // Simulate market data
    const mockMarket: Market = {
      symbol,
      baseAsset: symbol.split('/')[0],
      quoteAsset: 'USD',
      lastPrice: 2450.50,
      change24h: 3.45,
      volume24h: 125000000,
      fundingRate: 0.0001,
      maxLeverage: 50,
    };

    const mockBids: OrderBookEntry[] = Array.from({ length: 15 }, (_, i) => ({
      price: 2450.50 - (i * 0.5),
      size: Math.random() * 10 + 1,
      total: 0,
    }));

    const mockAsks: OrderBookEntry[] = Array.from({ length: 15 }, (_, i) => ({
      price: 2451.00 + (i * 0.5),
      size: Math.random() * 10 + 1,
      total: 0,
    }));

    // Calculate totals
    let bidTotal = 0;
    mockBids.forEach(bid => {
      bidTotal += bid.size;
      bid.total = bidTotal;
    });

    let askTotal = 0;
    mockAsks.forEach(ask => {
      askTotal += ask.size;
      ask.total = askTotal;
    });

    const mockTrades: Trade[] = Array.from({ length: 20 }, (_, i) => ({
      id: `trade-${i}`,
      market: symbol,
      price: 2450 + Math.random() * 2,
      size: Math.random() * 5,
      side: Math.random() > 0.5 ? 'buy' : 'sell',
      timestamp: Date.now() - i * 10000,
    }));

    setMarket(mockMarket);
    setOrderBook({ bids: mockBids, asks: mockAsks });
    setRecentTrades(mockTrades);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setMarket(prev => prev ? {
        ...prev,
        lastPrice: prev.lastPrice + (Math.random() - 0.5) * 2,
      } : null);
    }, 2000);

    return () => clearInterval(interval);
  }, [symbol]);

  return { market, orderBook, recentTrades };
}
