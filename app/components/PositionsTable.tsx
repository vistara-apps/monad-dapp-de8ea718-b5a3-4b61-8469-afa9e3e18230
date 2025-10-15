'use client';

import { Position } from '../types';

interface PositionsTableProps {
  positions: Position[];
}

export function PositionsTable({ positions }: PositionsTableProps) {
  if (positions.length === 0) {
    return (
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 text-center">
        <p className="text-gray-400 text-sm">No open positions</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Market</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Side</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Size</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Entry Price</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Mark Price</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Liq. Price</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Margin</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">PnL</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {positions.map((position) => (
              <tr key={position.id} className="hover:bg-gray-800">
                <td className="px-4 py-3 text-sm text-white font-medium">{position.market}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                    position.side === 'long'
                      ? 'bg-green-900 text-green-400'
                      : 'bg-red-900 text-red-400'
                  }`}>
                    {position.side.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  {position.size.toFixed(4)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  ${position.entryPrice.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  ${position.markPrice.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-red-400 text-right font-mono">
                  ${position.liquidationPrice.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  ${position.margin.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className={`text-sm font-semibold ${
                    position.unrealizedPnl >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {position.unrealizedPnl >= 0 ? '+' : ''}${position.unrealizedPnl.toFixed(2)}
                  </div>
                  <div className={`text-xs ${
                    position.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {((position.unrealizedPnl / position.margin) * 100).toFixed(2)}%
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded">
                    Close
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
