'use client';

import { motion } from 'framer-motion';

export default function HeroBackground() {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{ scale: 1.1 }}
      transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
      className="absolute inset-0"
      style={{
        backgroundImage: 'url(/images/hero-garment1.png)',
        backgroundSize: 'cover',
        backgroundPosition: '80% center',
        backgroundRepeat: 'no-repeat',
      }}
    />
  );
}
