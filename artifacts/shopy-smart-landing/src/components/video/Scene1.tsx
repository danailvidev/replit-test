import { motion } from 'framer-motion';
import { charVariants, staggerConfigs } from '@/lib/video/animations';

export function Scene1() {
  const text = 'Shopy Smart';

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
      transition={{ duration: 1 }}
    >
      {/* Accent top line */}
      <motion.div
        className="w-16 h-1 rounded-full mb-8"
        style={{ background: 'linear-gradient(90deg, #6366F1, #06B6D4)' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />

      {/* Kinetic title */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: staggerConfigs.charMedium } }}
        className="flex text-7xl md:text-9xl font-bold tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#F8FAFC' }}
      >
        {text.split('').map((char, index) => (
          <motion.span key={index} variants={charVariants}>
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: 'easeOut' }}
        className="mt-8 text-xl md:text-2xl font-light tracking-widest uppercase"
        style={{ fontFamily: "'Inter', sans-serif", color: '#94A3B8', letterSpacing: '0.2em' }}
      >
        The intelligence behind your cart
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            background: i % 2 === 0 ? '#6366F1' : '#06B6D4',
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
}
