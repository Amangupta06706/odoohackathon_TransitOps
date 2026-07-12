import React from 'react';

export const Input = React.forwardRef(({
  label,
  id,
  type = 'text',
  className = '',
  error,
  icon: Icon,
  rightElement,
  required = false,
  placeholder,
  ...props
}, ref) => {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700 flex items-center gap-0.5">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative rounded-lg shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          placeholder={placeholder}
          className={`
            block w-full rounded-lg text-sm transition-all duration-200
            ${Icon ? 'pl-10' : 'pl-3.5'} 
            ${rightElement ? 'pr-10' : 'pr-3.5'}
            py-2.5 bg-white border 
            ${error 
              ? 'border-red-300 text-red-900 placeholder-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500' 
              : 'border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            }
            disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-100
          `}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-600 mt-0.5">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
