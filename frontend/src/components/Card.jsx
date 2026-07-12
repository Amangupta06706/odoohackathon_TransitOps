import React from 'react';

export const Card = ({
  children,
  className = '',
  hover = true,
  onClick,
  ...props
}) => {
  const isClickable = typeof onClick === 'function';
  return (
    <div
      onClick={onClick}
      className={`
        bg-white border border-slate-100 rounded-xl shadow-card transition-all duration-300
        ${hover ? 'hover:shadow-cardHover hover:-translate-y-[2px]' : ''}
        ${isClickable ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`p-5 border-b border-slate-50 flex items-center justify-between gap-4 ${className}`} {...props}>
    {children}
  </div>
);

export const CardContent = ({ children, className = '', ...props }) => (
  <div className={`p-5 ${className}`} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`px-5 py-4 border-t border-slate-50 flex items-center justify-between gap-4 bg-slate-50/50 rounded-b-xl ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
