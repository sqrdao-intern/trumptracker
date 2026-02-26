import { cabinetMembers } from '../data/mockData';
import { CheckCircle2, Clock } from 'lucide-react';

export function CabinetList() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-serif font-semibold text-gray-900">Key Appointments</h2>
        <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Updated Today</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-4">
          {cabinetMembers.map((member, index) => (
            <div key={index} className="flex items-start justify-between p-4 rounded-lg border border-gray-50 hover:bg-gray-50 transition-colors">
              <div>
                <h3 className="font-medium text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{member.role}</p>
              </div>
              <div className="flex flex-col items-end">
                <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
                  member.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {member.status === 'Confirmed' ? (
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                  ) : (
                    <Clock className="w-3 h-3 mr-1" />
                  )}
                  {member.status}
                </div>
                <span className="text-xs text-gray-400 mt-1">{member.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="w-full mt-4 py-2 text-sm font-medium text-brand-blue hover:text-brand-navy transition-colors border-t border-gray-100 pt-4">
        View Full Cabinet
      </button>
    </div>
  );
}
