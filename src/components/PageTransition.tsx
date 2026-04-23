import React from 'react';
import { motion } from 'motion/react';

interface PageProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      {children}
    </motion.div>
  );
}
