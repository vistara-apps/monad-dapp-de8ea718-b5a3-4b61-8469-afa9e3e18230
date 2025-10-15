'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { useEffect } from 'react';

export function Header() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  useEffect(() => {
    if (isConnected && chain?.id !== monadTestnet.id) {
      switchChain({ chainId: monadTestnet.id });
    }
  }, [isConnected, chain, switchChain]);

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-white">MonadPerpDEX</h1>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-white text-sm">Trade</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm">Portfolio</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm">Markets</a>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {isConnected && chain && (
              <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-gray-800 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-300">{chain.name}</span>
              </div>
            )}
            
            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 shadow-md"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="px-3 py-2 bg-gray-800 rounded-lg">
                  <span className="text-sm font-mono text-gray-300">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </span>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-gray-800 text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-700"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
