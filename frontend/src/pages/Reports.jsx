import React, { useState } from 'react';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  BarChart3, FileSpreadsheet, FileDown, Printer, Award, Fuel, 
  Activity, Landmark, ShieldCheck, Gauge, CheckSquare 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import Card, { CardContent, CardHeader } from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Toast from '../components/Toast';

import { reports } from '../data/mockData';

export const Reports = () => {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Handle mock export clicks
  const triggerExport = (format) => {
    setToast({
      show: true,
      message: `Exporting active fleet report as ${format}. Document ready for download shortly (simulated).`,
      type: 'success'
    });
  };

  const triggerPrint = () => {
    setToast({
      show: true,
      message: 'Preparing document layout for print spooler...',
      type: 'info'
    });
  };

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-6">
      {/* Toast Notifier */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <PageHeader
        title="Fleet Analytics & Reports"
        description="Enterprise grade usage logs, driver safety scores, and fiscal breakdown statistics"
        breadcrumbs={[{ label: 'Reports' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={Printer} onClick={triggerPrint}>
              Print
            </Button>
            <Button variant="outline" size="sm" icon={FileSpreadsheet} onClick={() => triggerExport('Excel')}>
              Export Excel
            </Button>
            <Button variant="primary" size="sm" icon={FileDown} onClick={() => triggerExport('PDF')}>
              Export PDF
            </Button>
          </div>
        }
      />

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Fleet Utilization"
          value={`${reports.fleetUtilization}%`}
          icon={Activity}
          iconBg="bg-blue-50"
          iconColor="text-brand-blue"
          description="average active capacity"
        />
        <StatCard
          title="Fuel Efficiency"
          value={`${reports.fuelEfficiency} MPG`}
          icon={Fuel}
          iconBg="bg-emerald-50"
          iconColor="text-brand-emerald"
          description="across fossil-fuel vehicles"
        />
        <StatCard
          title="Avg Delivery Distance"
          value={`${reports.avgTripDistance} mi`}
          icon={Gauge}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-650"
          description="per completed route"
        />
        <StatCard
          title="Maintenance Expenses"
          value={`$${reports.maintenanceCost.toLocaleString()}`}
          icon={Landmark}
          iconBg="bg-red-50"
          iconColor="text-red-500"
          description="YTD workshop billing"
        />
      </div>

      {/* Grid: Main Report charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Fleet Performance */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Monthly Fleet Performance</h3>
              <p className="text-xs text-slate-400">Comparing trips dispatched and cumulative revenue</p>
            </div>
            <Badge variant="primary">Updated June</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={reports.monthlyReports} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                  <Area name="Revenue" type="monotone" dataKey="revenue" stroke="#2563EB" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Driver Performance (Radar Chart) */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Driver Safety & Efficiency Index</h3>
              <p className="text-xs text-slate-400">Comparing metrics of top-rated operators</p>
            </div>
            <Badge variant="success">96% Safety Compliant</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={reports.driverPerformance}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="name" style={{ fontSize: '10px', fontWeight: '600', fill: '#64748b' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} style={{ fontSize: '9px' }} />
                  <Radar name="Safety Score" dataKey="safety" stroke="#2563EB" fill="#2563EB" fillOpacity={0.25} />
                  <Radar name="Fuel Economy" dataKey="fuelEconomy" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={20} wrapperStyle={{ fontSize: '11px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Usage Distribution */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">Vehicle Type Dispatch Rates</h3>
              <p className="text-xs text-slate-400">Number of routes completed by vehicle segment</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reports.vehicleUsage} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="type" tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: '11px', fill: '#94a3b8' }} />
                  <Tooltip />
                  <Bar name="Trips Completed" dataKey="trips" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Expense Distribution */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-bold text-slate-800">General Expense Distribution</h3>
              <p className="text-xs text-slate-400">Distribution of company fiscal budgets YTD</p>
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
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {reports.expenseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="grid grid-cols-2 gap-3 mt-4 w-full max-w-[280px] text-xs font-semibold text-slate-505">
              {reports.expenseDistribution.map((entry, idx) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="truncate">{entry.name} (${entry.value.toLocaleString()})</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
