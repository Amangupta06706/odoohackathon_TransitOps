import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, UserPlus, Search, Eye, Award, CheckCircle2, 
  MapPin, ShieldAlert, Star, Phone, Shield, FileText 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Card, { CardContent } from '../components/Card';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Select from '../components/Select';
import Modal from '../components/Modal';
import Avatar from '../components/Avatar';
import Toast from '../components/Toast';

import { drivers, vehicles } from '../data/mockData';

export const Drivers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Status indicator maps
  const statusColors = {
    'Available': 'success',
    'On Trip': 'primary',
    'On Leave': 'warning',
    'Inactive': 'danger'
  };

  // Calculations for Stat Cards
  const totalDriversCount = drivers.length;
  const availableCount = drivers.filter(d => d.status === 'Available').length;
  const onTripCount = drivers.filter(d => d.status === 'On Trip').length;
  const inactiveCount = drivers.filter(d => d.status === 'Inactive' || d.status === 'On Leave').length;

  // Filtered data
  const filteredDrivers = useMemo(() => {
    return drivers.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            d.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            d.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === '' || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const handleAddDriver = () => {
    setToast({ show: true, message: 'This is a demo. Adding drivers is disabled in preview mode.', type: 'info' });
  };

  // Table Columns Setup
  const columns = [
    {
      header: 'Driver',
      accessor: 'name',
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <Avatar src={row.photo} name={val} size="sm" />
          <div className="flex flex-col">
            <span className="font-bold text-slate-850 leading-tight">{val}</span>
            <span className="text-[10px] text-slate-400 font-semibold">{row.id}</span>
          </div>
        </div>
      )
    },
    {
      header: 'License Number',
      accessor: 'licenseNumber',
      sortable: true,
      className: 'font-mono text-xs'
    },
    {
      header: 'Phone',
      accessor: 'phone',
      render: (val) => <span className="text-xs font-semibold text-slate-500">{val}</span>
    },
    {
      header: 'Assigned Vehicle',
      accessor: 'assignedVehicleId',
      sortable: true,
      render: (val) => {
        if (!val) return <span className="text-slate-400 font-medium italic">Unassigned</span>;
        const vehicle = vehicles.find(v => v.id === val);
        return (
          <div className="flex flex-col">
            <span className="font-bold text-slate-855 text-xs">{vehicle?.model || val}</span>
            <span className="text-[9px] text-slate-400 font-semibold">{vehicle?.vehicleNumber || ''}</span>
          </div>
        );
      }
    },
    {
      header: 'Experience',
      accessor: 'experience',
      sortable: true
    },
    {
      header: 'Rating & Quality',
      accessor: 'rating',
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-1.5">
          <span className="flex items-center text-amber-500 font-bold gap-0.5 text-xs">
            <Star size={12} fill="currentColor" /> {val.toFixed(1)}
          </span>
          <span className="text-[10px] text-slate-400 font-semibold">
            Score: {row.performanceScore}%
          </span>
        </div>
      )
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
            setSelectedDriver(row);
            setIsProfileModalOpen(true);
          }}
          icon={Eye}
        >
          Profile
        </Button>
      )
    }
  ];

  const FilterSection = (
    <div className="flex items-center gap-3">
      <Select
        placeholder="Filter Status"
        options={[
          { value: 'Available', label: 'Available' },
          { value: 'On Trip', label: 'On Trip' },
          { value: 'On Leave', label: 'On Leave' },
          { value: 'Inactive', label: 'Inactive' }
        ]}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-40"
      />
      {(statusFilter || searchTerm) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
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
      {/* Toast Notifier */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <PageHeader
        title="Drivers Registry"
        description="Manage vehicle operators, license statuses, ratings and safety scores"
        breadcrumbs={[{ label: 'Drivers' }]}
        actions={
          <Button variant="primary" icon={UserPlus} onClick={handleAddDriver}>
            Add Driver
          </Button>
        }
      />

      {/* KPI stats display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Drivers"
          value={totalDriversCount}
          icon={Users}
          iconBg="bg-blue-50"
          iconColor="text-brand-blue"
        />
        <StatCard
          title="Available Duty"
          value={availableCount}
          icon={CheckCircle2}
          iconBg="bg-emerald-50"
          iconColor="text-brand-emerald"
          description="ready for dispatch"
        />
        <StatCard
          title="Active On Trip"
          value={onTripCount}
          icon={MapPin}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-650"
          description="currently driving"
        />
        <StatCard
          title="Inactive / Leave"
          value={inactiveCount}
          icon={ShieldAlert}
          iconBg="bg-amber-50"
          iconColor="text-amber-500"
          description="off duty registry"
        />
      </div>

      {/* Table view */}
      <Card>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredDrivers}
            searchKey="name"
            searchPlaceholder="Search driver name, license, id..."
            filterComponent={FilterSection}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>

      {/* Driver Profile Detail Modal */}
      <Modal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        title={`Driver Record Card: ${selectedDriver?.id}`}
        size="md"
      >
        {selectedDriver && (
          <div className="space-y-6">
            {/* Header section */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <Avatar src={selectedDriver.photo} name={selectedDriver.name} size="lg" />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900">{selectedDriver.name}</h3>
                  <Badge variant={statusColors[selectedDriver.status]} dot>
                    {selectedDriver.status}
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  CDL: <span className="font-mono">{selectedDriver.licenseNumber}</span>
                </p>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                  <Star size={12} fill="currentColor" />
                  <span>{selectedDriver.rating.toFixed(1)} Safety Rating</span>
                </div>
              </div>
            </div>

            {/* Performance Metric Block */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Trips Completed</span>
                <span className="text-xl font-bold text-slate-800">{selectedDriver.tripsCompleted}</span>
              </div>
              <div className="h-10 w-[1px] bg-slate-200" />
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Safety Score</span>
                <span className="text-xl font-bold text-brand-emerald">{selectedDriver.performanceScore}%</span>
              </div>
              <div className="h-10 w-[1px] bg-slate-200" />
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Tenure</span>
                <span className="text-xl font-bold text-slate-700">{selectedDriver.experience}</span>
              </div>
            </div>

            {/* Contact Details & Emergency Contacts */}
            <div className="space-y-4 text-xs font-semibold">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2 flex items-center gap-1.5">
                  <Phone size={13} /> Contact Information
                </h4>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-450">Mobile:</span>
                    <span className="text-slate-700">{selectedDriver.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Current Vehicle Assignment:</span>
                    <span className="text-slate-700">
                      {selectedDriver.assignedVehicleId 
                        ? (vehicles.find(v => v.id === selectedDriver.assignedVehicleId)?.model || selectedDriver.assignedVehicleId)
                        : 'None Assigned'
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2 flex items-center gap-1.5">
                  <Shield size={13} /> Emergency Contact
                </h4>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-450">Contact Name:</span>
                    <span className="text-slate-700">{selectedDriver.emergencyContact.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Relationship:</span>
                    <span className="text-slate-700">{selectedDriver.emergencyContact.relationship}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Emergency Phone:</span>
                    <span className="text-slate-700">{selectedDriver.emergencyContact.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button variant="secondary" onClick={() => setIsProfileModalOpen(false)}>
                Close
              </Button>
              <Button 
                variant="primary" 
                onClick={() => { 
                  setIsProfileModalOpen(false); 
                  setToast({ show: true, message: `Opening dispatch messenger for ${selectedDriver.name} (demo)...`, type: 'info' }); 
                }}
              >
                Message Driver
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Drivers;
