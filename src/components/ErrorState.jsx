import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Wifi } from 'lucide-react';

export default function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      className="flex flex-col items-center py-12 px-4"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{
          background: 'rgba(251,113,133,0.08)',
          border: '1px solid rgba(251,113,133,0.2)',
        }}
        animate={{ rotate: [0, -5, 5, -5, 0] }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <AlertTriangle size={24} className="text-rose-400" />
      </motion.div>

      <h3 className="font-display font-semibold text-white/70 text-base mb-1.5">
        Something went wrong
      </h3>
      <p className="font-body text-sm text-white/35 text-center max-w-xs mb-2">
        {message || 'Unable to connect to the server. Please check your connection.'}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/20 mb-6">
        <Wifi size={11} />
        Make sure your Spring Boot backend is running on port 8080
      </div>

      {onRetry && (
        <motion.button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-display font-semibold text-rose-400 transition-all"
          style={{
            background: 'rgba(251,113,133,0.08)',
            border: '1px solid rgba(251,113,133,0.2)',
          }}
          whileHover={{ background: 'rgba(251,113,133,0.12)', scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <RefreshCw size={14} />
          Try Again
        </motion.button>
      )}
    </motion.div>
  );
}
