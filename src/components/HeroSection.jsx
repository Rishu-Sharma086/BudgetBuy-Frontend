import { motion } from 'framer-motion';
import { Brain, Sparkles, ArrowRight, Shield, Zap, Globe } from 'lucide-react';

const badges = [
  { icon: Zap, text: 'Real-time Prices' },
  { icon: Brain, text: 'AI Powered' },
  { icon: Shield, text: 'Budget Safe' },
  { icon: Globe, text: 'Multi-source' },
];

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden px-4 lg:px-6 pt-8 pb-6">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(34,211,238,0.15) 0%, rgba(139,92,246,0.1) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }} />

      {/* Grid lines */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative z-10 max-w-3xl">
        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5"
          style={{
            background: 'rgba(34,211,238,0.06)',
            border: '1px solid rgba(34,211,238,0.2)',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1 h-1 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-[10px] font-mono text-cyan-400/80 tracking-widest">AI INTELLIGENCE ACTIVE</span>
          <Sparkles size={11} className="text-violet-400" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-display font-bold text-white leading-[1.05] mb-3"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          AI-Powered{' '}
          <span className="relative">
            <span className="relative z-10"
              style={{
                background: 'linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              Smart Shopping
            </span>
            <motion.span
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, #22d3ee, #8b5cf6)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            />
          </span>
          {' '}Assistant
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="font-body text-white/45 mb-5 leading-relaxed"
          style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)', maxWidth: '520px' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Enter your budget and shopping list. NOVA's intelligence engine scans thousands
          of products across all major platforms to find you the best value in seconds.
        </motion.p>

        {/* Badges */}
        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          {badges.map((badge, i) => (
            <motion.div
              key={badge.text}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              whileHover={{ scale: 1.04, borderColor: 'rgba(34,211,238,0.2)' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <badge.icon size={11} className="text-cyan-400/70" />
              <span className="text-[11px] font-mono text-white/40">{badge.text}</span>
            </motion.div>
          ))}

          <motion.a
            href="#optimizer"
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-display font-semibold text-cyan-400"
            style={{
              background: 'rgba(34,211,238,0.08)',
              border: '1px solid rgba(34,211,238,0.2)',
            }}
            whileHover={{ scale: 1.04, background: 'rgba(34,211,238,0.12)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            Get Started <ArrowRight size={11} />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
