import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, ChevronsUpDown, ChevronLeft, ChevronRight, Search, ListFilter } from 'lucide-react';
import Button from './Button';
import Input from './Input';

export const DataTable = ({
  columns = [],
  data = [],
  searchKey = '',
  searchPlaceholder = 'Search...',
  actions,
  filterComponent,
  itemsPerPage = 10,
  loading = false,
  emptyStateText = 'No records found',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);

  // Reset pagination on search change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Sort handler
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      // Reset sort
      setSortConfig({ key: null, direction: 'asc' });
      return;
    }
    setSortConfig({ key, direction });
  };

  // Filter and Sort data
  const processedData = useMemo(() => {
    let result = [...data];

    // Search filter (local)
    if (searchTerm && searchKey) {
      result = result.filter((item) => {
        const value = item[searchKey];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    // Sort
    if (sortConfig.key) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        const aString = String(aValue).toLowerCase();
        const bString = String(bValue).toLowerCase();

        if (aString < bString) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aString > bString) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, searchTerm, searchKey, sortConfig]);

  // Pagination details
  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return processedData.slice(startIdx, startIdx + itemsPerPage);
  }, [processedData, currentPage, itemsPerPage]);

  const startRange = (currentPage - 1) * itemsPerPage + 1;
  const endRange = Math.min(currentPage * itemsPerPage, processedData.length);

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Table Controls (Search, Filters, Action buttons) */}
      {(searchKey || filterComponent || actions) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-1 items-center gap-3">
            {searchKey && (
              <Input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={handleSearchChange}
                icon={Search}
                className="max-w-xs"
              />
            )}
            {filterComponent}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-slate-100 bg-white shadow-card custom-scrollbar">
        <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <tr>
              {columns.map((column) => {
                const isSortable = column.sortable;
                const isSortedActive = sortConfig.key === column.accessor;
                
                return (
                  <th
                    key={column.accessor || column.header}
                    onClick={() => isSortable && handleSort(column.accessor)}
                    className={`px-6 py-4 font-semibold select-none ${
                      isSortable ? 'cursor-pointer hover:bg-slate-100 hover:text-slate-700 transition-colors' : ''
                    } ${column.className || ''}`}
                  >
                    <div className="flex items-center gap-1">
                      {column.header}
                      {isSortable && (
                        <span>
                          {isSortedActive ? (
                            sortConfig.direction === 'asc' ? <ChevronUp size={14} className="text-brand-blue" /> : <ChevronDown size={14} className="text-brand-blue" />
                          ) : (
                            <ChevronsUpDown size={14} className="text-slate-400 opacity-60" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 divide-opacity-60 bg-white">
            {loading ? (
              Array.from({ length: 5 }).map((_, rIdx) => (
                <tr key={rIdx}>
                  {columns.map((col, cIdx) => (
                    <td key={cIdx} className="px-6 py-4 animate-pulse">
                      <div className="h-4 bg-slate-100 rounded w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-400 font-medium">
                  {emptyStateText}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rIdx) => (
                <tr
                  key={row.id || rIdx}
                  className={`
                    transition-all duration-150 hover:bg-slate-50/70
                    ${rIdx % 2 === 1 ? 'bg-slate-50/20' : 'bg-white'}
                  `}
                >
                  {columns.map((col) => {
                    const value = row[col.accessor];
                    return (
                      <td key={col.accessor || col.header} className={`px-6 py-3.5 text-slate-600 ${col.className || ''}`}>
                        {col.render ? col.render(value, row) : value}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination UI */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 py-1">
          <span className="text-xs font-medium text-slate-400">
            Showing <span className="font-semibold text-slate-600">{startRange}</span> to{' '}
            <span className="font-semibold text-slate-600">{endRange}</span> of{' '}
            <span className="font-semibold text-slate-600">{processedData.length}</span> entries
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              icon={ChevronLeft}
            >
              Previous
            </Button>
            
            <div className="hidden sm:flex items-center gap-1.5">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`
                      h-8 w-8 text-xs font-semibold rounded-lg flex items-center justify-center transition-all
                      ${currentPage === pageNum 
                        ? 'bg-brand-blue text-white shadow-sm' 
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                      }
                    `}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              icon={ChevronRight}
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
