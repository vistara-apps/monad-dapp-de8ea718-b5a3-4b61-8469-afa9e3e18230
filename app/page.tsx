'use client';

import { useState } from 'react';
import { Header } from './components/Header';
import { MarketSelector } from './components/MarketSelector';
import { MarketStats } from './components/MarketStats';
import { OrderBook } from './components/OrderBook';
import { TradePanel } from './components/TradePanel';
import { RecentTrades } from './components/RecentTrades';
import { PositionsTable } from './components/PositionsTable';
import { OrdersTable } from './components/OrdersTable';
import { BalanceCard } from './components/BalanceCard';
import { useMarketData } from './hooks/useMarketData';
import { usePositions } from './hooks/usePositions';
import { Market } from './types';

const MARKETS: Market[] = [
  {
    symbol: 'ETH/USD-PERP',
    baseAsset: 'ETH',
    quoteAsset: 'USD',
    lastPrice: 2450.50,
    change24h: 3.45,
    volume24h: 125000000,
    fundingRate: 0.0001,
    maxLeverage: 50,
  },
  {
    symbol: 'BTC/USD-PERP',
    baseAsset: 'BTC',
    quoteAsset: 'USD',
    lastPrice: 43250.00,
    change24h: -1.23,
    volume24h: 450000000,
    fundingRate: 0.00005,
    maxLeverage: 50,
  },
];

export default function Page() {
  const [selectedMarket, setSelectedMarket] = useState('ETH/USD-PERP');
  const [activeTab, setActiveTab] = useState<'positions' | 'orders'>('positions');
  
  const { market, orderBook, recentTrades } = useMarketData(selectedMarket);
  const { positions, orders, balance } = usePositions();

  if (!market) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <MarketSelector
        markets={MARKETS}
        selectedMarket={selectedMarket}
        onSelectMarket={setSelectedMarket}
      />
      <MarketStats market={market} />

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-6">
        {/* Trading Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
          {/* Left Column - Order Book */}
          <div className="lg:col-span-3 h-[600px]">
            <OrderBook
              bids={orderBook.bids}
              asks={orderBook.asks}
              lastPrice={market.lastPrice}
            />
          </div>

          {/* Center Column - Chart Placeholder */}
          <div className="lg:col-span-6 h-[600px]">
            <div className="bg-gray-900 rounded-lg border border-gray-800 h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📈</div>
                <p className="text-gray-400 text-sm">Trading Chart</p>
                <p className="text-gray-500 text-xs mt-2">
                  Integrate TradingView or custom charting library
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Trade Panel & Recent Trades */}
          <div className="lg:col-span-3 space-y-4">
            <div className="h-[400px]">
              <TradePanel market={selectedMarket} lastPrice={market.lastPrice} />
            </div>
            <div className="h-[192px]">
              <RecentTrades trades={recentTrades} />
            </div>
          </div>
        </div>

        {/* Bottom Section - Positions & Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-9">
            <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
              <div className="flex border-b border-gray-800">
                <button
                  onClick={() => setActiveTab('positions')}
                  className={`px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'positions'
                      ? 'text-white border-b-2 border-blue-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Positions ({positions.length})
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-6 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'orders'
                      ? 'text-white border-b-2 border-blue-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Open Orders ({orders.length})
                </button>
              </div>
              <div className="p-4">
                {activeTab === 'positions' ? (
                  <PositionsTable positions={positions} />
                ) : (
                  <OrdersTable orders={orders} />
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <BalanceCard balance={balance} />
          </div>
        </div>
      </div>
    </div>
  );
}
