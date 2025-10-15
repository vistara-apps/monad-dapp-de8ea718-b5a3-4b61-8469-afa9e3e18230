'use client';

import { useState, useEffect } from 'react';
import { Position, Order } from '../types';
import { useAccount } from 'wagmi';

export function usePositions() {
  const { address, isConnected } = useAccount();
  const [positions, setPositions] = useState<Position[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [balance, setBalance] = useState({
    total: 0,
    available: 0,
    margin: 0,
  });

  useEffect(() => {
    if (!isConnected || !address) {
      setPositions([]);
      setOrders([]);
      setBalance({ total: 0, available: 0, margin: 0 });
      return;
    }

    // Mock positions
    const mockPositions: Position[] = [
      {
        id: '1',
        market: 'ETH/USD-PERP',
        side: 'long',
        size: 2.5,
        entryPrice: 2420.00,
        markPrice: 2450.50,
        liquidationPrice: 2100.00,
        margin: 1210.00,
        unrealizedPnl: 76.25,
        leverage: 5,
      },
    ];

    const mockOrders: Order[] = [
      {
        id: '1',
        market: 'ETH/USD-PERP',
        type: 'limit',
        side: 'buy',
        price: 2400.00,
        size: 1.0,
        filled: 0,
        status: 'open',
        timestamp: Date.now() - 300000,
      },
    ];

    setPositions(mockPositions);
    setOrders(mockOrders);
    setBalance({
      total: 10000,
      available: 8790,
      margin: 1210,
    });
  }, [address, isConnected]);

  return { positions, orders, balance };
}
