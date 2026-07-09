import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ChevronRight, Grid3X3, List, Filter } from 'lucide-react';

import ShoppingForm from '../components/ShoppingForm';
import ProductCard from '../components/ProductCard';
import AISuggestionPanel from '../components/AISuggestionPanel';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import ShoppingCharts from '../components/ShoppingCharts';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import FutureFeatures from '../components/FutureFeatures';
import HeroSection from '../components/HeroSection';

import { useShoppingOptimizer, useShoppingItems } from '../hooks/useShoppingOptimizer';

export default function Dashboard({
  setHasResults,
  setAnalyticsData
}) { 
  const [budget, setBudget] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('rating');

  const { items, addItem, removeItem, updateItem, clearItems, validItems } = useShoppingItems();
  const { loading, result, error, isFallback, optimize, reset } = useShoppingOptimizer();

  useEffect(() => {

  if(result){

    setHasResults(true);

    if(result.analytics){

      setAnalyticsData(
        result.analytics
      );
    }
  }

}, [
  result,
  setHasResults,
  setAnalyticsData
]);

  const handleSubmit = () => {
    optimize(budget, validItems);
  };

  const handleReset = () => {

  reset();

  clearItems();

  setBudget('');

  setHasResults(false);

  setAnalyticsData(null);
};

  const sortedProducts = result?.selectedItems ? [...result.selectedItems].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    return 0;
  }) : [];

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Hero */}
      <HeroSection />

      <div className="px-4 lg:px-6 pb-8">
        <div className="flex flex-col xl:flex-row gap-5">

          {/* LEFT: Form */}
          <div className="xl:w-80 flex-shrink-0">
            <ShoppingForm
              items={items}
              budget={budget}
              setBudget={setBudget}
              onAddItem={addItem}
              onRemoveItem={removeItem}
              onUpdateItem={updateItem}
              onSubmit={handleSubmit}
              loading={loading}
              validItemCount={validItems.length}
            />
          </div>

          {/* RIGHT: Results */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <LoadingState />
                </motion.div>
              ) : error ? (
                <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ErrorState message={error} onRetry={handleSubmit} />
                </motion.div>
              ) : result ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Fallback notice */}
                  {isFallback && (
                    <motion.div
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-mono"
                      style={{
                        background: 'rgba(251,191,36,0.06)',
                        border: '1px solid rgba(251,191,36,0.15)',
                        color: 'rgba(251,191,36,0.7)',
                      }}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      Demo mode — backend unavailable. Showing sample data. Connect Spring Boot on :8080 to go live.
                    </motion.div>
                  )}

                  {/* AI Panel */}
                  <AISuggestionPanel suggestion={result.suggestion} isFallback={isFallback} />

                  {/* Analytics */}
                  <AnalyticsDashboard
    result={result}
    budget={budget}
/>

{result?.analytics && (
  <div className="hidden">
    {setAnalyticsData(
      result.analytics
    )}
  </div>
)}

                  {/* Charts */}
                  <ShoppingCharts result={result} budget={budget} />

                  {/* Products */}
                  <div>
                    {/* Products header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Package size={14} className="text-cyan-400/60" />
                        <h2 className="font-display font-semibold text-white/70 text-sm">
                          Recommended Products
                        </h2>
                        <div className="tag-cyber">{sortedProducts.length}</div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Sort */}
                        <div className="flex items-center gap-1.5">
                          <Filter size={11} className="text-white/25" />
                          <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                            className="text-[11px] font-mono text-white/40 outline-none cursor-pointer"
                            style={{
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.08)',
                              borderRadius: '8px',
                              padding: '4px 8px',
                            }}
                          >
                            <option value="rating">Top Rated</option>
                            <option value="price_asc">Price: Low</option>
                            <option value="price_desc">Price: High</option>
                          </select>
                        </div>

                        {/* View toggle */}
                        <div className="flex rounded-lg overflow-hidden"
                          style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                          {[
                            { mode: 'grid', icon: Grid3X3 },
                            { mode: 'list', icon: List },
                          ].map(({ mode, icon: Icon }) => (
                            <button
                              key={mode}
                              onClick={() => setViewMode(mode)}
                              className="w-7 h-7 flex items-center justify-center transition-all"
                              style={{
                                background: viewMode === mode ? 'rgba(34,211,238,0.1)' : 'transparent',
                                color: viewMode === mode ? '#22d3ee' : 'rgba(255,255,255,0.25)',
                              }}
                            >
                              <Icon size={12} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Products grid/list */}
                    <motion.div
                      className={viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                        : 'space-y-3'
                      }
                      layout
                    >
                      <AnimatePresence>
                        {sortedProducts.map((product, i) => (
                          <ProductCard
                            key={product.name + i}
                            product={product}
                            index={i}
                            viewMode={viewMode}
                          />
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  </div>

                  {/* Future features */}
                  <FutureFeatures />
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="cyber-card">
                    <EmptyState />
                    <div className="px-5 pb-5">
                      <FutureFeatures />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
