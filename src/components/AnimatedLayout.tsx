import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const AnimatedLayout = ({ children }: { children: ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      style={{ padding: '2rem' }}
    >
      {children}
    </motion.div>
  );
};