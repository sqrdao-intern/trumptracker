import { TariffChart } from '../components/TariffChart';
import { RecentActions } from '../components/RecentActions';
import { motion } from 'motion/react';

export function Policy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Policy & Trade</h1>
        <p className="mt-2 text-sm text-gray-500">Recent executive actions and tariff implementations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[500px]">
          <RecentActions />
        </div>
        <div className="h-[500px]">
          <TariffChart />
        </div>
      </div>
    </motion.div>
  );
}
