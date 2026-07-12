import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, CheckCircle, Clock, AlertTriangle, Calendar, Plus, 
  ChevronLeft, ChevronRight, DollarSign, ShieldAlert 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Card, { CardContent, CardHeader } from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Select from '../components/Select';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

import { maintenance, vehicles } from '../data/mockData';

export const Maintenance = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Weekly Planner Date Selection (Demo range: July 12 - July 18, 2026)
  const daysOfWeek = [
    { day: 'Sun', date: '12', fullDate: '2026-07-12' },
    { day: 'Mon', date: '13', fullDate: '2026-07-13' },
    { day: 'Tue', date: '14', fullDate: '2026-07-14' },
    { day: 'Wed', date: '15', fullDate: '2026-07-15' },
    { day: 'Thu', date: '16', fullDate: '2026-07-16' },
    { day: 'Fri', date: '17', fullDate: '2026-07-17' },
    { day: 'Sat', date: '18', fullDate: '2026-07-18' }
  ];

  // Colors & badges
  const statusColors = {
    'Completed': 'success',
    'Pending': 'primary',
    'Upcoming': 'info',
    'Overdue': 'danger'
  };

  const priorityColors = {
    'Critical': 'danger',
    'High': 'danger',
    'Medium': 'warning',
    'Low': 'neutral'
  };

  // KPIs
  const pendingCount = maintenance.filter(m => m.status === 'Pending').length;
  const completedCount = maintenance.filter(m => m.status === 'Completed').length;
  const overdueCount = maintenance.filter(m => m.status === 'Overdue').length;
  const upcomingCount = maintenance.filter(m => m.status === 'Upcoming').length;

  // Filter maintenance list
  const filteredMaintenance = useMemo(() => {
    return maintenance.filter(m => {
      const vehicle = vehicles.find(v => v.id === m.vehicleId);
      const vehicleName = vehicle ? vehicle.model : '';
      const matchesSearch = m.issue.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            m.vehicleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            vehicleName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === '' || m.status === statusFilter;
      const matchesPriority = priorityFilter === '' || m.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [searchTerm, statusFilter, priorityFilter]);

  const handleScheduleMaintenance = () => {
    setToast({ show: true, message: 'This is a demo. Maintenance scheduling is disabled in preview mode.', type: 'info' });
  };

  // Columns
  const columns = [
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
      header: 'Reported Issue',
      accessor: 'issue',
      sortable: true,
      className: 'font-semibold text-slate-700 max-w-[200px] truncate'
    },
    {
      header: 'Mechanic Provider',
      accessor: 'mechanic',
      sortable: true
    },
    {
      header: 'Cost Charged',
      accessor: 'cost',
      sortable: true,
      render: (val) => val === 0 ? <span className="text-emerald-600 font-bold text-xs">Warranty Cover</span> : `$${val.toFixed(2)}`
    },
    {
      header: 'Schedule Date',
      accessor: 'date',
      sortable: true,
      render: (val) => (
        <span className="text-xs font-semibold text-slate-450 flex items-center gap-1">
          <Calendar size={12} /> {val}
        </span>
      )
    },
    {
      header: 'Priority',
      accessor: 'priority',
      sortable: true,
      render: (val) => <Badge variant={priorityColors[val]}>{val}</Badge>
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
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelectedTask(row);
            setIsTaskModalOpen(true);
          }}
        >
          Details
        </Button>
      )
    }
  ];

  // Helper filters
  const FilterSection = (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        placeholder="All Statuses"
        options={[
          { value: 'Completed', label: 'Completed' },
          { value: 'Pending', label: 'Pending' },
          { value: 'Upcoming', label: 'Upcoming' },
          { value: 'Overdue', label: 'Overdue' }
        ]}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-36"
      />
      <Select
        placeholder="All Priorities"
        options={[
          { value: 'Critical', label: 'Critical' },
          { value: 'High', label: 'High' },
          { value: 'Medium', label: 'Medium' },
          { value: 'Low', label: 'Low' }
        ]}
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="w-36"
      />
      {(statusFilter || priorityFilter || searchTerm) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
            setStatusFilter('');
            setPriorityFilter('');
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
        title="Fleet Maintenance & Service"
        description="Schedule routine oil cycles, engine diagnostics, electrical repairs, and safety checks"
        breadcrumbs={[{ label: 'Maintenance' }]}
        actions={
          <Button variant="primary" icon={Plus} onClick={handleScheduleMaintenance}>
            Schedule Service
          </Button>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pending Tickets"
          value={pendingCount}
          icon={Clock}
          iconBg="bg-blue-50"
          iconColor="text-brand-blue"
          description="awaiting workshop entry"
        />
        <StatCard
          title="Service Completed"
          value={completedCount}
          icon={CheckCircle}
          iconBg="bg-emerald-50"
          iconColor="text-brand-emerald"
          description="completed this month"
        />
        <StatCard
          title="Overdue Maintenance"
          value={overdueCount}
          icon={ShieldAlert}
          iconBg="bg-red-50"
          iconColor="text-red-500"
          description="immediate check required"
        />
        <StatCard
          title="Upcoming Workloads"
          value={upcomingCount}
          icon={Calendar}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
          description="scheduled for next 14 days"
        />
      </div>

      {/* Two Column Layout: Main Maintenance Table & Calendar Planner */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Service Tickets */}
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <div>
                <h3 className="font-bold text-slate-800">Workshop Tickets</h3>
                <p className="text-xs text-slate-400">Manage ongoing mechanical repairs and inspections</p>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={filteredMaintenance}
                searchKey="issue"
                searchPlaceholder="Search issue, vehicle..."
                filterComponent={FilterSection}
                itemsPerPage={10}
              />
            </CardContent>
          </Card>
        </div>

        {/* Visual Weekly Planner Schedule */}
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <div>
                <h3 className="font-bold text-slate-800">Weekly Service Schedule</h3>
                <p className="text-xs text-slate-400">Workshop bookings for July 12 - July 18</p>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" className="p-1" size="sm">
                  <ChevronLeft size={16} />
                </Button>
                <Button variant="ghost" className="p-1" size="sm">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {daysOfWeek.map((dayObj) => {
                const dayTasks = maintenance.filter(m => m.date === dayObj.fullDate);
                const isToday = dayObj.fullDate === '2026-07-12'; // Current Date context
                
                return (
                  <div 
                    key={dayObj.date} 
                    className={`
                      flex gap-3 items-start p-3 rounded-xl border transition-colors
                      ${isToday ? 'bg-blue-50/40 border-blue-200' : 'bg-white border-slate-100 hover:bg-slate-50/50'}
                    `}
                  >
                    {/* Day Column */}
                    <div className={`
                      flex flex-col items-center justify-center h-12 w-12 rounded-lg flex-shrink-0 font-semibold
                      ${isToday ? 'bg-brand-blue text-white shadow-sm' : 'bg-slate-100 text-slate-600'}
                    `}>
                      <span className="text-[10px] uppercase leading-none">{dayObj.day}</span>
                      <span className="text-lg leading-tight mt-0.5">{dayObj.date}</span>
                    </div>

                    {/* Booking Logs */}
                    <div className="flex-1 space-y-1.5 self-center">
                      {dayTasks.length > 0 ? (
                        dayTasks.map((task) => {
                          const veh = vehicles.find(v => v.id === task.vehicleId);
                          return (
                            <div 
                              key={task.id} 
                              onClick={() => { setSelectedTask(task); setIsTaskModalOpen(true); }}
                              className="text-xs p-2 rounded-lg bg-slate-50 border border-slate-100 hover:border-slate-300 transition-all cursor-pointer flex justify-between items-center"
                            >
                              <div className="flex flex-col truncate">
                                <span className="font-bold text-slate-800 leading-snug">{veh?.model || task.vehicleId}</span>
                                <span className="text-[10px] text-slate-400 font-semibold truncate max-w-[150px]">{task.issue}</span>
                              </div>
                              <Badge variant={priorityColors[task.priority]} size="sm">
                                {task.priority}
                              </Badge>
                            </div>
                          );
                        })
                      ) : (
                        <span className="text-xs text-slate-400 font-medium italic block py-2.5">
                          No workshops booked
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Maintenance details modal */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title={`Service Ticket Detail: ${selectedTask?.id}`}
        size="md"
      >
        {selectedTask && (
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{selectedTask.issue}</h3>
                <span className="text-xs text-slate-400 font-semibold">
                  Scheduled for: <b>{selectedTask.date}</b> &bull; Provider: {selectedTask.mechanic}
                </span>
              </div>
              <Badge variant={statusColors[selectedTask.status]} dot>
                {selectedTask.status}
              </Badge>
            </div>

            {/* Mechanics and cost */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1">
                <span className="text-slate-400 block uppercase font-bold">Vehicle Details</span>
                <span className="text-slate-800 font-bold block text-sm">
                  {vehicles.find(v => v.id === selectedTask.vehicleId)?.model || selectedTask.vehicleId}
                </span>
                <span className="text-slate-400 font-medium block">
                  Reg: {vehicles.find(v => v.id === selectedTask.vehicleId)?.vehicleNumber || ''}
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1 flex flex-col justify-center">
                <span className="text-slate-400 block uppercase font-bold">Estimated Cost</span>
                <span className="text-slate-800 font-bold text-sm block">
                  {selectedTask.cost === 0 ? 'Warranty Coverage' : `$${selectedTask.cost.toFixed(2)}`}
                </span>
                <span className="text-[10px] text-slate-400 font-medium block">Priority Level: {selectedTask.priority}</span>
              </div>
            </div>

            {/* Simulated instructions */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450">Diagnostic Diagnostics Guidelines</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Check all engine control modules for fault codes. Test battery health cells individually and inspect fluid lines for pressure compliance. Provide full report within 24 hours of vehicle dropoff.
              </p>
            </div>

            {/* Modal actions */}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button variant="secondary" onClick={() => setIsTaskModalOpen(false)}>
                Close
              </Button>
              {selectedTask.status !== 'Completed' && (
                <Button 
                  variant="success" 
                  onClick={() => { 
                    setIsTaskModalOpen(false); 
                    setToast({ show: true, message: `Ticket ${selectedTask.id} marked as Completed.`, type: 'success' }); 
                  }}
                >
                  Mark Completed
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Maintenance;
