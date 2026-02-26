import { MetricCard } from '../components/MetricCard';
import { MarketChart } from '../components/MarketChart';
import { keyMetrics } from '../data/mockData';
import { motion } from 'motion/react';

export function Overview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Executive Overview</h1>
          <p className="mt-2 text-sm text-gray-500">Key performance indicators and market summary.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-500">Data as of:</span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white border border-gray-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
            Live Updates
          </span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {keyMetrics.map((metric) => (
          <MetricCard 
            key={metric.id} 
            title={metric.title}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
            description={metric.description}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <MarketChart />
      </div>
    </motion.div>
  );
}
