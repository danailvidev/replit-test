import { motion } from 'framer-motion';

export function Scene2() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Cart visualization */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
        {/* Glowing ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)',
            border: '1px solid rgba(6,182,212,0.3)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Cart emoji / icon */}
        <motion.div
          className="text-[7rem] md:text-[9rem] relative z-10"
          initial={{ y: 30, scale: 0.8, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.3 }}
        >
          🛒
        </motion.div>

        {/* Scanning laser */}
        <motion.div
          className="absolute left-[10%] right-[10%] h-[2px] rounded-full z-20"
          style={{
            background: 'linear-gradient(90deg, transparent, #06B6D4, transparent)',
            boxShadow: '0 0 12px rgba(6,182,212,0.8)',
          }}
          initial={{ top: '5%', opacity: 0 }}
          animate={{ top: ['5%', '95%', '5%'], opacity: [0, 1, 1, 0, 0, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />

        {/* Data point sparks */}
        {[
          { angle: 0, label: '$42.50' },
          { angle: 72, label: '3 items' },
          { angle: 144, label: 'AI ready' },
          { angle: 216, label: 'Scan OK' },
          { angle: 288, label: '↑ 12%' },
        ].map((pt, i) => {
          const rad = (pt.angle * Math.PI) / 180;
          const r = 150;
          return (
            <motion.div
              key={i}
              className="absolute text-xs font-mono px-2 py-1 rounded-lg"
              style={{
                left: `calc(50% + ${Math.cos(rad) * r}px)`,
                top: `calc(50% + ${Math.sin(rad) * r}px)`,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(99,102,241,0.4)',
                color: '#06B6D4',
                fontFamily: "'JetBrains Mono', monospace",
                whiteSpace: 'nowrap',
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.18, type: 'spring', stiffness: 300, damping: 20 }}
            >
              {pt.label}
            </motion.div>
          );
        })}
      </div>

      <motion.h2
        className="mt-10 text-4xl md:text-6xl font-bold text-center"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#F8FAFC' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
      >
        Deep Cart{' '}
        <span style={{ color: '#06B6D4' }}>Analysis</span>
      </motion.h2>
    </motion.div>
  );
}
