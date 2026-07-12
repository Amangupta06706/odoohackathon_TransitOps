import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const PageHeader = ({
  title,
  description,
  breadcrumbs = [],
  actions,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 transition-all duration-300">
      <div className="flex flex-col gap-1.5">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Link to="/dashboard" className="hover:text-brand-blue flex items-center gap-1">
              <Home size={13} />
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight size={12} className="text-slate-300" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-brand-blue">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-500 font-semibold">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1 className="text-2xl font-bold text-slate-900 leading-tight">{title}</h1>
        {description && <p className="text-sm text-slate-500">{description}</p>}
      </div>
      
      {/* Actions */}
      {actions && (
        <div className="flex items-center gap-3 self-start md:self-auto">
          {actions}
        </div>
      )}
    </div>
  );
};

export default PageHeader;
