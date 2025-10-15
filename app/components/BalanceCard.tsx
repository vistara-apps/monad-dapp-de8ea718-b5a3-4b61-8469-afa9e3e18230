'use client';

interface BalanceCardProps {
  balance: {
    total: number;
    available: number;
    margin: number;
  };
}

export function BalanceCard({ balance }: BalanceCardProps) {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
      <h3 className="text-sm font-semibold text-white mb-4">Account Balance</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Total Equity</span>
          <span className="text-lg font-bold text-white">${balance.total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Available</span>
          <span className="text-sm font-semibold text-green-500">${balance.available.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">In Margin</span>
          <span className="text-sm font-semibold text-blue-500">${balance.margin.toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-800">
        <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-md">
          Deposit Collateral
        </button>
      </div>
    </div>
  );
}
