import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, Fuel, Wrench, Shield, Plus, FileText, CheckCircle, 
  Clock, XCircle 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Card, { CardContent, CardHeader } from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Select from '../components/Select';
import Toast from '../components/Toast';

import { expenses, vehicles, reports } from '../data/mockData';

export const FuelExpenses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Status mapping
  const statusColors = {
    'Approved': 'success',
    'Pending': 'warning',
    'Rejected': 'danger'
  };

  const typeIcons = {
    'Fuel': Fuel,
    'Maintenance': Wrench,
    'Insurance': Shield,
    'Other': DollarSign,
    'Tolls': DollarSign
  };

  // Sum aggregates (July 2026 data + overall mock aggregates)
  const fuelExpenseSum = useMemo(() => {
    return expenses.filter(e => e.type === 'Fuel').reduce((sum, e) => sum + e.amount, 0);
  }, []);

  const maintExpenseSum = useMemo(() => {
    return expenses.filter(e => e.type === 'Maintenance').reduce((sum, e) => sum + e.amount, 0);
  }, []);

  const otherExpenseSum = useMemo(() => {
    return expenses.filter(e => e.type !== 'Fuel' && e.type !== 'Maintenance').reduce((sum, e) => sum + e.amount, 0);
  }, []);

  const totalExpenseSum = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, []);

  // Filtered expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter(e => {
      const vehicle = vehicles.find(v => v.id === e.vehicleId);
      const model = vehicle ? vehicle.model : '';
      const matchesSearch = e.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            e.vehicleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === '' || e.type === typeFilter;
      const matchesStatus = statusFilter === '' || e.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchTerm, typeFilter, statusFilter]);

  const handleAddExpense = () => {
    setToast({ show: true, message: 'This is a demo. Expense logging is disabled in preview mode.', type: 'info' });
  };

  // Pie chart colors
  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#94A3B8'];

  // Columns Setup
  const columns = [
    {
      header: 'Expense ID',
      accessor: 'id',
      sortable: true,
      className: 'font-mono text-xs font-semibold text-slate-800'
    },
    {
      header: 'Vehicle',
      accessor: 'vehicleId',
      sortable: true,
      render: (val) => {
        const vehicle = vehicles.find(v => v.id === val);
        return (
          <div className="flex flex-col">
            <span className="font-bold text-slate-800 text-xs">{vehicle?.model || val}</span>
            <span className="text-[10px] text-slate-400 font-semibold">{vehicle?.vehicleNumber || ''}</span>
          </div>
        );
      }
    },
    {
      header: 'Expense Type',
      accessor: 'type',
      sortable: true,
      render: (val) => {
        const Icon = typeIcons[val] || DollarSign;
        return (
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-50 text-slate-650 flex items-center justify-center">
              <Icon size={14} />
            </div>
            <span className="font-semibold text-slate-700 text-xs">{val}</span>
          </div>
        );
      }
    },
    {
      header: 'Amount',
      accessor: 'amount',
      sortable: true,
      render: (val) => <span className="font-bold text-slate-850">${val.toFixed(2)}</span>
    },
    {
      header: 'Date',
      accessor: 'date',
      sortable: true,
      render: (val) => (
        <span className="text-xs font-semibold text-slate-400">
          {val}
        </span>
      )
    },
    {
      header: 'Approver Audit',
      accessor: 'approvedBy',
      sortable: true,
      render: (val) => <span className="text-xs font-medium text-slate-500">{val}</span>
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (val) => <Badge variant={statusColors[val]} dot>{val}</Badge>
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, row) => (
        <div className="flex items-center gap-1">
          {row.status === 'Pending' ? (
            <>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setToast({ show: true, message: `Expense ${row.id} Approved.`, type: 'success' })}
                className="text-emerald-600 hover:bg-emerald-50 p-1"
              >
                Approve
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setToast({ show: true, message: `Expense ${row.id} Rejected.`, type: 'error' })}
                className="text-red-500 hover:bg-red-50 p-1"
              >
                Reject
              </Button>
            </>
          ) : (
            <span className="text-slate-400 text-xs italic font-semibold pl-2">Locked</span>
          )}
        </div>
      )
    }
  ];

  // Helper filters component
  const FilterSection = (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        placeholder="All Types"
        options={[
          { value: 'Fuel', label: 'Fuel' },
          { value: 'Maintenance', label: 'Maintenance' },
          { value: 'Tolls', label: 'Tolls' },
          { value: 'Insurance', label: 'Insurance' },
          { value: 'Other', label: 'Other' }
        ]}
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="w-36"
      />
      <Select
        placeholder="All Statuses"
        options={[
          { value: 'Approved', label: 'Approved' },
          { value: 'Pending', label: 'Pending' },
          { value: 'Rejected', label: 'Rejected' }
        ]}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-36"
      />
      {(typeFilter || statusFilter || searchTerm) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
            setTypeFilter('');
            setStatusFilter('');
            setSearchTerm('');
          }}
        >
          Reset Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Toast */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <PageHeader
        title="Fuel & Fleet Expenses"
        description="Track gasoline logistics, electric charging invoices, tool fees, and registration costs"
        breadcrumbs={[{ label: 'Fuel & Expenses' }]}
        actions={
          <Button variant="primary" icon={Plus} onClick={handleAddExpense}>
            Log Expense
          </Button>
        }
      />

      {/* KPI metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Fuel & Charging"
          value={`$${fuelExpenseSum.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={Fuel}
          iconBg="bg-blue-50"
          iconColor="text-brand-blue"
        />
        <StatCard
          title="Maintenance Cost"
          value={`$${maintExpenseSum.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={Wrench}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          title="Other Invoices"
          value={`$${otherExpenseSum.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={Shield}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />
        <StatCard
          title="Cumulative Fleet Expenses"
          value={`$${totalExpenseSum.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={DollarSign}
          iconBg="bg-red-50"
          iconColor="text-red-500"
        />
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Fuel Usage Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Monthly Fuel & Charging Cycles</h3>
              <p className="text-xs text-slate-400">Power expenses showing fossil fuel vs clean EV charging</p>
            </div>
            <Badge variant="success">Electric Charging +12%</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reports.fuelCostTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
                  <Bar name="Fossil Fuel ($)" dataKey="cost" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar name="EV Charging ($)" dataKey="evCost" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown Pie Chart */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Expense Breakdown</h3>
              <p className="text-xs text-slate-400">Distribution of operational spending</p>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-[200px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={reports.expenseDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {reports.expenseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="grid grid-cols-2 gap-3 mt-2 w-full max-w-[260px] text-xs font-semibold text-slate-505">
              {reports.expenseDistribution.map((entry, idx) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                  <span className="truncate">{entry.name} (${entry.value.toLocaleString()})</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expense Data Grid */}
      <Card>
        <CardHeader>
          <div>
            <h3 className="font-bold text-slate-800">Expense Audit Table</h3>
            <p className="text-xs text-slate-400">Review recent logs and approve pending driver reimbursements</p>
          </div>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredExpenses}
            searchKey="vehicleId"
            searchPlaceholder="Search vehicle..."
            filterComponent={FilterSection}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default FuelExpenses;
