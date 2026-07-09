import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Trash2, ShoppingCart, Loader2,
  IndianRupee, Package, Sparkles, ChevronUp, ChevronDown
} from 'lucide-react';

const suggestions = [
  'black tshirt', 'basmati rice 5kg', 'olive oil', 'protein powder',
  'laptop bag', 'running shoes', 'coffee beans', 'face wash', 'hdmi cable'
];

export default function ShoppingForm({
  items, budget, setBudget,
  onAddItem, onRemoveItem, onUpdateItem,
  onSubmit, loading, validItemCount
}) {
  return (
    <motion.div
      id="optimizer"
      className="cyber-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4"
        style={{ borderBottom: '1px solid rgba(34,211,238,0.06)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)' }}>
            <ShoppingCart size={15} className="text-cyan-400" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-white text-sm">Shopping List</h2>
            <p className="text-[10px] font-mono text-white/30">Configure your request</p>
          </div>
        </div>
        <div className="tag-cyber">
          <Package size={10} />
          {validItemCount} item{validItemCount !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Budget Input */}
        <div>
          <label className="block text-xs font-mono text-white/40 mb-2 tracking-widest uppercase">
            Budget Limit
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-cyan-400/50">
              <IndianRupee size={14} />
            </div>
            <input
              type="number"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              placeholder="Enter budget..."
              className="input-cyber pl-8"
              min="0"
            />
            {budget && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-white/25">
                ₹{Number(budget).toLocaleString()}
              </div>
            )}
          </div>

          {/* Quick budget pills */}
          <div className="flex gap-2 mt-2">
            {[500, 1000, 2000, 5000].map(val => (
              <button
                key={val}
                onClick={() => setBudget(val)}
                className={`text-[10px] font-mono px-2.5 py-1 rounded-lg transition-all duration-200
                  ${Number(budget) === val
                    ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/20'
                    : 'text-white/30 border border-white/05 hover:text-white/50 hover:border-white/10'}`}
              >
                ₹{val >= 1000 ? `${val/1000}k` : val}
              </button>
            ))}
          </div>
        </div>

        {/* Items List */}
        <div>
          <label className="block text-xs font-mono text-white/40 mb-2.5 tracking-widest uppercase">
            Items
          </label>

          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                className="mb-2.5"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                layout
              >
                <div className="flex items-center gap-2.5">
                  {/* Item number */}
                  <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 text-[10px] font-mono text-white/25"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* Name input */}
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={item.name}
                      onChange={e => onUpdateItem(item.id, 'name', e.target.value)}
                      placeholder="Item name..."
                      className="input-cyber text-sm w-full"
                      style={{ paddingTop: '9px', paddingBottom: '9px' }}
                    />
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center rounded-xl overflow-hidden flex-shrink-0"
                    style={{ background: 'rgba(10,10,18,0.6)', border: '1px solid rgba(34,211,238,0.1)' }}>
                    <button
                      onClick={() => onUpdateItem(item.id, 'quantity', Math.max(1, item.quantity - 1))}
                      className="w-8 h-9 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/05 transition-colors"
                    >
                      <ChevronDown size={13} />
                    </button>
                    <span className="w-8 text-center text-sm font-mono text-white/80">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateItem(item.id, 'quantity', item.quantity + 1)}
                      className="w-8 h-9 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/05 transition-colors"
                    >
                      <ChevronUp size={13} />
                    </button>
                  </div>

                  {/* Delete */}
                  {items.length > 1 && (
                    <motion.button
                      onClick={() => onRemoveItem(item.id)}
                      className="w-9 h-9 flex items-center justify-center rounded-lg flex-shrink-0 text-white/25 hover:text-rose-400 hover:bg-rose-400/08 transition-all duration-200"
                      style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Trash2 size={13} />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add item button */}
          <motion.button
            onClick={onAddItem}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-white/40 hover:text-cyan-400 transition-all duration-200 mt-1"
            style={{ border: '1px dashed rgba(34,211,238,0.12)' }}
            whileHover={{ borderColor: 'rgba(34,211,238,0.3)', background: 'rgba(34,211,238,0.03)' }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus size={14} />
            Add another item
          </motion.button>
        </div>

        {/* Suggestions */}
        <div>
          <p className="text-[10px] font-mono text-white/25 mb-2 tracking-widest">QUICK ADD</p>
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map(s => (
              <motion.button
                key={s}
                onClick={() => {
                  const emptyItem = items.find(i => !i.name.trim());
                  if (emptyItem) {
                    onUpdateItem(emptyItem.id, 'name', s);
                  } else {
                    onAddItem();
                    setTimeout(() => onUpdateItem(Date.now(), 'name', s), 50);
                  }
                }}
                className="text-[11px] font-mono px-2.5 py-1 rounded-lg text-white/30 transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                whileHover={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.12)' }}
                whileTap={{ scale: 0.95 }}
              >
                + {s}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <motion.button
          onClick={onSubmit}
          disabled={loading || !budget || validItemCount === 0}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-display font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
          style={{
            background: loading || !budget || validItemCount === 0
              ? 'rgba(34,211,238,0.15)'
              : 'linear-gradient(135deg, #22d3ee, #8b5cf6)',
            boxShadow: loading || !budget || validItemCount === 0
              ? 'none'
              : '0 4px 24px rgba(34,211,238,0.3)',
          }}
          whileHover={!loading && budget && validItemCount > 0 ? {
            scale: 1.01,
            boxShadow: '0 8px 36px rgba(34,211,238,0.45)',
          } : {}}
          whileTap={!loading && budget && validItemCount > 0 ? { scale: 0.99 } : {}}
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span className="text-void">Optimize My Shopping</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
