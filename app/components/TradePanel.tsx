'use client';

import { useState } from 'react';
import { useAccount, useSendTransaction, useSwitchChain } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';

interface TradePanelProps {
  market: string;
  lastPrice: number;
}

export function TradePanel({ market, lastPrice }: TradePanelProps) {
  const { address, isConnected, chain } = useAccount();
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit');
  const [price, setPrice] = useState(lastPrice.toString());
  const [size, setSize] = useState('');
  const [leverage, setLeverage] = useState(10);

  const handleTrade = async () => {
    if (!isConnected) return;
    
    if (chain?.id !== monadTestnet.id) {
      await switchChain({ chainId: monadTestnet.id });
    }

    // Simulate trade transaction
    sendTransaction({
      to: '0x0000000000000000000000000000000000000000',
      value: parseEther('0.001'),
    });
  };

  const total = parseFloat(price || '0') * parseFloat(size || '0');
  const margin = total / leverage;

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 h-full flex flex-col">
      <div className="px-4 py-3 border-b border-gray-800">
        <div className="flex space-x-2">
          <button
            onClick={() => setSide('buy')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              side === 'buy'
                ? 'bg-green-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            Long
          </button>
          <button
            onClick={() => setSide('sell')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              side === 'sell'
                ? 'bg-red-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            Short
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        <div className="flex space-x-2">
          <button
            onClick={() => setOrderType('limit')}
            className={`flex-1 px-3 py-1.5 rounded text-xs font-medium ${
              orderType === 'limit'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Limit
          </button>
          <button
            onClick={() => setOrderType('market')}
            className={`flex-1 px-3 py-1.5 rounded text-xs font-medium ${
              orderType === 'market'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Market
          </button>
        </div>

        {orderType === 'limit' && (
          <div>
            <label className="block text-xs text-gray-400 mb-2">Price (USD)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
              placeholder="0.00"
            />
          </div>
        )}

        <div>
          <label className="block text-xs text-gray-400 mb-2">Size</label>
          <input
            type="number"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-gray-400">Leverage</label>
            <span className="text-sm font-semibold text-white">{leverage}x</span>
          </div>
          <input
            type="range"
            min="1"
            max="50"
            value={leverage}
            onChange={(e) => setLeverage(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">1x</span>
            <span className="text-xs text-gray-500">50x</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-gray-800">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Total</span>
            <span className="text-white font-mono">${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Margin Required</span>
            <span className="text-white font-mono">${margin.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Est. Liq. Price</span>
            <span className="text-red-400 font-mono">
              ${(parseFloat(price || '0') * (side === 'buy' ? 0.8 : 1.2)).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-800">
        {!isConnected ? (
          <button
            disabled
            className="w-full px-4 py-3 bg-gray-700 text-gray-400 rounded-lg text-sm font-medium cursor-not-allowed"
          >
            Connect Wallet to Trade
          </button>
        ) : (
          <button
            onClick={handleTrade}
            disabled={!size || (orderType === 'limit' && !price)}
            className={`w-full px-4 py-3 rounded-lg text-sm font-medium shadow-md transition-colors ${
              side === 'buy'
                ? 'bg-green-600 hover:bg-green-700 text-white disabled:bg-gray-700 disabled:text-gray-400'
                : 'bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-700 disabled:text-gray-400'
            }`}
          >
            {side === 'buy' ? 'Open Long' : 'Open Short'}
          </button>
        )}
      </div>
    </div>
  );
}
