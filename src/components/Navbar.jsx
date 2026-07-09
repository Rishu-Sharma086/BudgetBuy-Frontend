import { motion } from 'framer-motion';
import { Menu, Bell, Search, Cpu, RefreshCw } from 'lucide-react';

export default function Navbar({ onMenuOpen, onReset, hasResults }) {
  return (
    <motion.header
      className="sticky top-0 z-30 flex items-center gap-4 px-4 lg:px-6 h-14"
      style={{
        background: 'rgba(5, 5, 8, 0.8)',
        borderBottom: '1px solid rgba(34,211,238,0.06)',
        backdropFilter: 'blur(20px)',
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <button
        className="lg:hidden text-white/50 hover:text-white transition-colors"
        onClick={onMenuOpen}
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-white/25 tracking-widest hidden sm:block">NOVA</span>
        <span className="text-white/15 hidden sm:block">/</span>
        <div className="flex items-center gap-1.5">
          <Cpu size={13} className="text-cyan-400/60" />
          <span className="text-sm font-display font-medium text-white/60">Shopping Optimizer</span>
        </div>
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2">
        {/* Search hint */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-white/25"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Search size={12} />
          <span>Search products...</span>
          <kbd className="text-[9px] px-1 py-0.5 rounded"
            style={{ background: 'rgba(255,255,255,0.06)' }}>⌘K</kbd>
        </div>

        {hasResults && (
          <motion.button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-white/40 hover:text-cyan-400 transition-colors"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <RefreshCw size={12} />
            <span>New Search</span>
          </motion.button>
        )}

        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg text-white/40 hover:text-white transition-colors"
          style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
          <Bell size={15} />
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400" />
        </button>

        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-void font-display"
          style={{ background: 'linear-gradient(135deg, #22d3ee, #8b5cf6)' }}>
          U
        </div>
      </div>
    </motion.header>
  );
}
