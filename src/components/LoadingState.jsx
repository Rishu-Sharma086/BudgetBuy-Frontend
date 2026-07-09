import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Network, Sparkles } from 'lucide-react';

const steps = [
  { icon: Database, label: 'Indexing product catalogs...', delay: 0 },
  { icon: Network, label: 'Querying 2,400+ sources...', delay: 0.4 },
  { icon: Cpu, label: 'Running price optimization...', delay: 0.8 },
  { icon: Brain, label: 'Generating AI insights...', delay: 1.2 },
];

function ShimmerCard() {
  return (
    <div className="cyber-card overflow-hidden">
      <div className="h-44 shimmer-bg" />
      <div className="p-4 space-y-2.5">
        <div className="h-4 rounded-lg w-3/4 shimmer-bg" />
        <div className="h-3 rounded-lg w-1/2 shimmer-bg" />
        <div className="h-8 rounded-xl mt-3 shimmer-bg" />
      </div>
    </div>
  );
}

export default function LoadingState() {
  return (
    <div className="space-y-6">
      {/* Processing indicator */}
      <motion.div
        className="relative overflow-hidden rounded-2xl p-5"
        style={{
          background: 'rgba(8,8,16,0.8)',
          border: '1px solid rgba(139,92,246,0.2)',
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-5">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)' }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Brain size={18} className="text-violet-400" />
          </motion.div>
          <div>
            <p className="font-display font-semibold text-white text-sm">NOVA is analyzing...</p>
            <p className="text-[10px] font-mono text-violet-400/50 tracking-widest">AI PROCESSING</p>
          </div>
          <div className="ml-auto flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-violet-400"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.delay }}
            >
              <motion.div
                className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.2)' }}
                animate={{ borderColor: ['rgba(139,92,246,0.2)', 'rgba(34,211,238,0.4)', 'rgba(139,92,246,0.2)'] }}
                transition={{ duration: 1.5, delay: step.delay, repeat: Infinity }}
              >
                <step.icon size={12} className="text-violet-400" />
              </motion.div>
              <span className="text-xs font-mono text-white/40">{step.label}</span>
              <motion.div
                className="ml-auto text-[10px] font-mono"
                initial={{ color: 'rgba(226,226,240,0.2)' }}
                animate={{ color: ['rgba(226,226,240,0.2)', 'rgba(34,211,238,0.8)', 'rgba(52,211,153,0.8)'] }}
                transition={{ duration: 1, delay: step.delay + 0.5 }}
              >
                <Sparkles size={10} />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #8b5cf6, #22d3ee)' }}
            initial={{ width: '5%' }}
            animate={{ width: '90%' }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>

      {/* Shimmer product cards */}
      <div>
        <div className="h-4 w-32 rounded-lg shimmer-bg mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <ShimmerCard />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
