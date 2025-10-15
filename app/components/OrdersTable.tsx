'use client';

import { Order } from '../types';

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-8 text-center">
        <p className="text-gray-400 text-sm">No open orders</p>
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
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Type</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Side</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Price</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Size</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Filled</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-800">
                <td className="px-4 py-3 text-sm text-white font-medium">{order.market}</td>
                <td className="px-4 py-3 text-sm text-gray-300 capitalize">{order.type}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                    order.side === 'buy'
                      ? 'bg-green-900 text-green-400'
                      : 'bg-red-900 text-red-400'
                  }`}>
                    {order.side.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  ${order.price.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  {order.size.toFixed(4)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-300 text-right font-mono">
                  {order.filled.toFixed(4)}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                    order.status === 'open'
                      ? 'bg-blue-900 text-blue-400'
                      : order.status === 'filled'
                      ? 'bg-green-900 text-green-400'
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {order.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium rounded">
                    Cancel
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
