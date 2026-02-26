import { familyHoldings } from '../data/mockData';
import { Building, TrendingUp, DollarSign, Briefcase } from 'lucide-react';
import { ReactNode } from 'react';

const typeIcons: Record<string, ReactNode> = {
  'Equity': <TrendingUp className="w-5 h-5 text-brand-blue" />,
  'Real Estate': <Building className="w-5 h-5 text-emerald-600" />,
  'Crypto': <DollarSign className="w-5 h-5 text-amber-500" />,
  'Private Equity': <Briefcase className="w-5 h-5 text-purple-600" />,
};

export function HoldingsList() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-serif font-semibold text-gray-900">Family Holdings & Investments</h2>
          <p className="text-sm text-gray-500 mt-1">Estimated values of major assets</p>
        </div>
        <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Updated Weekly</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-4">
          {familyHoldings.map((holding, index) => (
            <div key={index} className="flex items-start justify-between p-4 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                  {typeIcons[holding.type] || <DollarSign className="w-5 h-5 text-gray-500" />}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{holding.asset}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-medium text-gray-600">{holding.owner}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-500">{holding.type}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-semibold text-gray-900">{holding.value}</span>
                <span className={`text-xs font-medium mt-1 ${
                  holding.change.startsWith('+') ? 'text-emerald-600' : 
                  holding.change.startsWith('-') ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {holding.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
