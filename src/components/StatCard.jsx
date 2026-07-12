import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({
  title,
  value,
  icon: Icon,
  iconBg = 'bg-blue-50',
  iconColor = 'text-brand-blue',
  trend,
  description,
  loading = false,
}) => {
  return (
    <Card className="p-5 overflow-hidden relative">
      {loading ? (
        <div className="animate-pulse space-y-3">
          <div className="flex justify-between">
            <div className="h-4 bg-slate-100 rounded w-1/3" />
            <div className="h-10 bg-slate-100 rounded-lg w-10" />
          </div>
          <div className="h-8 bg-slate-100 rounded w-1/2" />
          <div className="h-3 bg-slate-100 rounded w-2/3" />
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                {title}
              </p>
              <motion.h3 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-2xl font-bold text-slate-900"
              >
                {value}
              </motion.h3>
            </div>
            
            {Icon && (
              <div className={`p-2.5 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}>
                <Icon size={20} />
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2">
            {trend && (
              <span className={`
                inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full
                ${trend.type === 'increase' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}
              `}>
                {trend.type === 'increase' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {trend.value}
              </span>
            )}
            
            {description && (
              <span className="text-xs font-medium text-slate-400">
                {description}
              </span>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};

export default StatCard;
