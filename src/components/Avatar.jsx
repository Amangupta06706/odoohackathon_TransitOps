import React, { useState } from 'react';

export const Avatar = ({
  src,
  alt = 'User Avatar',
  name = '',
  size = 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  status, // 'online' | 'offline' | 'away' | 'busy'
  className = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm font-medium',
    lg: 'h-12 w-12 text-base font-semibold',
    xl: 'h-16 w-16 text-lg font-bold',
  };

  const statusColors = {
    online: 'bg-emerald-500 ring-white',
    offline: 'bg-slate-300 ring-white',
    away: 'bg-amber-400 ring-white',
    busy: 'bg-red-500 ring-white',
  };

  const statusSizes = {
    xs: 'h-1.5 w-1.5',
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3 w-3',
    xl: 'h-3.5 w-3.5',
  };

  const getInitials = (fullName) => {
    if (!fullName) return '?';
    const parts = fullName.split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  return (
    <div className={`relative inline-block flex-shrink-0 ${className}`} {...props}>
      {!src || hasError ? (
        <div className={`
          flex items-center justify-center rounded-full bg-blue-100 text-blue-700 select-none
          ${sizes[size]}
        `}>
          {name ? getInitials(name) : '?'}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className={`rounded-full object-cover border border-slate-100 ${sizes[size]}`}
        />
      )}
      {status && (
        <span className={`
          absolute bottom-0 right-0 rounded-full ring-2 
          ${statusColors[status]} 
          ${statusSizes[size]}
        `} />
      )}
    </div>
  );
};

export default Avatar;
