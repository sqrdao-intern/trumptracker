import { HoldingsList } from '../components/HoldingsList';
import { WealthDistributionChart } from '../components/WealthDistributionChart';
import { CryptoTracker } from '../components/CryptoTracker';
import { motion } from 'motion/react';

export function Holdings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Family Holdings & Wealth</h1>
        <p className="mt-2 text-sm text-gray-500">Estimated value and distribution of personal and family assets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="h-[500px]">
          <HoldingsList />
        </div>
        <div className="h-[500px]">
          <WealthDistributionChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[400px]">
          <CryptoTracker />
        </div>
      </div>
    </motion.div>
  );
}
