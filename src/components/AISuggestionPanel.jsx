import { motion } from 'framer-motion';
import { Brain, Sparkles, ChevronRight, Zap } from 'lucide-react';

export default function AISuggestionPanel({ suggestion, isFallback }) {
  if (!suggestion) return null;

  // Parse suggestion into paragraphs for better display
  const lines = suggestion.split('. ').filter(Boolean);

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{
        background: 'rgba(8, 8, 16, 0.8)',
        border: '1px solid rgba(139, 92, 246, 0.2)',
      }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
            filter: 'blur(30px)',
            transform: 'translate(20%, -20%)',
          }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(34,211,238,0.4) 0%, transparent 70%)',
            filter: 'blur(30px)',
            transform: 'translate(-20%, 20%)',
          }} />
        {/* Scan line animation */}
        <motion.div
          className="absolute inset-x-0 h-px opacity-30"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.8), transparent)' }}
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Header */}
      <div className="relative flex items-center gap-3 px-5 pt-5 pb-4"
        style={{ borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
        <div className="relative w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(34,211,238,0.15))',
            border: '1px solid rgba(139,92,246,0.3)',
          }}>
          <Brain size={16} className="text-violet-400" />
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{ background: 'rgba(139,92,246,0.2)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-white text-sm">NOVA Intelligence</h3>
            <Sparkles size={12} className="text-violet-400" />
          </div>
          <p className="text-[10px] font-mono text-violet-400/50 tracking-widest">AI RECOMMENDATION</p>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg"
          style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.15)' }}>
          {isFallback ? (
            <>
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="text-[9px] font-mono text-amber-400/70">DEMO MODE</span>
            </>
          ) : (
            <>
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-violet-400"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[9px] font-mono text-violet-400/70">LIVE AI</span>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="relative p-5">
        {/* Quote mark */}
        <div className="text-5xl font-serif text-violet-400/10 leading-none mb-2 -mt-2">"</div>

        <div className="space-y-2">
          {lines.slice(0, 4).map((line, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              {i === 0 && <Zap size={12} className="text-cyan-400 mt-1 flex-shrink-0" />}
              {i !== 0 && <ChevronRight size={12} className="text-violet-400/40 mt-1 flex-shrink-0" />}
              <p className="font-body text-sm leading-relaxed"
                style={{ color: i === 0 ? 'rgba(226,226,240,0.85)' : 'rgba(226,226,240,0.55)' }}>
                {line}{line.endsWith('.') ? '' : '.'}
              </p>
            </motion.div>
          ))}
        </div>

        {/* AI metrics row */}
        <motion.div
          className="mt-4 pt-4 flex items-center gap-4"
          style={{ borderTop: '1px solid rgba(139,92,246,0.08)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { label: 'Confidence', value: '94%', color: '#34d399' },
            { label: 'Sources', value: '2,400+', color: '#22d3ee' },
            { label: 'Latency', value: '<2s', color: '#a78bfa' },
          ].map(metric => (
            <div key={metric.label} className="flex-1">
              <div className="font-display font-bold text-sm" style={{ color: metric.color }}>
                {metric.value}
              </div>
              <div className="text-[10px] font-mono text-white/25">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
