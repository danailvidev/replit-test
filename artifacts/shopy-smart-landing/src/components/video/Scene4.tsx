import { motion } from 'framer-motion';

const insights = [
  { text: '–20% on Tech', color: '#10B981', pos: { top: '10%', left: '5%' } },
  { text: 'Alternative found!', color: '#6366F1', pos: { bottom: '15%', right: '5%' } },
  { text: 'Price drop alert 🔔', color: '#F59E0B', pos: { top: '18%', right: '2%' } },
  { text: 'Best time to buy', color: '#06B6D4', pos: { bottom: '25%', left: '2%' } },
];

export function Scene4() {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(16px)' }}
      transition={{ duration: 0.9 }}
    >
      <div className="relative w-full max-w-3xl aspect-video flex items-center justify-center">
        {/* AI Core — brain emoji with glow */}
        <div className="relative flex items-center justify-center">
          {/* Pulsing outer ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 220,
              height: 220,
              background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
              border: '1px solid rgba(99,102,241,0.4)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Second ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 160,
              height: 160,
              border: '1px solid rgba(6,182,212,0.35)',
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            className="text-[6rem] md:text-[8rem] relative z-10"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.2 }}
          >
            🤖
          </motion.div>
        </div>

        {/* Floating insight cards */}
        {insights.map((card, i) => (
          <motion.div
            key={i}
            className="absolute px-4 py-2 rounded-xl text-sm font-medium"
            style={{
              ...card.pos,
              background: 'rgba(255,255,255,0.06)',
              border: `1px solid ${card.color}50`,
              color: card.color,
              fontFamily: "'Inter', sans-serif",
              backdropFilter: 'blur(8px)',
              whiteSpace: 'nowrap',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -8, 0],
            }}
            transition={{
              opacity: { delay: 0.6 + i * 0.3, duration: 0.5 },
              scale: { delay: 0.6 + i * 0.3, type: 'spring', stiffness: 300 },
              y: { duration: 3, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' },
            }}
          >
            {card.text}
          </motion.div>
        ))}
      </div>

      <motion.h2
        className="absolute bottom-[12%] text-3xl md:text-5xl font-bold"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#F8FAFC' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <span style={{ color: '#6366F1' }}>AI</span> in Action
      </motion.h2>
    </motion.div>
  );
}
