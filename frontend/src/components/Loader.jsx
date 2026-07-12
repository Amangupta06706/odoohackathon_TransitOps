import React from 'react';

export const Spinner = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: 'h-4 w-4 stroke-[3]',
    md: 'h-8 w-8 stroke-[2.5]',
    lg: 'h-12 w-12 stroke-[2]',
  };
  return (
    <svg 
      className={`animate-spin text-brand-blue ${sizes[size]} ${className}`} 
      fill="none" 
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle className="opacity-10 animate-pulse" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
};

export const Loader = ({ fullPage = false, text = 'Loading...' }) => {
  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-slate-900/5 backdrop-blur-sm z-[9999] flex flex-col items-center justify-center gap-3">
        <div className="bg-white p-6 rounded-2xl shadow-premium border border-slate-100 flex flex-col items-center gap-3">
          <Spinner size="lg" />
          {text && <p className="text-sm font-medium text-slate-500 animate-pulse">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-3">
      <Spinner size="md" />
      {text && <p className="text-xs text-slate-400 font-medium">{text}</p>}
    </div>
  );
};

export const Skeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-slate-100 rounded ${className}`} />
  );
};

export const TableSkeleton = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex justify-between items-center py-2">
        <Skeleton className="h-8 w-1/4" />
        <Skeleton className="h-8 w-1/6" />
      </div>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <div key={rIdx} className="flex gap-4 py-3 border-b border-slate-100">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <Skeleton key={cIdx} className={`h-6 ${cIdx === 0 ? 'w-1/12' : cIdx === 1 ? 'w-1/3' : 'w-1/4'}`} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Loader;
