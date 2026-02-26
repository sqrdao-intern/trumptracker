import { CabinetList } from '../components/CabinetList';
import { motion } from 'motion/react';

export function Government() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Government & Administration</h1>
        <p className="mt-2 text-sm text-gray-500">Key appointments and personnel changes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[600px]">
          <CabinetList />
        </div>
        {/* Placeholder for future government-related components */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[600px] flex items-center justify-center">
          <p className="text-gray-400 font-medium">Agency Budget Reductions (DOGE) - Coming Soon</p>
        </div>
      </div>
    </motion.div>
  );
}
