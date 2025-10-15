'use client';

import { Market } from '../types';

interface MarketSelectorProps {
  markets: Market[];
  selectedMarket: string;
  onSelectMarket: (symbol: string) => void;
}

export function MarketSelector({ markets, selectedMarket, onSelectMarket }: MarketSelectorProps) {
  return (
    <div className="bg-gray-900 border-b border-gray-800 px-4 py-3">
      <div className="flex items-center space-x-6 overflow-x-auto">
        {markets.map((market) => (
          <button
            key={market.symbol}
            onClick={() => onSelectMarket(market.symbol)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedMarket === market.symbol
                ? 'bg-gray-800 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span>{market.symbol}</span>
              <span className={market.change24h >= 0 ? 'text-green-500' : 'text-red-500'}>
                {market.change24h >= 0 ? '+' : ''}{market.change24h.toFixed(2)}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
