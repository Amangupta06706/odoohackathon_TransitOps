import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Truck, Plus, Search, Eye, Edit2, Trash2, Shield, Calendar, 
  Settings, Key, AlertTriangle, Battery, Gauge, Sparkles 
} from 'lucide-react';

import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Card, { CardContent } from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';

import { vehicles, drivers, maintenance } from '../data/mockData';

export const Vehicles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  
  // Modal toggle states
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState(null);
  
  // Action notifications
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Status badges color map
  const statusColors = {
    'Available': 'success',
    'On Trip': 'primary',
    'Maintenance': 'warning',
    'Out of Service': 'danger'
  };

  // Filter vehicles data
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const matchesSearch = v.model.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            v.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            v.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === '' || v.status === statusFilter;
      const matchesType = typeFilter === '' || v.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchTerm, statusFilter, typeFilter]);

  // Handler buttons (Simulations only)
  const handleAddVehicle = () => {
    setToast({ show: true, message: 'This is a demo. Adding vehicles is disabled in preview mode.', type: 'info' });
  };

  const handleEditVehicle = (vehicle) => {
    setToast({ show: true, message: `Editing details for ${vehicle.id} is disabled in preview mode.`, type: 'info' });
  };

  const handleDeleteClick = (vehicle) => {
    setVehicleToDelete(vehicle);
    setIsConfirmDeleteOpen(true);
  };

  const confirmDelete = () => {
    setToast({ show: true, message: `Vehicle ${vehicleToDelete?.id} has been deleted (mock).`, type: 'success' });
    setIsConfirmDeleteOpen(false);
  };

  // Table Columns Setup
  const columns = [
    {
      header: 'Vehicle ID',
      accessor: 'id',
      sortable: true,
      className: 'font-semibold text-slate-800'
    },
    {
      header: 'Model',
      accessor: 'model',
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <img 
            src={row.image} 
            alt={val} 
            className="w-10 h-10 object-cover rounded-lg border border-slate-100 flex-shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-bold text-slate-850 leading-snug">{val}</span>
            <span className="text-[10px] text-slate-400 font-semibold">{row.vehicleNumber}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Type',
      accessor: 'type',
      sortable: true
    },
    {
      header: 'Capacity',
      accessor: 'capacity',
      sortable: true
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (val) => <Badge variant={statusColors[val]} dot>{val}</Badge>
    },
    {
      header: 'Mileage',
      accessor: 'mileage',
      sortable: true,
      render: (val) => `${val.toLocaleString()} mi`
    },
    {
      header: 'Power Source',
      accessor: 'fuelType',
      sortable: true,
      render: (val, row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-700">{val}</span>
          {val === 'Electric' ? (
            <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5">
              <Battery size={10} /> {row.fuelLevel}% charge
            </span>
          ) : (
            <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-0.5">
              <Gauge size={10} /> {row.fuelLevel}% tank
            </span>
          )}
        </div>
      )
    },
    {
      header: 'Next Service',
      accessor: 'nextService',
      sortable: true,
      render: (val) => {
        const isNear = new Date(val) < new Date('2026-07-25');
        return (
          <span className={`text-xs font-semibold ${isNear ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
            {val}
          </span>
        );
      }
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedVehicle(row);
              setIsViewModalOpen(true);
            }}
            className="p-1.5 hover:bg-blue-50 text-brand-blue"
          >
            <Eye size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEditVehicle(row)}
            className="p-1.5 hover:bg-slate-150 text-slate-500 hover:text-slate-700"
          >
            <Edit2 size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row)}
            className="p-1.5 hover:bg-red-50 text-red-500"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      )
    }
  ];

  // Helper filters component
  const FilterSection = (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        placeholder="Filter Status"
        options={[
          { value: 'Available', label: 'Available' },
          { value: 'On Trip', label: 'On Trip' },
          { value: 'Maintenance', label: 'Maintenance' },
          { value: 'Out of Service', label: 'Out of Service' }
        ]}
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-40"
      />
      <Select
        placeholder="Filter Type"
        options={[
          { value: 'Van', label: 'Van' },
          { value: 'EV Van', label: 'EV Van' },
          { value: 'Semi', label: 'Semi' },
          { value: 'EV Truck', label: 'EV Truck' },
          { value: 'Truck', label: 'Truck' }
        ]}
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="w-40"
      />
      {(statusFilter || typeFilter || searchTerm) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => {
            setStatusFilter('');
            setTypeFilter('');
            setSearchTerm('');
          }}
          className="text-xs"
        >
          Reset Filters
        </Button>
      )}
    </div>
  );

  // Associated details for selected vehicle
  const vehicleDriver = selectedVehicle 
    ? drivers.find(d => d.id === selectedVehicle.assignedDriverId) 
    : null;

  const vehicleMaintenance = selectedVehicle
    ? maintenance.filter(m => m.vehicleId === selectedVehicle.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <PageHeader
        title="Fleet Vehicles"
        description="Registry of operational delivery vans, semis, and electric fleets"
        breadcrumbs={[{ label: 'Vehicles' }]}
        actions={
          <Button variant="primary" icon={Plus} onClick={handleAddVehicle}>
            Add Vehicle
          </Button>
        }
      />

      {/* Main Table view */}
      <Card>
        <CardContent>
          <DataTable
            columns={columns}
            data={filteredVehicles}
            searchKey="model"
            searchPlaceholder="Search model, number, id..."
            filterComponent={FilterSection}
            itemsPerPage={10}
          />
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isConfirmDeleteOpen}
        onClose={() => setIsConfirmDeleteOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Fleet Vehicle"
        description={`Are you sure you want to delete vehicle ${vehicleToDelete?.id} (${vehicleToDelete?.model}) from registry? This action is permanent.`}
        confirmText="Delete Vehicle"
      />

      {/* Vehicle Details Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title={`Vehicle Information Card: ${selectedVehicle?.id}`}
        size="lg"
      >
        {selectedVehicle && (
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 border-b border-slate-100">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.model}
                className="w-24 h-24 object-cover rounded-2xl border border-slate-100 shadow"
              />
              <div className="text-center sm:text-left space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-xl font-bold text-slate-900">{selectedVehicle.model}</h3>
                  <Badge variant={statusColors[selectedVehicle.status]} dot>
                    {selectedVehicle.status}
                  </Badge>
                </div>
                <p className="text-sm font-semibold text-slate-450">{selectedVehicle.vehicleNumber} &bull; {selectedVehicle.type}</p>
                <div className="flex items-center justify-center sm:justify-start gap-3 text-xs font-semibold text-slate-400 pt-1">
                  <span>Mileage: <b>{selectedVehicle.mileage.toLocaleString()} mi</b></span>
                  <span>Power: <b>{selectedVehicle.fuelType}</b></span>
                </div>
              </div>
            </div>

            {/* Content columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Specs & Registration */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2.5 flex items-center gap-1">
                    <Settings size={14} /> Mechanical Specifications
                  </h4>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xs font-semibold">
                    <div className="flex justify-between">
                      <span className="text-slate-450">Engine / Battery:</span>
                      <span className="text-slate-700">{selectedVehicle.specifications.engine}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-450">Transmission:</span>
                      <span className="text-slate-700">{selectedVehicle.specifications.transmission}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-450">Payload capacity:</span>
                      <span className="text-slate-700">{selectedVehicle.specifications.payload}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-450">Average efficiency:</span>
                      <span className="text-slate-700">{selectedVehicle.efficiency}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2.5 flex items-center gap-1">
                    <Shield size={14} /> Documentation & Protection
                  </h4>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2.5 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase leading-none">Insurance Provider</span>
                      <span className="font-bold text-slate-700">{selectedVehicle.insurance.provider}</span>
                      <span className="text-[10px] text-slate-400 font-medium block">Policy: {selectedVehicle.insurance.policyNumber} &bull; Exp: {selectedVehicle.insurance.expiryDate}</span>
                    </div>
                    <div className="border-t border-slate-100 pt-2">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase leading-none">Registration ID</span>
                      <span className="font-bold text-slate-700">{selectedVehicle.registration.regNumber}</span>
                      <span className="text-[10px] text-slate-400 font-medium block">Expiry: {selectedVehicle.registration.expiryDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assigned Driver & Maintenance History */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2.5 flex items-center gap-1">
                    <Key size={14} /> Assigned Driver
                  </h4>
                  {vehicleDriver ? (
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
                      <img
                        src={vehicleDriver.photo}
                        alt={vehicleDriver.name}
                        className="w-10 h-10 object-cover rounded-full border border-white shadow-sm"
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800 leading-tight">{vehicleDriver.name}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{vehicleDriver.licenseNumber}</span>
                      </div>
                      <Badge variant="success" size="sm" className="ml-auto">Active</Badge>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 text-amber-700 rounded-xl text-xs font-semibold">
                      <AlertTriangle size={16} />
                      <span>No primary driver currently assigned to this vehicle</span>
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-2.5 flex items-center gap-1">
                    <Calendar size={14} /> Maintenance Logs
                  </h4>
                  {vehicleMaintenance.length > 0 ? (
                    <div className="space-y-2">
                      {vehicleMaintenance.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs p-2 rounded-lg border border-slate-100">
                          <div>
                            <span className="font-bold text-slate-700 block leading-tight">{item.issue}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">{item.date} &bull; {item.mechanic}</span>
                          </div>
                          <Badge variant={item.status === 'Completed' ? 'success' : 'warning'} size="sm">
                            {item.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-xs text-slate-400 font-medium">
                      No maintenance events logged for this vehicle.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <Button variant="secondary" onClick={() => setIsViewModalOpen(false)}>
                Close
              </Button>
              <Button variant="primary" onClick={() => { setIsViewModalOpen(false); handleEditVehicle(selectedVehicle); }}>
                Edit Vehicle Details
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Vehicles;
