'use client';

import { Market } from '../types';

interface MarketStatsProps {
  market: Market;
}

export function MarketStats({ market }: MarketStatsProps) {
  return (
    <div className="bg-gray-900 border-b border-gray-800 px-4 py-3">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div>
          <div className="text-xs text-gray-400 mb-1">Mark Price</div>
          <div className="text-lg font-semibold text-white">
            ${market.lastPrice.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">24h Change</div>
          <div className={`text-lg font-semibold ${market.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {market.change24h >= 0 ? '+' : ''}{market.change24h.toFixed(2)}%
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">24h Volume</div>
          <div className="text-lg font-semibold text-white">
            ${(market.volume24h / 1000000).toFixed(2)}M
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">Funding Rate</div>
          <div className="text-lg font-semibold text-white">
            {(market.fundingRate * 100).toFixed(4)}%
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">Max Leverage</div>
          <div className="text-lg font-semibold text-white">
            {market.maxLeverage}x
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">Open Interest</div>
          <div className="text-lg font-semibold text-white">
            $45.2M
          </div>
        </div>
      </div>
    </div>
  );
}
