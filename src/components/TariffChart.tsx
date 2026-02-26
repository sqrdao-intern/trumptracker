import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { tariffData } from '../data/mockData';

export function TariffChart() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[400px] flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-serif font-semibold text-gray-900">Active Tariffs by Country</h2>
        <p className="text-sm text-gray-500 mt-1">Estimated annual revenue impact in billions USD</p>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={tariffData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
            <YAxis dataKey="country" type="category" axisLine={false} tickLine={false} tick={{ fill: '#374151', fontSize: 14, fontWeight: 500 }} width={80} />
            <Tooltip 
              cursor={{ fill: '#F3F4F6' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`$${value}B`, 'Impact']}
            />
            <Bar dataKey="impact" radius={[0, 4, 4, 0]} barSize={32}>
              {tariffData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#E0162B' : index === 1 ? '#0052A5' : '#9CA3AF'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
