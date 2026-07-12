import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Route, Eye, Search, Plus, Calendar, Compass, MapPin, Navigation } from 'lucide-react';

import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Card, { CardContent } from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Select from '../components/Select';
import Modal from '../components/Modal';
import Avatar from '../components/Avatar';
import Toast from '../components/Toast';

import { trips, vehicles, drivers } from '../data/mockData';

export const Trips = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [driverFilter, setDriverFilter] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('');
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [isTimelineModalOpen, setIsTimelineModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Status mapping
  const statusColors = {
    'Completed': 'success',
    'In Progress': 'primary',
    'Delayed': 'warning',
    'Cancelled': 'danger'
  };

  // Build filter choices dynamically
  const driverChoices = useMemo(() => {
    return drivers.map(d => ({ value: d.id, label: d.name }));
  }, []);

  const vehicleChoices = useMemo(() => {
    return vehicles.map(v => ({ value: v.id, label: `${v.model} (${v.vehicleNumber})` }));
  }, []);

  // Filter trips
  const filteredTrips = useMemo(() => {
    return trips.filter(t => {
      const matchesSearch = t.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            t.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            t.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === '' || t.status === statusFilter;
      const matchesDriver = driverFilter === '' || t.driverId === driverFilter;
      const matchesVehicle = vehicleFilter === '' || t.vehicleId === vehicleFilter;
      return matchesSearch && matchesStatus && matchesDriver && matchesVehicle;
    });
  }, [searchTerm, statusFilter, driverFilter, vehicleFilter]);

  const handleCreateTrip = () => {
    setToast({ show: true, message: 'This is a demo. Trip scheduling is disabled in preview mode.', type: 'info' });
  };

  // Columns Setup
  const columns = [
    {
      header: 'Trip ID',
      accessor: 'id',
      sortable: true,
      className: 'font-semibold text-slate-800'
    },
    {
      header: 'Vehicle',
      accessor: 'vehicleId',
      sortable: true,
      render: (val) => {
        const vehicle = vehicles.find(v => v.id === val);
        return (
          <div className="flex flex-col">
            <span className="font-bold text-slate-850 text-xs">{vehicle?.model || val}</span>
            <span className="text-[10px] text-slate-400 font-semibold">{vehicle?.vehicleNumber || ''}</span>
          </div>
        );
      }
    },
    {
      header: 'Driver',
      accessor: 'driverId',
      sortable: true,
      render: (val) => {
        const driver = drivers.find(d => d.id === val);
        return (
          <div className="flex items-center gap-2">
            <Avatar src={driver?.photo} name={driver?.name} size="xs" />
            <span className="font-semibold text-slate-700 text-xs">{driver?.name || val}</span>
          </div>
        );
      }
    },
    {
      header: 'Origin & Pickup',
      accessor: 'origin',
      render: (val, row) => (
        <div className="flex flex-col text-xs">
          <span className="font-bold text-slate-700">{val}</span>
          <span className="text-[10px] text-slate-400 font-semibold">{row.pickup}</span>
        </div>
      )
    },
    {
      header: 'Destination',
      accessor: 'destination',
      render: (val, row) => (
        <div className="flex flex-col text-xs">
          <span className="font-bold text-slate-700">{val}</span>
          <span className="text-[10px] text-slate-400 font-semibold">{row.destinationDate}</span>
        </div>
      )
    },
    {
      header: 'Distance & Time',
      accessor: 'distance',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col text-xs font-semibold text-slate-500">
          <span>{val} miles</span>
          <span className="text-[10px] text-slate-400">{row.estimatedTime}</span>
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
      header: 'Expense Cost',
      accessor: 'expense',
      sortable: true,
      render: (val) => `$${val.toFixed(2)}`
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
            setIsTimelineModalOpen(true);
          }}
          icon={Eye}
        >
          Timeline
        </Button>
      )
    }
  ];

  const FilterSection = (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        placeholder="All Statuses"
        options={[
          { value: 'Completed', label: 'Completed' },
          { value: 'In Progress', label: 'In Progress' },
          { value: 'Delayed', label: 'Delayed' },
          { value: 'Cancelled', label: 'Cancelled' }
        ]}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-36"
      />
      <Select
        placeholder="All Drivers"
        options={driverChoices}
        value={driverFilter}
        onChange={(e) => setDriverFilter(e.target.value)}
        className="w-40"
      />
      <Select
        placeholder="All Vehicles"
        options={vehicleChoices}
        value={vehicleFilter}
        onChange={(e) => setVehicleFilter(e.target.value)}
        className="w-48"
      />
      {(statusFilter || driverFilter || vehicleFilter || searchTerm) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
            setStatusFilter('');
            setDriverFilter('');
            setVehicleFilter('');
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
        title="Transit Logs & Trips"
        description="Monitor current dispatch logs, routes, distances, and toll expenses"
        breadcrumbs={[{ label: 'Trips' }]}
        actions={
          <Button variant="primary" icon={Plus} onClick={handleCreateTrip}>
            Dispatch Route
          </Button>
        }
      />

      {/* Main Table Card */}
      <Card>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredTrips}
            searchKey="destination"
            searchPlaceholder="Search destination..."
            filterComponent={FilterSection}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>

      {/* Trip Timeline Modal */}
      <Modal
        isOpen={isTimelineModalOpen}
        onClose={() => setIsTimelineModalOpen(false)}
        title={`Trip Progress Tracker: ${selectedTrip?.id}`}
        size="md"
      >
        {selectedTrip && (
          <div className="space-y-6">
            {/* Short specs */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <div>
                <span className="text-slate-400 block uppercase font-bold">Departure Point</span>
                <span className="font-bold text-slate-800 text-sm">{selectedTrip.origin}</span>
                <span className="text-[10px] text-slate-400 block font-semibold">{selectedTrip.pickup}</span>
              </div>
              <div>
                <span className="text-slate-400 block uppercase font-bold">Delivery Endpoint</span>
                <span className="font-bold text-slate-800 text-sm">{selectedTrip.destination}</span>
                <span className="text-[10px] text-slate-400 block font-semibold">{selectedTrip.destinationDate}</span>
              </div>
              <div className="mt-2 border-t border-slate-200/60 pt-2 col-span-2 flex justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Vehicle</span>
                  <span className="font-bold text-slate-700">
                    {vehicles.find(v => v.id === selectedTrip.vehicleId)?.model || selectedTrip.vehicleId}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Operator</span>
                  <span className="font-bold text-slate-700">
                    {drivers.find(d => d.id === selectedTrip.driverId)?.name || selectedTrip.driverId}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Fares / Expense</span>
                  <span className="font-bold text-slate-700">${selectedTrip.expense.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Progress Log */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-3 flex items-center gap-1">
                <Compass size={14} className="text-brand-blue" /> Dispatch Milestones & Timings
              </h4>
              <div className="relative pl-6 space-y-5 before:absolute before:left-[7px] before:top-2 before:bottom-6 before:w-[2px] before:bg-slate-100">
                {selectedTrip.timeline?.map((step, idx) => (
                  <div key={idx} className="relative z-10 -ml-6 flex gap-3.5 items-start">
                    <span className={`h-4 w-4 rounded-full border-2 border-white flex-shrink-0 mt-0.5 shadow-sm ${
                      idx === selectedTrip.timeline.length - 1 ? 'bg-brand-blue ring-4 ring-blue-100' : 'bg-slate-350'
                    }`} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 leading-tight">{step.title}</span>
                      <span className="text-[10px] text-slate-400 font-semibold mb-1">{step.time}</span>
                      <p className="text-xs text-slate-500 leading-normal">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button variant="secondary" onClick={() => setIsTimelineModalOpen(false)}>
                Close Panel
              </Button>
              <Button 
                variant="primary" 
                onClick={() => { 
                  setIsTimelineModalOpen(false); 
                  setToast({ show: true, message: `Pinging driver geolocation status... (demo)`, type: 'info' }); 
                }}
              >
                Trace Geolocation
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Trips;
