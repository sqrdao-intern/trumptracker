import { recentActions } from '../data/mockData';
import { FileText, Shield, Zap, Building2, ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

const categoryIcons: Record<string, ReactNode> = {
  Immigration: <Shield className="w-5 h-5 text-brand-red" />,
  Trade: <Building2 className="w-5 h-5 text-brand-blue" />,
  Energy: <Zap className="w-5 h-5 text-amber-500" />,
  Government: <FileText className="w-5 h-5 text-gray-600" />,
};

export function RecentActions() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-serif font-semibold text-gray-900">Recent Actions</h2>
        <button className="text-sm font-medium text-brand-blue hover:text-brand-navy flex items-center transition-colors">
          View All <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="relative border-l-2 border-gray-100 ml-3 space-y-6 pb-4">
          {recentActions.map((action, index) => (
            <div key={action.id} className="relative pl-6">
              <span className="absolute -left-[11px] bg-white p-1 rounded-full border border-gray-200 shadow-sm">
                {categoryIcons[action.category]}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                <h3 className="font-medium text-gray-900">{action.title}</h3>
                <time className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded-md mt-1 sm:mt-0">
                  {new Date(action.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </time>
              </div>
              <p className="text-sm text-gray-600 mt-1">{action.description}</p>
              <span className="inline-block mt-2 text-xs font-medium px-2 py-1 bg-gray-100 text-gray-700 rounded-md">
                {action.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
