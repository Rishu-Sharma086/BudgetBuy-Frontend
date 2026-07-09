import { motion } from 'framer-motion';
import { Star, ExternalLink, Store, ShoppingBag, BadgeCheck } from 'lucide-react';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={11}
          fill={i <= Math.floor(rating) ? '#fbbf24' : i <= rating ? '#fbbf2480' : 'transparent'}
          stroke={i <= rating ? '#fbbf24' : '#fbbf2430'}
        />
      ))}
      <span className="text-[11px] font-mono text-amber-400/70 ml-0.5">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product, index }) {
  const ratingColor = product.rating >= 4.5 ? '#34d399' : product.rating >= 4 ? '#fbbf24' : '#fb7185';

  return (
    <motion.div
      className="cyber-card group cursor-pointer overflow-hidden"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.07, type: 'spring', stiffness: 300, damping: 25 }}
      layout
    >
      {/* Product image */}
      <div className="relative overflow-hidden h-44"
        style={{ background: 'rgba(10,10,18,0.6)' }}>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={e => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center text-white/10"
          style={{ display: 'none' }}>
          <ShoppingBag size={40} />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(5,5,8,0.7), transparent)' }} />

        {/* Rating badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono font-bold"
          style={{
            background: 'rgba(5,5,8,0.8)',
            border: `1px solid ${ratingColor}30`,
            color: ratingColor,
            backdropFilter: 'blur(10px)',
          }}>
          <Star size={9} fill={ratingColor} stroke="none" />
          {product.rating}
        </div>

        {/* Source badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono text-white/60"
          style={{
            background: 'rgba(5,5,8,0.8)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(10px)',
          }}>
          <Store size={9} />
          {product.source}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-white/85 text-sm leading-snug line-clamp-2 flex-1 group-hover:text-white transition-colors">
            {product.name}
          </h3>
          {product.rating >= 4.5 && (
            <BadgeCheck size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
          )}
        </div>

        <StarRating rating={product.rating} />

        {/* Price */}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-display font-bold text-white"
              style={{ fontSize: '1.1rem' }}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs font-mono text-white/30 line-through ml-1.5">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <div className="text-[10px] font-mono text-white/30">
            <span className="text-emerald-400/70">
              {Math.round((product.rating / 5) * 100)}% match
            </span>
          </div>
        </div>

        {/* CTA */}
        <motion.a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-display font-semibold transition-all duration-300"
          style={{
            background: 'rgba(34,211,238,0.08)',
            border: '1px solid rgba(34,211,238,0.15)',
            color: '#22d3ee',
          }}
          whileHover={{
            background: 'rgba(34,211,238,0.15)',
            borderColor: 'rgba(34,211,238,0.35)',
            boxShadow: '0 4px 20px rgba(34,211,238,0.15)',
          }}
          whileTap={{ scale: 0.98 }}
        >
          <ShoppingBag size={13} />
          Buy Now
          <ExternalLink size={11} className="opacity-60" />
        </motion.a>
      </div>
    </motion.div>
  );
}
