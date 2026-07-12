import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  Truck, Users, Route, Wrench, DollarSign, Fuel, ArrowUpRight, 
  Calendar, ShieldAlert, Award, FileText, ChevronRight, Activity 
} from 'lucide-react';

import StatCard from '../components/StatCard';
import Card, { CardHeader, CardContent } from '../components/Card';
import Badge from '../components/Badge';
import DataTable from '../components/DataTable';
import Button from '../components/Button';
import Avatar from '../components/Avatar';
import Modal from '../components/Modal';

import { vehicles, drivers, trips, maintenance, expenses, reports, activities } from '../data/mockData';

export const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [isTripModalOpen, setIsTripModalOpen] = useState(false);

  // Statistics calculation from mock data
  const totalVehiclesVal = vehicles.length;
  const availableVehiclesVal = vehicles.filter(v => v.status === 'Available').length;
  const activeTripsVal = trips.filter(t => t.status === 'In Progress' || t.status === 'Delayed').length;
  const totalDriversVal = drivers.length;
  const maintenanceDueVal = maintenance.filter(m => m.status === 'Pending' || m.status === 'Overdue').length;
  
  // Sum expenses for current month (July 2026 / 07)
  const totalExpenseVal = expenses
    .filter(e => e.date.includes('2026-07'))
    .reduce((sum, item) => sum + item.amount, 0);

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  // Pie chart statuses colors
  const statusCounts = vehicles.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {});

  const statusData = Object.keys(statusCounts).map(key => ({
    name: key,
    value: statusCounts[key]
  }));

  const COLORS = {
    'Available': '#10B981', // Emerald green
    'On Trip': '#2563EB',    // Blue
    'Maintenance': '#F59E0B', // Amber
    'Out of Service': '#EF4444' // Red
  };

  // Setup columns for Recent Trips
  const recentTripsColumns = [
    {
      header: 'Trip ID',
      accessor: 'id',
      sortable: true,
      className: 'font-semibold text-slate-800'
    },
    {
      header: 'Vehicle',
      accessor: 'vehicleId',
      render: (val) => {
        const vehicle = vehicles.find(v => v.id === val);
        return (
          <div className="flex flex-col">
            <span className="font-bold text-slate-850">{vehicle?.model || val}</span>
            <span className="text-[10px] text-slate-400 font-semibold">{vehicle?.vehicleNumber || ''}</span>
          </div>
        );
      }
    },
    {
      header: 'Driver',
      accessor: 'driverId',
      render: (val) => {
        const driver = drivers.find(d => d.id === val);
        return (
          <div className="flex items-center gap-2">
            <Avatar src={driver?.photo} name={driver?.name} size="xs" />
            <span className="font-medium text-slate-700">{driver?.name || val}</span>
          </div>
        );
      }
    },
    {
      header: 'Route',
      accessor: 'origin',
      render: (_, row) => (
        <div className="flex flex-col text-xs font-medium text-slate-650 max-w-[150px] truncate">
          <span>From: {row.origin}</span>
          <span>To: {row.destination}</span>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (val) => {
        const statusVariants = {
          'Completed': 'success',
          'In Progress': 'primary',
          'Delayed': 'warning',
          'Cancelled': 'danger'
        };
        return <Badge variant={statusVariants[val] || 'neutral'} dot>{val}</Badge>;
      }
    },
    {
      header: 'Date',
      accessor: 'pickup',
      render: (val) => {
        const dateStr = val.split(' ')[0];
        return <span className="text-xs font-semibold text-slate-400">{dateStr}</span>;
      }
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, row) => (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => {
            setSelectedTrip(row);
            setIsTripModalOpen(true);
          }}
        >
          View
        </Button>
      )
    }
  ];

  // Upcoming maintenance logs
  const upcomingMaintenance = maintenance
    .filter(m => m.status === 'Pending' || m.status === 'Upcoming' || m.status === 'Overdue')
    .slice(0, 4);

  // Helper for timeline icon
  const getTimelineIcon = (type) => {
    const bgClasses = {
      'driver_assigned': 'bg-blue-50 text-blue-600',
      'vehicle_serviced': 'bg-emerald-50 text-emerald-600',
      'fuel_logged': 'bg-amber-50 text-amber-600',
      'trip_completed': 'bg-purple-50 text-purple-600',
      'expense_added': 'bg-red-50 text-red-600',
      'driver_leave': 'bg-slate-100 text-slate-600',
      'vehicle_added': 'bg-sky-50 text-sky-600',
    };
    const iconColors = bgClasses[type] || 'bg-slate-100 text-slate-600';
    return (
      <div className={`p-2 rounded-lg ${iconColors} flex items-center justify-center flex-shrink-0`}>
        <Activity size={15} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 leading-tight">Fleet Analytics</h1>
          <p className="text-sm text-slate-500">Overview of TransitOps fleet performance and status</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" icon={FileText} onClick={() => navigate('/reports')}>
            View Reports
          </Button>
          <Button variant="primary" size="sm" icon={Truck} onClick={() => navigate('/vehicles')}>
            Manage Fleet
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Total Fleet"
          value={totalVehiclesVal}
          icon={Truck}
          iconBg="bg-blue-50"
          iconColor="text-brand-blue"
          trend={{ value: "+8%", type: "increase" }}
          description="vs last quarter"
        />
        <StatCard
          title="Available"
          value={availableVehiclesVal}
          icon={Award}
          iconBg="bg-emerald-50"
          iconColor="text-brand-emerald"
          trend={{ value: "56% Active", type: "increase" }}
          description="utilization rate"
        />
        <StatCard
          title="Active Trips"
          value={activeTripsVal}
          icon={Route}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
          trend={{ value: "+12%", type: "increase" }}
          description="from last week"
        />
        <StatCard
          title="Total Drivers"
          value={totalDriversVal}
          icon={Users}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
          trend={{ value: "90% Active", type: "increase" }}
          description="duty status"
        />
        <StatCard
          title="Maintenance Due"
          value={maintenanceDueVal}
          icon={Wrench}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
          trend={{ value: "2 Overdue", type: "decrease" }}
          description="pending items"
        />
        <StatCard
          title="Monthly Expense"
          value={formatCurrency(totalExpenseVal || 8490)}
          icon={DollarSign}
          iconBg="bg-red-50"
          iconColor="text-red-600"
          trend={{ value: "-4.2%", type: "increase" }} // decrease in expense is an increase in utility (shown as positive green index)
          description="compared to June"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trips per Month Line Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Trip & Performance Trends</h3>
              <p className="text-xs text-slate-400">Monthly trip quantities and completed mileage</p>
            </div>
            <Badge variant="primary">2026 YTD</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={reports.monthlyReports} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                  <Line name="Trips Completed" type="monotone" dataKey="trips" stroke="#2563EB" strokeWidth={2.5} activeDot={{ r: 6 }} />
                  <Line name="Distance (x10 mi)" type="monotone" dataKey="distance" stroke="#10B981" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Status Pie Chart */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Vehicle Status</h3>
              <p className="text-xs text-slate-400">Current operational distribution of fleet</p>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-[200px] w-full flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#94A3B8'} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="grid grid-cols-2 gap-3 mt-2 w-full max-w-[260px] text-xs font-semibold text-slate-500">
              {statusData.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[entry.name] }} />
                  <span className="truncate">{entry.name} ({entry.value})</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fuel & Power Cost Trend Area Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Power Costs: EV vs Fossil Fuel</h3>
              <p className="text-xs text-slate-400">Tracking diesel/gasoline charges vs EV electricity pricing</p>
            </div>
            <Badge variant="success">EV Efficiency Up</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={reports.fuelCostTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEvCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={36} iconType="rect" wrapperStyle={{ fontSize: '12px', color: '#64748B' }} />
                  <Area name="Fossil Fuel ($)" type="monotone" dataKey="cost" stroke="#EF4444" fillOpacity={1} fill="url(#colorCost)" strokeWidth={2} />
                  <Area name="EV Energy ($)" type="monotone" dataKey="evCost" stroke="#10B981" fillOpacity={1} fill="url(#colorEvCost)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Revenue vs Expense Stacked Bar */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Financial Balance</h3>
              <p className="text-xs text-slate-400">Total operational revenue vs general expense</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reports.monthlyReports.slice(3)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px' }} />
                  <Bar name="Revenue" dataKey="revenue" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
                  <Bar name="Expenses" dataKey="expense" stackId="a" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid: Recent Trips Table & Side columns */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Trips Table */}
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <div>
                <h3 className="font-bold text-slate-800">Recent Transit Operations</h3>
                <p className="text-xs text-slate-400">Active and recently completed deliveries</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/trips')}>
                View All Trips
              </Button>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={recentTripsColumns}
                data={trips.slice(0, 5)}
                itemsPerPage={5}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Cards: Upcoming Maintenance & Activity Timeline */}
        <div className="flex flex-col gap-6">
          {/* Upcoming Maintenance List */}
          <Card>
            <CardHeader>
              <div>
                <h3 className="font-bold text-slate-800">Upcoming Maintenance</h3>
                <p className="text-xs text-slate-400">Scheduled vehicle service priorities</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => navigate('/maintenance')}>
                Full Calendar
              </Button>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {upcomingMaintenance.map((item) => {
                const vehicle = vehicles.find(v => v.id === item.vehicleId);
                const priorityColors = {
                  'Critical': 'danger',
                  'High': 'danger',
                  'Medium': 'warning',
                  'Low': 'neutral'
                };
                return (
                  <div key={item.id} className="flex items-start justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                    <div className="flex gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-50 text-slate-600 flex items-center justify-center">
                        <Wrench size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800">{vehicle?.model || item.vehicleId}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{item.issue}</span>
                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-1">
                          <Calendar size={10} /> Due: {item.date}
                        </span>
                      </div>
                    </div>
                    <Badge variant={priorityColors[item.priority] || 'neutral'} size="sm">
                      {item.priority}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Recent Activity Timeline */}
          <Card>
            <CardHeader>
              <div>
                <h3 className="font-bold text-slate-800">Operational Log</h3>
                <p className="text-xs text-slate-400">Real-time actions taken by dispatchers & drivers</p>
              </div>
            </CardHeader>
            <CardContent className="relative pl-6 space-y-5 before:absolute before:left-[19px] before:top-2 before:bottom-6 before:w-[2px] before:bg-slate-100">
              {activities.slice(0, 5).map((log) => (
                <div key={log.id} className="flex gap-3 items-start relative z-10 -ml-5">
                  {getTimelineIcon(log.type)}
                  <div className="flex flex-col gap-0.5">
                    <p className="text-xs text-slate-600 font-medium leading-normal">{log.message}</p>
                    <span className="text-[10px] text-slate-400 font-semibold">{log.time}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Trip Detail Modal */}
      <Modal
        isOpen={isTripModalOpen}
        onClose={() => setIsTripModalOpen(false)}
        title={`Trip Timeline: ${selectedTrip?.id}`}
        size="md"
      >
        {selectedTrip && (
          <div className="space-y-6">
            {/* Modal details */}
            <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <span className="text-xs text-slate-400 font-semibold block uppercase">Origin</span>
                <span className="font-bold text-slate-700">{selectedTrip.origin}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block uppercase">Destination</span>
                <span className="font-bold text-slate-700">{selectedTrip.destination}</span>
              </div>
              <div className="mt-2">
                <span className="text-xs text-slate-400 font-semibold block uppercase">Vehicle Assigned</span>
                <span className="font-semibold text-slate-600">
                  {vehicles.find(v => v.id === selectedTrip.vehicleId)?.model || selectedTrip.vehicleId}
                </span>
              </div>
              <div className="mt-2">
                <span className="text-xs text-slate-400 font-semibold block uppercase">Driver Assigned</span>
                <span className="font-semibold text-slate-600">
                  {drivers.find(d => d.id === selectedTrip.driverId)?.name || selectedTrip.driverId}
                </span>
              </div>
            </div>

            {/* Custom vertical timeline */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-3">Trip Progress Logs</h4>
              <div className="relative pl-6 space-y-5 before:absolute before:left-[7px] before:top-2 before:bottom-6 before:w-[2px] before:bg-slate-100">
                {selectedTrip.timeline?.map((step, idx) => (
                  <div key={idx} className="relative z-10 -ml-6 flex gap-3.5 items-start">
                    <span className={`h-4 w-4 rounded-full border-2 border-white flex-shrink-0 mt-0.5 shadow-sm ${
                      idx === selectedTrip.timeline.length - 1 ? 'bg-brand-blue ring-4 ring-blue-100' : 'bg-slate-350'
                    }`} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{step.title}</span>
                      <span className="text-[10px] text-slate-400 font-semibold mb-1">{step.time}</span>
                      <p className="text-xs text-slate-500">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-end border-t border-slate-100 pt-4">
              <Button variant="secondary" onClick={() => setIsTripModalOpen(false)}>
                Close Window
              </Button>
              <Button variant="primary" onClick={() => { setIsTripModalOpen(false); navigate('/trips'); }}>
                Go to Trips Page
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Dashboard;
