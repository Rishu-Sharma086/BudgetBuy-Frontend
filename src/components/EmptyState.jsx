import { motion } from 'framer-motion';
import { ShoppingBag, Sparkles, ArrowLeft } from 'lucide-react';

export default function EmptyState() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      {/* Animated icon */}
      <motion.div
        className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{
          background: 'rgba(34,211,238,0.06)',
          border: '1px solid rgba(34,211,238,0.12)',
        }}
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(34,211,238,0)',
            '0 0 0 12px rgba(34,211,238,0.04)',
            '0 0 0 0 rgba(34,211,238,0)',
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ShoppingBag size={32} className="text-cyan-400/40" />
        </motion.div>
        <motion.div
          className="absolute -top-2 -right-2"
          animate={{ rotate: [0, 20, 0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles size={14} className="text-violet-400/60" />
        </motion.div>
      </motion.div>

      <h3 className="font-display font-semibold text-white/50 text-lg mb-2">
        Ready to optimize
      </h3>
      <p className="font-body text-sm text-white/25 text-center max-w-xs leading-relaxed mb-6">
        Set your budget, add items to your list, and let NOVA's AI find the best products across all major platforms.
      </p>

      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400/40">
        <ArrowLeft size={12} />
        Configure your shopping list to get started
      </div>

      {/* Decorative grid dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-400"
            style={{
              left: `${(i % 5) * 20 + 10}%`,
              top: `${Math.floor(i / 5) * 25 + 10}%`,
            }}
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
