'use client';

import { OrderBookEntry } from '../types';

interface OrderBookProps {
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
  lastPrice: number;
}

export function OrderBook({ bids, asks, lastPrice }: OrderBookProps) {
  const maxTotal = Math.max(
    ...bids.map(b => b.total),
    ...asks.map(a => a.total)
  );

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 h-full flex flex-col">
      <div className="px-4 py-3 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-white">Order Book</h3>
      </div>
      
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Asks */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 py-2 grid grid-cols-3 gap-2 text-xs text-gray-400 border-b border-gray-800">
            <div>Price (USD)</div>
            <div className="text-right">Size</div>
            <div className="text-right">Total</div>
          </div>
          <div className="flex flex-col-reverse">
            {asks.slice(0, 10).map((ask, i) => (
              <div key={i} className="relative px-4 py-1 grid grid-cols-3 gap-2 text-xs hover:bg-gray-800">
                <div
                  className="absolute right-0 top-0 bottom-0 bg-red-900 opacity-10"
                  style={{ width: `${(ask.total / maxTotal) * 100}%` }}
                />
                <div className="text-red-500 font-mono">{ask.price.toFixed(2)}</div>
                <div className="text-right text-gray-300 font-mono">{ask.size.toFixed(4)}</div>
                <div className="text-right text-gray-400 font-mono">{ask.total.toFixed(4)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Spread */}
        <div className="px-4 py-3 bg-gray-800 border-y border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-white">${lastPrice.toFixed(2)}</span>
            <span className="text-xs text-gray-400">
              Spread: ${(asks[0]?.price - bids[0]?.price).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Bids */}
        <div className="flex-1 overflow-y-auto">
          {bids.slice(0, 10).map((bid, i) => (
            <div key={i} className="relative px-4 py-1 grid grid-cols-3 gap-2 text-xs hover:bg-gray-800">
              <div
                className="absolute right-0 top-0 bottom-0 bg-green-900 opacity-10"
                style={{ width: `${(bid.total / maxTotal) * 100}%` }}
              />
              <div className="text-green-500 font-mono">{bid.price.toFixed(2)}</div>
              <div className="text-right text-gray-300 font-mono">{bid.size.toFixed(4)}</div>
              <div className="text-right text-gray-400 font-mono">{bid.total.toFixed(4)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
