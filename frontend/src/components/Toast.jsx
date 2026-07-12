import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';

export const Toast = ({
  show,
  message,
  type = 'success', // 'success' | 'error' | 'info' | 'warning'
  onClose,
  duration = 3000
}) => {
  useEffect(() => {
    if (show && duration) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  };

  const bgColors = {
    success: 'bg-white border-l-4 border-l-emerald-500',
    error: 'bg-white border-l-4 border-l-red-500',
    info: 'bg-white border-l-4 border-l-blue-500',
    warning: 'bg-white border-l-4 border-l-amber-500',
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } }}
          className={`fixed top-5 right-5 z-[9999] flex items-center gap-3 px-4 py-3 rounded-xl shadow-premium border border-slate-100 min-w-[280px] max-w-[420px] ${bgColors[type]}`}
        >
          {icons[type]}
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-800">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 hover:bg-slate-50 rounded"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
