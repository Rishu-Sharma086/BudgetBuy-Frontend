import { motion } from 'framer-motion';
import {
  Mic, TrendingUp, GitCompare, Star, MessageSquare,
  History, Heart, Lock, Sparkles
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'AI Shopping Chat',
    desc: 'Conversational AI to refine your shopping with natural language',
    color: 'violet',
    tag: 'Q2 2025',
  },
  {
    icon: Mic,
    title: 'Voice Assistant',
    desc: 'Hands-free shopping with voice commands and audio responses',
    color: 'cyan',
    tag: 'Q3 2025',
  },
  {
    icon: TrendingUp,
    title: 'Price Prediction',
    desc: 'ML-powered forecasting to tell you when prices will drop',
    color: 'emerald',
    tag: 'Q3 2025',
  },
  {
    icon: GitCompare,
    title: 'Smart Comparison',
    desc: 'Side-by-side AI analysis of similar products across all stores',
    color: 'amber',
    tag: 'Q4 2025',
  },
  {
    icon: Star,
    title: 'Trending Picks',
    desc: 'Real-time trending products curated by AI for your taste',
    color: 'rose',
    tag: 'Q4 2025',
  },
  {
    icon: Heart,
    title: 'Smart Wishlist',
    desc: 'Save items and get notified on price drops automatically',
    color: 'violet',
    tag: 'Q1 2026',
  },
  {
    icon: History,
    title: 'Purchase History',
    desc: 'Track spending patterns and get personalized budget tips',
    color: 'cyan',
    tag: 'Q1 2026',
  },
  {
    icon: Sparkles,
    title: 'Personalized AI',
    desc: 'Learning AI that adapts to your unique shopping preferences',
    color: 'emerald',
    tag: '2026',
  },
];

const colorMap = {
  cyan: { text: '#22d3ee', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.12)' },
  violet: { text: '#a78bfa', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.12)' },
  emerald: { text: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.12)' },
  amber: { text: '#fbbf24', bg: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.12)' },
  rose: { text: '#fb7185', bg: 'rgba(251,113,133,0.08)', border: 'rgba(251,113,133,0.12)' },
};

export default function FutureFeatures() {
  return (
    <motion.section
      className="mt-8 pt-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          <h2 className="font-display font-semibold text-white/50 text-sm tracking-wide">Coming to NOVA</h2>
        </div>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono text-violet-400/60"
          style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.12)' }}>
          <Lock size={9} />
          Roadmap
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {features.map((feature, i) => {
          const c = colorMap[feature.color];
          return (
            <motion.div
              key={feature.title}
              className="relative p-4 rounded-xl overflow-hidden cursor-not-allowed"
              style={{
                background: 'rgba(8,8,14,0.5)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.04 }}
              whileHover={{ borderColor: c.border, background: c.bg }}
            >
              {/* Lock overlay */}
              <div className="absolute top-2.5 right-2.5">
                <div className="text-[9px] font-mono px-1.5 py-0.5 rounded-md"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.2)' }}>
                  {feature.tag}
                </div>
              </div>

              <div className="w-7 h-7 rounded-lg flex items-center justify-center mb-3"
                style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                <feature.icon size={14} style={{ color: c.text, opacity: 0.7 }} />
              </div>

              <h3 className="font-display font-semibold text-xs text-white/40 mb-1">{feature.title}</h3>
              <p className="text-[11px] font-body text-white/20 leading-relaxed">{feature.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
