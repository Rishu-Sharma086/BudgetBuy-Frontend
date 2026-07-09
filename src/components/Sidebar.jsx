import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  ShoppingBag,
  BarChart3,
  Heart,
  History,
  Mic,
  TrendingUp,
  GitCompare,
  Star,
  MessageSquare,
  Settings,
  HelpCircle,
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

const navItems = [
  {
    icon: ShoppingBag,
    label: 'Shopping Optimizer',
    page: 'dashboard',
    badge: 'LIVE'
  },
  {
    icon: BarChart3,
    label: 'Analytics',
    page: 'analytics',
    badge: null
  },
  {
    icon: Heart,
    label: 'Wishlist',
    badge: '12',
    future: true
  },
  {
    icon: History,
    label: 'History',
    future: true
  },
  {
    icon: MessageSquare,
    label: 'AI Chatbot',
    badge: 'BETA',
    future: true
  },
];

const futureItems = [
  { icon: Mic, label: 'Voice Assistant' },
  { icon: TrendingUp, label: 'Price Prediction' },
  { icon: GitCompare, label: 'Smart Compare' },
  { icon: Star, label: 'Trending Picks' },
];

export default function Sidebar({
  isOpen,
  onClose,
  activePage,
  setActivePage
}) {
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed left-0 top-0 h-full w-64 z-50 flex flex-col
          lg:relative lg:translate-x-0 lg:flex
          ${isOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'}
          transition-transform duration-300`}
        style={{
          background: 'rgba(8, 8, 14, 0.95)',
          borderRight: '1px solid rgba(34,211,238,0.08)',
          backdropFilter: 'blur(30px)',
        }}
      >
        {/* Logo */}
        <div className="p-6 pb-4">

          <div className="flex items-center justify-between mb-1">

            <motion.div
              className="flex items-center gap-2.5"
              whileHover={{ scale: 1.02 }}
            >

              <div
                className="relative w-8 h-8 flex items-center justify-center rounded-lg"
                style={{
                  background:
                    'linear-gradient(135deg, #22d3ee20, #8b5cf620)',
                  border:
                    '1px solid rgba(34,211,238,0.3)'
                }}
              >
                <Zap
                  size={16}
                  className="text-cyan-400"
                />
              </div>

              <div>
                <span className="font-display font-bold text-white text-lg tracking-tight">
                  BudgetBuy
                </span>

                <div className="text-[9px] font-mono text-cyan-400/60 tracking-widest -mt-1">
                  PRODUCT INTELLIGENCE
                </div>
              </div>

            </motion.div>

            <button
              onClick={onClose}
              className="lg:hidden text-white/40 hover:text-white"
            >
              <X size={18} />
            </button>

          </div>

          <div
            className="flex items-center gap-1.5 mt-3 px-2.5 py-1.5 rounded-lg"
            style={{
              background:
                'rgba(34,211,238,0.05)',
              border:
                '1px solid rgba(34,211,238,0.1)'
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-[10px] font-mono text-emerald-400/80 tracking-widest">
              SYSTEM ONLINE
            </span>
          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 overflow-y-auto">

          <div className="mb-2">

            <p className="text-[9px] font-mono text-white/20 tracking-widest px-3 mb-2 uppercase">
              Core
            </p>

            {navItems.map((item, i) => (

              <motion.button
                key={item.label}
                onClick={() => {

                  if (item.future) return;

                  setActivePage(item.page);

                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-left transition-all duration-200
                  ${
                    activePage === item.page
                      ? 'text-cyan-400'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                style={
                  activePage === item.page
                    ? {
                        background:
                          'rgba(34,211,238,0.08)',
                        border:
                          '1px solid rgba(34,211,238,0.15)',
                      }
                    : {
                        border:
                          '1px solid transparent',
                      }
                }
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.05
                }}
              >
                <item.icon size={16} />

                <span className="font-body text-sm font-medium flex-1">
                  {item.label}
                </span>

                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md tracking-widest
                    ${
                      item.badge === 'LIVE'
                        ? 'text-emerald-400 bg-emerald-400/10'
                        : item.badge === 'BETA'
                        ? 'text-violet-400 bg-violet-400/10'
                        : 'text-white/40 bg-white/5'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {activePage === item.page && (
                  <ChevronRight
                    size={12}
                    className="text-cyan-400/60"
                  />
                )}

              </motion.button>

            ))}
          </div>

          {/* Future Features */}
          <div className="mt-4 mb-2">

            <p className="text-[9px] font-mono text-white/20 tracking-widest px-3 mb-2 uppercase">
              Coming Soon
            </p>

            {futureItems.map((item, i) => (

              <motion.div
                key={item.label}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1"
                style={{
                  border:
                    '1px solid transparent'
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.3 + i * 0.05
                }}
              >
                <item.icon
                  size={15}
                  className="text-white/20"
                />

                <span className="font-body text-sm text-white/25">
                  {item.label}
                </span>

                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/10" />

              </motion.div>

            ))}
          </div>

        </nav>

        {/* Footer */}
        <div
          className="p-4 border-t"
          style={{
            borderColor:
              'rgba(255,255,255,0.05)'
          }}
        >

          <div className="flex items-center gap-2 mb-3">

            <button className="btn-ghost text-xs flex items-center gap-1.5">
              <Settings size={13} />
              Settings
            </button>

            <button className="btn-ghost text-xs flex items-center gap-1.5">
              <HelpCircle size={13} />
              Help
            </button>

          </div>

          <div className="flex items-center gap-2.5">

            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-void"
              style={{
                background:
                  'linear-gradient(135deg, #22d3ee, #8b5cf6)'
              }}
            >
              U
            </div>

            <div className="flex-1 min-w-0">

              <p className="text-xs font-medium text-white/70 truncate">
                User
              </p>

              <p className="text-[10px] font-mono text-white/30">
                Pro Plan
              </p>

            </div>

            <Sparkles
              size={13}
              className="text-violet-400"
            />

          </div>

        </div>

      </motion.aside>
    </>
  );
}