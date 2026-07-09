import { motion } from 'framer-motion';
import { Wallet, ShoppingCart, TrendingDown, Star, Package, BarChart3 } from 'lucide-react';

function AnalyticsCard({ label, value, sub, icon: Icon, color, delay, progress }) {
  const colorMap = {
    cyan: { bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.15)', icon: '#22d3ee', bar: '#22d3ee' },
    violet: { bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.15)', icon: '#a78bfa', bar: '#8b5cf6' },
    emerald: { bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.15)', icon: '#34d399', bar: '#10b981' },
    amber: { bg: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.15)', icon: '#fbbf24', bar: '#f59e0b' },
    rose: { bg: 'rgba(251,113,133,0.08)', border: 'rgba(251,113,133,0.15)', icon: '#fb7185', bar: '#f43f5e' },
  };
  const c = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      className="relative p-4 rounded-2xl overflow-hidden"
      style={{ background: c.bg, border: `1px solid ${c.border}` }}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ y: -2, borderColor: c.icon + '40' }}
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${c.icon}, transparent)`,
          filter: 'blur(20px)',
        }} />

      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: c.bg, border: `1px solid ${c.border}` }}>
          <Icon size={15} style={{ color: c.icon }} />
        </div>
        {progress !== undefined && (
          <div className="text-[10px] font-mono" style={{ color: c.icon }}>
            {Math.round(progress)}%
          </div>
        )}
      </div>

      <div className="font-display font-bold text-white mb-0.5" style={{ fontSize: '1.2rem' }}>
        {value}
      </div>
      <div className="text-[11px] font-mono text-white/40">{label}</div>
      {sub && <div className="text-[10px] font-body mt-1" style={{ color: c.icon + 'cc' }}>{sub}</div>}

      {/* Progress bar */}
      {progress !== undefined && (
        <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: c.bar }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ delay: delay + 0.3, duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      )}
    </motion.div>
  );
}

export default function AnalyticsDashboard({ result, budget }) {
  if (!result) return null;

  const remaining = (Number(budget) || 0) - result.totalCost;
  const avgRating = result.selectedItems?.length
    ? result.selectedItems.reduce((s, i) => s + i.rating, 0) / result.selectedItems.length
    : 0;
  const savingsPercent = budget ? (remaining / Number(budget)) * 100 : 0;
  const spendPercent = budget ? (result.totalCost / Number(budget)) * 100 : 0;

  const cards = [
    {
      label: 'Total Budget',
      value: `₹${Number(budget).toLocaleString()}`,
      sub: 'Your limit',
      icon: Wallet,
      color: 'cyan',
      delay: 0.1,
    },
    {
      label: 'Total Cost',
      value: `₹${result.totalCost.toLocaleString()}`,
      sub: `${spendPercent.toFixed(0)}% of budget`,
      icon: ShoppingCart,
      color: 'violet',
      delay: 0.15,
      progress: Math.min(spendPercent, 100),
    },
    {
      label: 'Remaining',
      value: `₹${remaining.toLocaleString()}`,
      sub: remaining >= 0 ? 'Budget saved' : 'Over budget',
      icon: TrendingDown,
      color: remaining >= 0 ? 'emerald' : 'rose',
      delay: 0.2,
      progress: Math.max(0, savingsPercent),
    },
    {
      label: 'Avg Rating',
      value: avgRating.toFixed(1),
      sub: 'Quality score',
      icon: Star,
      color: 'amber',
      delay: 0.25,
      progress: (avgRating / 5) * 100,
    },
    {
      label: 'Products',
      value: result.selectedItems?.length || 0,
      sub: 'Items found',
      icon: Package,
      color: 'violet',
      delay: 0.3,
    },
    {
      label: 'Value Score',
      value: `${Math.min(99, Math.round((avgRating / 5) * 60 + (savingsPercent / 100) * 40))}`,
      sub: 'AI computed',
      icon: BarChart3,
      color: 'cyan',
      delay: 0.35,
      progress: Math.min(99, Math.round((avgRating / 5) * 60 + (savingsPercent / 100) * 40)),
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 size={15} className="text-cyan-400/60" />
        <h2 className="font-display font-semibold text-white/70 text-sm tracking-wide">Analytics Overview</h2>
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
        {cards.map(card => <AnalyticsCard key={card.label} {...card} />)}
      </div>
    </div>
  );
}
