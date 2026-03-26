import { motion } from 'framer-motion';

export function Scene5() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
      style={{ background: 'rgba(2,6,23,0.5)' }}
      initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
      animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(16px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Logo icon */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 18 }}
        className="relative mb-8"
      >
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #6366F1, #06B6D4)' }}
        >
          {/* Shimmer */}
          <motion.div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)' }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
          />
          <span className="text-4xl font-bold text-white relative z-10" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            S
          </span>
        </div>

        {/* Glow under icon */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-4 blur-xl rounded-full"
          style={{ background: 'rgba(99,102,241,0.6)' }}
        />
      </motion.div>

      {/* App name */}
      <motion.h1
        className="text-6xl md:text-8xl font-bold tracking-tight mb-4"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: '#F8FAFC' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        Shopy Smart
      </motion.h1>

      {/* Gradient divider */}
      <motion.div
        className="w-24 h-[2px] rounded-full mb-6"
        style={{ background: 'linear-gradient(90deg, #6366F1, #06B6D4)' }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      />

      {/* Tagline */}
      <motion.p
        className="text-xl md:text-2xl font-light tracking-wider"
        style={{ fontFamily: "'Inter', sans-serif", color: '#94A3B8' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        Upgrade your shopping IQ.
      </motion.p>

      {/* Bottom floating badges */}
      <div className="flex gap-4 mt-10">
        {['App Store', 'Google Play'].map((store, i) => (
          <motion.div
            key={i}
            className="px-5 py-2 rounded-full text-sm font-medium"
            style={{
              fontFamily: "'Inter', sans-serif",
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#CBD5E1',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 + i * 0.15, duration: 0.6 }}
          >
            {store}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
