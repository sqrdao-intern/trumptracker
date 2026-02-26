import { cn } from '../utils/cn';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'motion/react';

interface MetricCardProps {
  id?: string;
  key?: string | number;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  description: string;
  className?: string;
}

export function MetricCard({ title, value, change, trend, description, className }: MetricCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn("bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow", className)}
    >
      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">{title}</h3>
      <div className="flex items-end gap-3 mb-2">
        <span className="text-3xl font-serif font-semibold text-gray-900">{value}</span>
        <div className={cn(
          "flex items-center text-sm font-medium mb-1",
          trend === 'up' ? "text-emerald-600" : trend === 'down' ? "text-red-600" : "text-gray-500"
        )}>
          {trend === 'up' && <TrendingUp className="w-4 h-4 mr-1" />}
          {trend === 'down' && <TrendingDown className="w-4 h-4 mr-1" />}
          {trend === 'neutral' && <Minus className="w-4 h-4 mr-1" />}
          {change}
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-auto">{description}</p>
    </motion.div>
  );
}
