import { motion } from 'framer-motion';

const props = [
  { title: 'AI-Powered', sub: 'Real-time intelligence', icon: '🧠', color: '#6366F1' },
  { title: 'Smart Savings', sub: 'Best prices guaranteed', icon: '💸', color: '#10B981' },
  { title: 'Instant Analysis', sub: 'Results in seconds', icon: '⚡', color: '#06B6D4' },
];

export function Scene3() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20 px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
      transition={{ duration: 0.8 }}
    >
      <motion.p
        className="mb-10 text-sm uppercase tracking-[0.25em] font-medium"
        style={{ fontFamily: "'Inter', sans-serif", color: '#6366F1' }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        Why Shopy Smart
      </motion.p>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl justify-center">
        {props.map((prop, i) => (
          <motion.div
            key={i}
            className="flex-1 flex flex-col items-center text-center p-7 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${prop.color}40`,
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.2, type: 'spring', stiffness: 180, damping: 22 }}
          >
            {/* Icon */}
            <motion.div
              className="text-5xl mb-5"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
            >
              {prop.icon}
            </motion.div>

            <h3
              className="text-xl md:text-2xl font-bold mb-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#F8FAFC' }}
            >
              {prop.title}
            </h3>

            <p
              className="text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: '#64748B' }}
            >
              {prop.sub}
            </p>

            {/* Accent underline */}
            <motion.div
              className="mt-4 h-[2px] rounded-full w-12"
              style={{ background: prop.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5 + i * 0.2, duration: 0.6 }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
