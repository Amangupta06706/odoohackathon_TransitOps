import React from 'react';

export const Select = React.forwardRef(({
  label,
  id,
  options = [], // Array of { value, label } or simple strings
  className = '',
  error,
  icon: Icon,
  required = false,
  placeholder,
  value,
  onChange,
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
        <select
          ref={ref}
          id={id}
          value={value}
          onChange={onChange}
          className={`
            block w-full rounded-lg text-sm transition-all duration-200 appearance-none
            ${Icon ? 'pl-10' : 'pl-3.5'} pr-10 py-2.5 bg-white border
            ${error 
              ? 'border-red-300 text-red-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500' 
              : 'border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            }
            disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-100
          `}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((option, idx) => {
            const optVal = typeof option === 'object' ? option.value : option;
            const optLabel = typeof option === 'object' ? option.label : option;
            return (
              <option key={idx} value={optVal}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-xs text-red-600 mt-0.5">{error}</p>
      )}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
