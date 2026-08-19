import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Filter, Search, Plus, ArrowLeft, Truck, Activity, CheckCircle, XCircle, MapPin, Building, User, FileText, Upload, AlertCircle, ShieldAlert, Wrench, Calendar, Edit } from 'lucide-react';
import './ModuleView.css';
import './TruckMasterView.css';

const TruckMasterView = ({ moduleConfig, userRole }) => {
  const hasAccess = moduleConfig.roles.includes(userRole);

  const { 
    fleets, vehicles, drivers, loads,
    maintenanceSchedules, maintenanceRecords,
    createVehicle, updateVehicle, updateVehicleStatus, 
    addVehicleDocument, updateVehicleDocumentStatus 
  } = useMockData();
  
  const subModules = moduleConfig.subModules || ['Truck Directory', 'Maintenance Schedule', 'Maintenance Records', 'Maintenance Alerts'];
  const [activeTab, setActiveTab] = useState(0);
  const activeSubModule = subModules[activeTab];

  const [viewState, setViewState] = useState('list'); // 'list', 'detail', 'create', 'edit'
  const [selectedTruckId, setSelectedTruckId] = useState(null);
  
  // Modals state
  const [actionModal, setActionModal] = useState(null); // 'status', 'upload-document', 'verify-document'
  
  // Search/Filter state
  const [searchQuery, setSearchQuery] = useState('');

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  // Permission Matrix logic
  const canViewAll = userRole === 'admin';
  const canCreate = userRole === 'admin'; // Only Admin can create trucks according to spec (unless supported by other business flows, but we'll restrict to admin for now)
  const canVerify = userRole === 'admin' || userRole === 'fleet_manager';

  // A helper to determine which fleet ID the current user belongs to
  const getMyFleetId = () => {
    if (userRole === 'fleet_manager') return 'FLT-005'; // Mock Fleet Manager Fleet
    if (userRole === 'vehicle_provider') return 'FLT-006'; // Mock Vehicle Provider Fleet
    return null;
  };

  // Determine visibility scope
  const visibleVehicles = vehicles.filter(v => {
    let hasRoleAccess = false;
    if (userRole === 'admin') hasRoleAccess = true;
    else if (userRole === 'fleet_manager' || userRole === 'vehicle_provider') {
      const myFleetId = getMyFleetId();
      hasRoleAccess = v.fleetId === myFleetId;
    }

    if (!hasRoleAccess) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (v.registrationNumber?.toLowerCase().includes(q) || v.id.toLowerCase().includes(q));
    }

    return true;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active': return 'badge-success';
      case 'Inactive': return 'badge-warning';
      case 'Under Maintenance': return 'badge-warning bg-warning/10 text-warning border-warning/20';
      case 'Suspended': return 'badge-danger bg-danger text-white border-danger';
      default: return 'badge-info';
    }
  };

  const getAvailabilityBadgeClass = (availability) => {
    switch (availability) {
      case 'Available': return 'badge-success bg-success/10 text-success border-success/20';
      case 'Assigned': return 'badge-info bg-info/10 text-info border-info/20';
      case 'On Trip': return 'badge-primary bg-primary/10 text-primary border-primary/20';
      case 'Unavailable': return 'badge-danger bg-danger/10 text-danger border-danger/20';
      default: return 'badge-info';
    }
  };

  const renderList = () => {
    return (
      <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden animate-fade-in">
        <div className="content-header">
          <h2>Trucks Directory</h2>
          <div className="search-bar search-bar-small bg-white px-3 py-2 rounded-lg border border-border flex items-center gap-2">
            <Search size={16} className="text-muted"/>
            <input 
              type="text" 
              placeholder="Search Reg No or ID..." 
              className="bg-transparent border-none outline-none text-sm w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          {visibleVehicles.length === 0 ? (
            <div className="p-12 text-center text-muted">
              No trucks found in your operational scope.
            </div>
          ) : (
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Reg Number</th>
                  <th>Truck ID</th>
                  <th>Fleet</th>
                  <th>Status</th>
                  <th>Availability</th>
                  <th>Docs Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleVehicles.map((truck) => {
                  const fleet = fleets.find(f => f.id === truck.fleetId);
                  const fleetName = fleet ? fleet.name : 'Independent';
                  
                  const hasExpiredDoc = (truck.documents || []).some(doc => doc.status === 'Expired');
                  const hasPendingDoc = (truck.documents || []).some(doc => doc.status === 'Pending Verification');
                  const hasRejectedDoc = (truck.documents || []).some(doc => doc.status === 'Rejected');
                  
                  let docStatusNode = <span className="text-success flex items-center gap-1"><CheckCircle size={14}/> Verified</span>;
                  if (hasExpiredDoc) docStatusNode = <span className="text-danger flex items-center gap-1"><AlertCircle size={14}/> Expired</span>;
                  else if (hasRejectedDoc) docStatusNode = <span className="text-danger flex items-center gap-1"><ShieldAlert size={14}/> Rejected</span>;
                  else if (hasPendingDoc) docStatusNode = <span className="text-warning flex items-center gap-1"><Activity size={14}/> Pending</span>;
                  else if (!truck.documents || truck.documents.length === 0) docStatusNode = <span className="text-muted">No Docs</span>;

                  return (
                    <tr key={truck.id} className="table-row-hover transition-colors">
                      <td className="font-bold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Truck size={16} />
                        </div>
                        {truck.registrationNumber}
                      </td>
                      <td className="font-medium text-primary text-sm">{truck.id}</td>
                      <td>{fleetName}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(truck.status)}`}>{truck.status}</span>
                      </td>
                      <td>
                        <span className={`badge ${getAvailabilityBadgeClass(truck.availability)}`}>{truck.availability}</span>
                      </td>
                      <td className="font-medium text-sm">
                        {docStatusNode}
                      </td>
                      <td className="text-right">
                        <button 
                          className="btn btn-secondary btn-sm"
                          onClick={() => { setSelectedTruckId(truck.id); setViewState('detail'); }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  };

  const renderMaintenanceSchedule = () => {
    return (
      <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden animate-fade-in">
        <div className="content-header">
          <h2>Maintenance Schedule</h2>
          <div className="search-bar search-bar-small bg-white px-3 py-2 rounded-lg border border-border flex items-center gap-2">
            <Search size={16} className="text-muted"/>
            <input type="text" placeholder="Search vehicle..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>
        </div>
        <div className="table-container">
          <table className="mock-table">
            <thead>
              <tr>
                <th>Schedule ID</th>
                <th>Vehicle Reg</th>
                <th>Task</th>
                <th>Service Type</th>
                <th>Scheduled Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceSchedules.map((schedule) => {
                const vehicle = vehicles.find(v => v.id === schedule.vehicleId);
                const regNum = vehicle ? vehicle.registrationNumber : schedule.vehicleId;
                return (
                  <tr key={schedule.id} className="table-row-hover">
                    <td className="font-medium">{schedule.id}</td>
                    <td className="font-bold">{regNum}</td>
                    <td>{schedule.serviceTask}</td>
                    <td><span className="badge badge-info">{schedule.type}</span></td>
                    <td>{schedule.scheduledDate}</td>
                    <td>
                      <span className={`badge ${schedule.priority === 'High' || schedule.priority === 'Critical' ? 'badge-danger' : 'badge-warning'}`}>
                        {schedule.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${schedule.status === 'Overdue' ? 'badge-danger' : 'badge-primary'}`}>
                        {schedule.status}
                      </span>
                    </td>
                    <td className="text-right">
                      <button className="btn btn-secondary btn-sm">Edit</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderMaintenanceRecords = () => {
    return (
      <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden animate-fade-in">
        <div className="content-header">
          <h2>Maintenance Records</h2>
          <div className="search-bar search-bar-small bg-white px-3 py-2 rounded-lg border border-border flex items-center gap-2">
            <Search size={16} className="text-muted"/>
            <input type="text" placeholder="Search history..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>
        </div>
        <div className="table-container">
          <table className="mock-table">
            <thead>
              <tr>
                <th>Record ID</th>
                <th>Vehicle Reg</th>
                <th>Task</th>
                <th>Completion Date</th>
                <th>Cost</th>
                <th>Vendor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceRecords.map((record) => {
                const vehicle = vehicles.find(v => v.id === record.vehicleId);
                const regNum = vehicle ? vehicle.registrationNumber : record.vehicleId;
                return (
                  <tr key={record.id} className="table-row-hover">
                    <td className="font-medium">{record.id}</td>
                    <td className="font-bold">{regNum}</td>
                    <td>{record.serviceTask}</td>
                    <td>{record.completionDate}</td>
                    <td className="font-medium text-danger">{record.cost}</td>
                    <td>{record.vendor}</td>
                    <td><span className="badge badge-success flex items-center gap-1 w-fit"><CheckCircle size={14}/> {record.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderMaintenanceAlerts = () => {
    const alerts = maintenanceSchedules.filter(s => s.status === 'Overdue' || s.priority === 'Critical');
    
    return (
      <div className="flex flex-col gap-6 animate-fade-in">
        <div className="card shadow-sm bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><AlertCircle size={24} className="text-danger"/> Active Maintenance Alerts</h2>
          <p className="text-muted">The following vehicles have critical or overdue maintenance tasks.</p>
        </div>
        
        {alerts.length === 0 ? (
          <div className="p-12 text-center text-muted card bg-surface">
            <CheckCircle size={48} className="mx-auto mb-4 text-success opacity-50"/>
            No active maintenance alerts. Your fleet is up to date!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {alerts.map(alert => {
              const vehicle = vehicles.find(v => v.id === alert.vehicleId);
              return (
                <div key={alert.id} className="card bg-surface border-l-4 border-l-danger p-6 shadow-sm flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{vehicle ? vehicle.registrationNumber : alert.vehicleId}</h3>
                      <span className="text-sm text-muted">Task: {alert.serviceTask}</span>
                    </div>
                    <span className="badge badge-danger uppercase">{alert.status}</span>
                  </div>
                  <div className="bg-danger/5 p-4 rounded-lg flex items-center gap-4 text-danger text-sm">
                    <AlertCircle size={20}/>
                    <span>Scheduled for <strong>{alert.scheduledDate}</strong>. Immediate action required.</span>
                  </div>
                  <div className="flex justify-end gap-3 mt-2">
                    <button className="btn btn-secondary btn-sm">Snooze</button>
                    <button className="btn btn-primary btn-sm bg-danger border-danger">Resolve</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderDetail = () => {
    const truck = vehicles.find(v => v.id === selectedTruckId);
    if (!truck) return null;

    const fleet = fleets.find(f => f.id === truck.fleetId);
    const fleetName = fleet ? fleet.name : 'Independent';

    const isEligible = truck.status === 'Active' && truck.availability === 'Available' && !(truck.documents || []).some(d => d.status === 'Expired');

    return (
      <div className="truck-detail animate-fade-in flex flex-col gap-6">
        {/* Header Block */}
        <div className="card shadow-sm bg-surface border border-border rounded-xl p-8 border-l-4 border-l-primary flex-between items-start">
          <div className="flex gap-6 items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl">
              <Truck size={40} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold">{truck.registrationNumber}</h2>
                <span className={`badge ${getStatusBadgeClass(truck.status)} px-3 py-1 uppercase tracking-wide font-bold`}>{truck.status}</span>
                <span className={`badge ${getAvailabilityBadgeClass(truck.availability)} px-3 py-1 uppercase tracking-wide font-bold`}>{truck.availability}</span>
                {isEligible && <span className="badge badge-success bg-success text-white px-3 py-1 uppercase tracking-wide font-bold"><CheckCircle size={14} className="inline mr-1"/> Dispatch Ready</span>}
              </div>
              <div className="text-muted flex items-center gap-4 text-sm font-medium mt-2">
                <span className="flex items-center gap-1 text-primary"><FileText size={16}/> {truck.id}</span>
                <span className="flex items-center gap-1"><MapPin size={16}/> {truck.location || truck.state}</span>
                <span className="flex items-center gap-1"><Building size={16}/> {fleetName}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            {(canCreate || (userRole === 'fleet_manager' || userRole === 'vehicle_provider')) && (
              <button className="btn btn-secondary" onClick={() => setViewState('edit')}>
                <Edit size={16} className="mr-1"/> Edit Info
              </button>
            )}
            <button className="btn btn-primary" onClick={() => setActionModal('status')}>
              <Activity size={16} className="mr-1"/> Manage Status
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Registration Info Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><FileText size={20}/> Registration</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">Registration Number</div>
                <strong className="text-sm block">{truck.registrationNumber || '-'}</strong>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-muted text-xs mb-1">Reg Date</div>
                  <strong className="text-sm block">{truck.registrationDate || '-'}</strong>
                </div>
                <div>
                  <div className="text-muted text-xs mb-1">Reg Expiry</div>
                  <strong className="text-sm block">{truck.registrationExpiry || '-'}</strong>
                </div>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">State/Region</div>
                <strong className="text-sm block">{truck.state || '-'}</strong>
              </div>
            </div>
          </div>

          {/* Vehicle Information Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><Wrench size={20}/> Vehicle Information</h3>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-muted text-xs mb-1">Truck Type</div>
                  <strong className="text-sm block">{truck.type || '-'}</strong>
                </div>
                <div>
                  <div className="text-muted text-xs mb-1">Capacity</div>
                  <strong className="text-sm block">{truck.capacity || '-'}</strong>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-muted text-xs mb-1">Make & Model</div>
                  <strong className="text-sm block">{truck.make} {truck.model}</strong>
                </div>
                <div>
                  <div className="text-muted text-xs mb-1">Mfg Year</div>
                  <strong className="text-sm block">{truck.year || '-'}</strong>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-muted text-xs mb-1">Body Type</div>
                  <strong className="text-sm block">{truck.bodyType || '-'}</strong>
                </div>
                <div>
                  <div className="text-muted text-xs mb-1">Fuel Type</div>
                  <strong className="text-sm block">{truck.fuelType || '-'}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Ownership Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><Building size={20}/> Ownership</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">Owner Name</div>
                <strong className="text-sm block">{truck.ownerName || '-'}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Organization & Fleet</div>
                <strong className="text-sm block">{truck.organization || '-'}</strong>
                <div className="text-sm text-primary mt-1">{fleetName}</div>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Ownership Type</div>
                <span className="badge badge-info inline-block">{truck.ownershipType || '-'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Operational Assignments & Documents row */}
        <div className="grid grid-cols-3 gap-6">
          
          <div className="col-span-2 flex flex-col gap-6">
            {/* Documents Table */}
            <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden">
              <div className="content-header border-b border-border">
                <h3 className="flex items-center gap-2 text-lg"><ShieldAlert size={20}/> Compliance Documents</h3>
                <button className="btn btn-primary btn-sm" onClick={() => setActionModal('upload-document')}>
                  <Upload size={14} className="mr-1"/> Add Document
                </button>
              </div>
              
              {(!truck.documents || truck.documents.length === 0) ? (
                <div className="text-center p-8 text-muted bg-surface rounded-lg border border-dashed border-border">No compliance documents uploaded.</div>
              ) : (
                <div className="table-container">
                  <table className="mock-table">
                    <thead>
                      <tr>
                        <th>Document Type</th>
                        <th>Doc Number</th>
                        <th>Expiry Date</th>
                        <th>Verification</th>
                        {canVerify && <th className="text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {truck.documents.map(doc => {
                        let badgeClass = 'bg-surface text-text border border-border';
                        if (doc.status === 'Verified') badgeClass = 'badge-success bg-success/10 text-success border-success/20';
                        if (doc.status === 'Pending Verification') badgeClass = 'badge-warning bg-warning/10 text-warning border-warning/20';
                        if (doc.status === 'Expired') badgeClass = 'badge-danger bg-danger/10 text-danger border-danger/20';
                        if (doc.status === 'Rejected') badgeClass = 'badge-danger bg-danger text-white border-danger';

                        return (
                          <tr key={doc.id} className="table-row-hover transition-colors">
                            <td className="font-bold">{doc.type}</td>
                            <td className="text-sm">{doc.number}</td>
                            <td className="text-sm font-medium">{doc.expiryDate}</td>
                            <td><span className={`badge ${badgeClass} text-xs`}>{doc.status}</span></td>
                            {canVerify && (
                              <td className="text-right">
                                <button className="btn btn-secondary btn-sm" onClick={() => { setActionModal('verify-document'); /* store doc id */ }}>
                                  Review
                                </button>
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-1 flex flex-col gap-6">
            {/* Operational Status */}
            <div className="card shadow-sm bg-surface border border-border rounded-xl p-8">
              <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><Activity size={20}/> Operational State</h3>
              
              <div className="bg-surface rounded-lg p-5 border border-border mb-6">
                <div className="text-sm text-muted mb-1">Current Driver Assignment</div>
                {!truck.driverId ? (
                  <div className="font-medium text-muted">No Driver Assigned</div>
                ) : (
                  <div className="font-bold text-lg flex items-center gap-2 text-primary">
                    <User size={16}/> {truck.driverId}
                  </div>
                )}
              </div>

              <div className="bg-surface rounded-lg p-5 border border-border mb-6">
                <div className="text-sm text-muted mb-1">Current Trip</div>
                {!truck.loadId ? (
                  <div className="font-medium text-muted">No Active Trip</div>
                ) : (
                  <div className="font-bold text-lg flex items-center gap-2">
                    <Truck size={16}/> {truck.loadId}
                  </div>
                )}
              </div>

              <div className="bg-surface rounded-lg p-5 border border-border">
                <div className="text-sm text-muted mb-1">Current Location</div>
                <div className="font-medium flex items-start gap-2">
                  <MapPin size={16} className="mt-1 flex-shrink-0 text-muted"/> 
                  {truck.location || 'Location Unknown'}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  };

  const renderCreateEditForm = (isEdit) => {
    const truck = isEdit ? vehicles.find(v => v.id === selectedTruckId) : {};

    const handleCreateSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      createVehicle({
        ...data,
        fleetId: getMyFleetId() || data.fleetId // Admins select, others use own
      });
      setViewState('list');
    };

    const handleEditSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      updateVehicle(truck.id, data);
      setViewState('detail');
    };

    return (
      <div className="card max-w-4xl mx-auto mt-8 animate-fade-in shadow-sm p-8">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl">
            <Truck size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{isEdit ? 'Edit Truck Profile' : 'Register New Truck'}</h2>
            <p className="text-muted">{isEdit ? `Update information for ${truck.registrationNumber}` : 'Add a new vehicle to the platform'}</p>
          </div>
        </div>

        <form onSubmit={isEdit ? handleEditSubmit : handleCreateSubmit} className="flex flex-col gap-6">
          <h3 className="font-bold border-b border-border pb-2 text-lg">Registration</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Registration Number</label>
              <input name="registrationNumber" type="text" className="input-field" required defaultValue={truck.registrationNumber || ''} />
            </div>
            <div className="form-group">
              <label>State/Region</label>
              <input name="state" type="text" className="input-field" required defaultValue={truck.state || ''} />
            </div>
            <div className="form-group">
              <label>Registration Date</label>
              <input name="registrationDate" type="date" className="input-field" required defaultValue={truck.registrationDate || ''} />
            </div>
            <div className="form-group">
              <label>Registration Expiry</label>
              <input name="registrationExpiry" type="date" className="input-field" required defaultValue={truck.registrationExpiry || ''} />
            </div>
          </div>

          <h3 className="font-bold border-b border-border pb-2 mt-4 text-lg">Vehicle Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Truck Type</label>
              <select name="type" className="input-field" defaultValue={truck.type || '32 FT Truck'}>
                <option value="32 FT Truck">32 FT Truck</option>
                <option value="20 FT Truck">20 FT Truck</option>
                <option value="LCV">LCV</option>
                <option value="Trailer">Trailer</option>
                <option value="Reefer">Reefer</option>
              </select>
            </div>
            <div className="form-group">
              <label>Capacity</label>
              <input name="capacity" type="text" className="input-field" required placeholder="e.g. 20 Tons" defaultValue={truck.capacity || ''} />
            </div>
            <div className="form-group">
              <label>Make</label>
              <input name="make" type="text" className="input-field" required defaultValue={truck.make || ''} />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input name="model" type="text" className="input-field" required defaultValue={truck.model || ''} />
            </div>
            <div className="form-group">
              <label>Manufacturing Year</label>
              <input name="year" type="text" className="input-field" required defaultValue={truck.year || ''} />
            </div>
            <div className="form-group">
              <label>Body Type</label>
              <select name="bodyType" className="input-field" defaultValue={truck.bodyType || 'Open Body'}>
                <option value="Open Body">Open Body</option>
                <option value="Closed Body">Closed Body</option>
                <option value="Container">Container</option>
                <option value="Flatbed">Flatbed</option>
                <option value="Refrigerated">Refrigerated</option>
              </select>
            </div>
            <div className="form-group">
              <label>Fuel Type</label>
              <select name="fuelType" className="input-field" defaultValue={truck.fuelType || 'Diesel'}>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
          </div>

          <h3 className="font-bold border-b border-border pb-2 mt-4 text-lg">Ownership</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Owner Name</label>
              <input name="ownerName" type="text" className="input-field" required defaultValue={truck.ownerName || ''} disabled={userRole !== 'admin'} />
            </div>
            <div className="form-group">
              <label>Organization</label>
              <input name="organization" type="text" className="input-field" required defaultValue={truck.organization || ''} disabled={userRole !== 'admin'} />
            </div>
            {canViewAll && !isEdit && (
              <div className="form-group col-span-2">
                <label>Assign to Fleet</label>
                <select name="fleetId" className="input-field" required>
                  <option value="">Select Fleet...</option>
                  <option value="null">Independent (No Fleet)</option>
                  {fleets.map(f => (
                    <option key={f.id} value={f.id}>{f.name} ({f.id})</option>
                  ))}
                </select>
              </div>
            )}
            <div className="form-group">
              <label>Ownership Type</label>
              <select name="ownershipType" className="input-field" defaultValue={truck.ownershipType || 'Company Owned'} disabled={userRole !== 'admin'}>
                <option value="Company Owned">Company Owned</option>
                <option value="Leased">Leased</option>
                <option value="Attached">Attached</option>
                <option value="Owner Operator">Owner Operator</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
            <button type="button" className="btn btn-secondary" onClick={() => setViewState(isEdit ? 'detail' : 'list')}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? 'Save Changes' : 'Register Truck'}</button>
          </div>
        </form>
      </div>
    );
  };

  const renderModals = () => {
    if (!actionModal) return null;
    const truck = vehicles.find(v => v.id === selectedTruckId);
    if (!truck) return null;

    if (actionModal === 'status') {
      const handleStatusChange = (newStatus) => {
        let newAvailability = truck.availability;
        
        // Validation: If On Trip, block status change to Maintenance/Inactive/Suspended
        if (truck.availability === 'On Trip' && newStatus !== 'Active') {
          alert('Cannot change status: Truck is currently On Trip.');
          return;
        }

        // Rule: Under Maintenance, Inactive, Suspended -> Availability becomes Unavailable
        if (['Under Maintenance', 'Inactive', 'Suspended'].includes(newStatus)) {
          newAvailability = 'Unavailable';
        } else if (newStatus === 'Active' && truck.availability === 'Unavailable' && !truck.driverId) {
           // Default back to available if it was unavailable and has no assignment
           newAvailability = 'Available';
        }

        if (window.confirm(`Change status of ${truck.registrationNumber} from ${truck.status} to ${newStatus}?`)) {
          updateVehicleStatus(truck.id, newStatus, newAvailability);
          setActionModal(null);
        }
      };

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '450px'}}>
            <div className="modal-header">
              <h3>Manage Operational Status</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              {truck.availability === 'On Trip' && (
                <div className="p-4 bg-warning/10 text-warning-dark rounded-lg border border-warning/20 text-sm mb-4">
                  <strong>Warning:</strong> This truck is currently On Trip. Status changes are highly restricted until the trip is completed.
                </div>
              )}
              <p className="text-muted mb-4">Select the new operational status for <strong>{truck.registrationNumber}</strong>.</p>
              <div className="flex flex-col gap-3">
                <button 
                  className={`btn ${truck.status === 'Active' ? 'btn-success text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => handleStatusChange('Active')}
                >
                  <CheckCircle size={16} className="mr-2"/> Active
                </button>
                <button 
                  className={`btn ${truck.status === 'Under Maintenance' ? 'btn-warning text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => handleStatusChange('Under Maintenance')}
                >
                  <Wrench size={16} className="mr-2"/> Under Maintenance (Unavailable)
                </button>
                <button 
                  className={`btn ${truck.status === 'Inactive' ? 'bg-gray-500 text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => handleStatusChange('Inactive')}
                >
                  <AlertCircle size={16} className="mr-2"/> Inactive (Unavailable)
                </button>
                <button 
                  className={`btn ${truck.status === 'Suspended' ? 'btn-danger text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => handleStatusChange('Suspended')}
                >
                  <ShieldAlert size={16} className="mr-2"/> Suspended (Unavailable)
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (actionModal === 'upload-document') {
      const handleUpload = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addVehicleDocument(truck.id, {
          type: formData.get('type'),
          number: formData.get('number'),
          issueDate: formData.get('issueDate'),
          expiryDate: formData.get('expiryDate'),
          status: 'Pending Verification'
        });
        setActionModal(null);
      };

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '500px'}}>
            <div className="modal-header">
              <h3>Upload Compliance Document</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleUpload} className="flex flex-col gap-4">
                <div className="form-group">
                  <label>Document Type</label>
                  <select name="type" className="input-field" required>
                    <option value="Registration Certificate">Registration Certificate</option>
                    <option value="Insurance">Insurance</option>
                    <option value="Fitness Certificate">Fitness Certificate</option>
                    <option value="Permit">Permit</option>
                    <option value="Pollution Certificate">Pollution Certificate</option>
                    <option value="Road Tax">Road Tax</option>
                    <option value="Vehicle Inspection">Vehicle Inspection</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Document Number</label>
                  <input name="number" type="text" className="input-field" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label>Issue Date</label>
                    <input name="issueDate" type="date" className="input-field" required />
                  </div>
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input name="expiryDate" type="date" className="input-field" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Upload File</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-muted gap-2 cursor-pointer hover:border-primary hover:text-primary transition-colors">
                    <Upload size={24} />
                    <span>Click to browse or drag file here</span>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-border">
                  <button type="button" className="btn btn-secondary" onClick={() => setActionModal(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit Document</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      );
    }

    if (actionModal === 'verify-document') {
      const pendingDoc = truck.documents.find(d => d.status === 'Pending Verification') || truck.documents[0];
      if (!pendingDoc) return null;

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '500px'}}>
            <div className="modal-header">
              <h3>Verify Document</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              <div className="bg-surface p-4 rounded-lg border border-border mb-6">
                <div className="text-sm text-muted mb-1">{pendingDoc.type}</div>
                <div className="font-bold text-lg mb-2">{pendingDoc.number}</div>
                <div className="text-sm">Expires: <strong>{pendingDoc.expiryDate}</strong></div>
              </div>
              <p className="text-muted mb-4">Please review the compliance document. Does it appear authentic and match the regulatory records?</p>
              <div className="flex gap-3">
                <button 
                  className="btn btn-success text-white flex-1"
                  onClick={() => { updateVehicleDocumentStatus(truck.id, pendingDoc.id, 'Verified'); setActionModal(null); }}
                >
                  <CheckCircle size={16} className="mr-2"/> Approve
                </button>
                <button 
                  className="btn btn-danger text-white flex-1"
                  onClick={() => { updateVehicleDocumentStatus(truck.id, pendingDoc.id, 'Rejected'); setActionModal(null); }}
                >
                  <XCircle size={16} className="mr-2"/> Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="module-view h-full bg-background overflow-hidden animate-fade-in flex flex-col">
      <div className="module-header bg-surface border-b border-border shadow-sm">
        <div className="module-title-area">
          {viewState !== 'list' && (
            <button className="btn-icon back-btn" onClick={() => { setViewState('list'); setSelectedTruckId(null); }}>
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="module-icon gradient-bg flex flex-col items-center justify-center text-white">
            <Truck size={32} />
          </div>
          <div>
            <h1>{moduleConfig.name}</h1>
            <p>Manage truck profiles, documents, operational status, and availability.</p>
          </div>
        </div>
        <div className="module-actions">
          {viewState === 'list' && canCreate && (
            <button className="btn btn-primary" onClick={() => setViewState('create')}>
              <Plus size={16} /> Create Truck
            </button>
          )}
        </div>
      </div>

      {viewState === 'list' && (
        <div className="module-tabs bg-surface border-b border-border px-6 flex gap-6">
          {subModules.map((sub, index) => (
            <button
              key={index}
              className={`pb-3 pt-4 px-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === index 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-muted hover:text-foreground hover:border-border'
              }`}
              onClick={() => { setActiveTab(index); setViewState('list'); }}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className="module-content flex-1 overflow-y-auto p-6 bg-background">
        {viewState === 'list' && activeSubModule === 'Truck Directory' && renderList()}
        {viewState === 'list' && activeSubModule === 'Maintenance Schedule' && renderMaintenanceSchedule()}
        {viewState === 'list' && activeSubModule === 'Maintenance Records' && renderMaintenanceRecords()}
        {viewState === 'list' && activeSubModule === 'Maintenance Alerts' && renderMaintenanceAlerts()}
        {viewState === 'detail' && renderDetail()}
        {viewState === 'create' && renderCreateEditForm(false)}
        {viewState === 'edit' && renderCreateEditForm(true)}
      </div>

      {renderModals()}
    </div>
  );
};

export default TruckMasterView;
