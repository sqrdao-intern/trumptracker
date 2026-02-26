import { cryptoHoldings } from '../data/mockData';
import { Bitcoin, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function CryptoTracker() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-serif font-semibold text-gray-900">Crypto Portfolio</h2>
          <p className="text-sm text-gray-500 mt-1">Known cryptocurrency and digital asset holdings</p>
        </div>
        <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full border border-gray-200 shadow-sm">Live Data</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-4">
          {cryptoHoldings.map((crypto, index) => (
            <div key={index} className="flex items-start justify-between p-4 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-amber-50 p-2 rounded-lg border border-amber-100 shadow-sm">
                  <Bitcoin className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{crypto.asset}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-medium text-gray-600">{crypto.amount}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-500">{crypto.wallet}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-semibold text-gray-900">{crypto.value}</span>
                <span className={`text-xs font-medium mt-1 flex items-center ${
                  crypto.change.startsWith('+') ? 'text-emerald-600' : 
                  crypto.change.startsWith('-') ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {crypto.change.startsWith('+') && <TrendingUp className="w-3 h-3 mr-1" />}
                  {crypto.change.startsWith('-') && <TrendingDown className="w-3 h-3 mr-1" />}
                  {!crypto.change.startsWith('+') && !crypto.change.startsWith('-') && <Minus className="w-3 h-3 mr-1" />}
                  {crypto.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
