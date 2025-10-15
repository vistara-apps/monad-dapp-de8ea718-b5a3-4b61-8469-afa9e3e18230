'use client';

import { Trade } from '../types';

interface RecentTradesProps {
  trades: Trade[];
}

export function RecentTrades({ trades }: RecentTradesProps) {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 h-full flex flex-col">
      <div className="px-4 py-3 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-white">Recent Trades</h3>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <div className="px-4 py-2 grid grid-cols-3 gap-2 text-xs text-gray-400 border-b border-gray-800">
          <div>Price (USD)</div>
          <div className="text-right">Size</div>
          <div className="text-right">Time</div>
        </div>
        <div className="overflow-y-auto h-full">
          {trades.map((trade) => (
            <div
              key={trade.id}
              className="px-4 py-1.5 grid grid-cols-3 gap-2 text-xs hover:bg-gray-800"
            >
              <div className={`font-mono ${trade.side === 'buy' ? 'text-green-500' : 'text-red-500'}`}>
                {trade.price.toFixed(2)}
              </div>
              <div className="text-right text-gray-300 font-mono">
                {trade.size.toFixed(4)}
              </div>
              <div className="text-right text-gray-400">
                {new Date(trade.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
