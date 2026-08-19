import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Filter, Search, Plus, ArrowLeft, Truck, Activity, CheckCircle, XCircle, MapPin, Phone, User, Calendar, Trash2, Edit, FileText, Upload, AlertCircle, ShieldAlert } from 'lucide-react';
import './ModuleView.css';
import './DriverMasterView.css';

const DriverMasterView = ({ moduleConfig, userRole }) => {
  const hasAccess = moduleConfig.roles.includes(userRole);

  const { 
    fleets, vehicles, drivers, loads,
    createDriver, updateDriver, updateDriverStatus, 
    assignVehicleToDriver, removeVehicleFromDriver, 
    addDriverDocument, updateDocumentStatus 
  } = useMockData();
  
  const [viewState, setViewState] = useState('list'); // 'list', 'detail', 'create', 'edit'
  const [selectedDriverId, setSelectedDriverId] = useState(null);
  
  // Modals state
  const [actionModal, setActionModal] = useState(null); // 'status', 'assign-vehicle', 'upload-document'
  
  // Search/Filter state
  const [searchQuery, setSearchQuery] = useState('');

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  // Identity logic for the Driver persona
  // The 'driver' persona represents DRV-001 in our mockup
  const driverIdentityId = 'DRV-001';

  // Permission Matrix logic
  const canViewAll = userRole === 'admin';
  const canCreate = userRole === 'admin' || userRole === 'fleet_manager' || userRole === 'vehicle_provider';
  
  // A helper to determine which fleet ID the current user belongs to
  const getMyFleetId = () => {
    if (userRole === 'fleet_manager') return 'FLT-005'; // Mock Fleet Manager Fleet
    if (userRole === 'vehicle_provider') return 'FLT-006'; // Mock Vehicle Provider Fleet
    return null;
  };

  // Determine visibility scope
  const visibleDrivers = drivers.filter(d => {
    let hasRoleAccess = false;
    if (userRole === 'admin') hasRoleAccess = true;
    else if (userRole === 'driver') hasRoleAccess = d.id === driverIdentityId;
    else {
      // For Fleet Manager and Vehicle Provider, scope to their fleet
      const myFleetId = getMyFleetId();
      hasRoleAccess = d.fleetId === myFleetId;
    }

    if (!hasRoleAccess) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return d.name.toLowerCase().includes(q) || d.id.toLowerCase().includes(q);
    }

    return true;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active': return 'badge-success';
      case 'Inactive': return 'badge-warning';
      case 'Unavailable': return 'badge-danger bg-danger/10 text-danger border-danger/20';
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
          <h2>Drivers Directory</h2>
          <div className="search-bar search-bar-small bg-white px-3 py-2 rounded-lg border border-border flex items-center gap-2">
            <Search size={16} className="text-muted"/>
            <input 
              type="text" 
              placeholder="Search drivers..." 
              className="bg-transparent border-none outline-none text-sm w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          {visibleDrivers.length === 0 ? (
            <div className="p-12 text-center text-muted">
              No drivers found in your operational scope.
            </div>
          ) : (
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Driver ID</th>
                  <th>Name</th>
                  <th>Fleet</th>
                  <th>Vehicle</th>
                  <th>Status</th>
                  <th>Availability</th>
                  <th>Docs Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleDrivers.map((driver) => {
                  const fleet = fleets.find(f => f.id === driver.fleetId);
                  const fleetName = fleet ? fleet.name : 'Unassigned';
                  
                  const hasExpiredDoc = driver.documents.some(doc => doc.status === 'Expired');
                  const hasPendingDoc = driver.documents.some(doc => doc.status === 'Pending Verification');
                  const hasRejectedDoc = driver.documents.some(doc => doc.status === 'Rejected');
                  
                  let docStatusNode = <span className="text-success flex items-center gap-1"><CheckCircle size={14}/> Verified</span>;
                  if (hasExpiredDoc) docStatusNode = <span className="text-danger flex items-center gap-1"><AlertCircle size={14}/> Expired</span>;
                  else if (hasRejectedDoc) docStatusNode = <span className="text-danger flex items-center gap-1"><ShieldAlert size={14}/> Rejected</span>;
                  else if (hasPendingDoc) docStatusNode = <span className="text-warning flex items-center gap-1"><Activity size={14}/> Pending</span>;
                  else if (driver.documents.length === 0) docStatusNode = <span className="text-muted">No Docs</span>;

                  return (
                    <tr key={driver.id} className="table-row-hover transition-colors">
                      <td className="font-medium text-primary">{driver.id}</td>
                      <td className="font-bold flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <User size={16} />
                        </div>
                        {driver.name}
                      </td>
                      <td>{fleetName}</td>
                      <td className="font-medium">{driver.vehicleId || '-'}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(driver.status)}`}>{driver.status}</span>
                      </td>
                      <td>
                        <span className={`badge ${getAvailabilityBadgeClass(driver.availability)}`}>{driver.availability}</span>
                      </td>
                      <td className="font-medium text-sm">
                        {docStatusNode}
                      </td>
                      <td className="text-right">
                        <button 
                          className="btn btn-secondary btn-sm"
                          onClick={() => { setSelectedDriverId(driver.id); setViewState('detail'); }}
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

  const renderDetail = () => {
    const driver = drivers.find(d => d.id === selectedDriverId);
    if (!driver) return null;

    const fleet = fleets.find(f => f.id === driver.fleetId);
    const fleetName = fleet ? fleet.name : 'Unassigned';

    return (
      <div className="driver-detail animate-fade-in flex flex-col gap-6">
        {/* Header Block */}
        <div className="card shadow-sm bg-surface border border-border rounded-xl p-8 border-l-4 border-l-primary flex-between items-start">
          <div className="flex gap-6 items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl">
              <User size={40} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold">{driver.name}</h2>
                <span className={`badge ${getStatusBadgeClass(driver.status)} px-3 py-1 uppercase tracking-wide font-bold`}>{driver.status}</span>
                <span className={`badge ${getAvailabilityBadgeClass(driver.availability)} px-3 py-1 uppercase tracking-wide font-bold`}>{driver.availability}</span>
              </div>
              <div className="text-muted flex items-center gap-4 text-sm font-medium mt-2">
                <span className="flex items-center gap-1 text-primary"><Truck size={16}/> {driver.id}</span>
                <span className="flex items-center gap-1"><Phone size={16}/> {driver.phone}</span>
                <span className="flex items-center gap-1"><MapPin size={16}/> {driver.address}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            {canCreate && userRole !== 'driver' && (
              <button className="btn btn-secondary" onClick={() => setViewState('edit')}>
                <Edit size={16} className="mr-1"/> Edit Profile
              </button>
            )}
            {userRole !== 'driver' && (
              <button className="btn btn-primary" onClick={() => setActionModal('status')}>
                <Activity size={16} className="mr-1"/> Manage Status
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Personal Info Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><User size={20}/> Personal Information</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">Date of Birth</div>
                <strong className="text-sm block">{driver.dob || '-'}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Email Address</div>
                <strong className="text-sm block">{driver.email || '-'}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Emergency Contact</div>
                <strong className="text-sm flex items-center gap-2 text-danger"><Phone size={14} /> {driver.emergencyContact || '-'}</strong>
              </div>
            </div>
          </div>

          {/* Professional Info Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><FileText size={20}/> Professional Information</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">Fleet Organization</div>
                <strong className="text-sm block">{fleetName}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Driver Type</div>
                <span className="badge badge-info inline-block">{driver.driverType || '-'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-muted text-xs mb-1">Experience</div>
                  <strong className="text-sm block">{driver.experience || '-'}</strong>
                </div>
                <div>
                  <div className="text-muted text-xs mb-1">Joining Date</div>
                  <strong className="text-sm block">{driver.joiningDate || '-'}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Identification Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><ShieldAlert size={20}/> Identification</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">License Number</div>
                <strong className="text-sm block">{driver.licenseNumber || '-'}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">License Type & Expiry</div>
                <strong className="text-sm block">{driver.licenseType || '-'} • Exp: <span className="text-danger">{driver.licenseExpiry || '-'}</span></strong>
              </div>
              <div className="pt-5 mt-2 border-t border-border">
                <div className="text-muted text-xs mb-1">{driver.govIdType || 'Government ID'}</div>
                <strong className="text-sm block">{driver.govIdNumber || '-'}</strong>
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
                <h3 className="flex items-center gap-2 text-lg"><FileText size={20}/> Driver Documents</h3>
                {(userRole === 'admin' || userRole === 'fleet_manager' || userRole === 'driver') && (
                  <button className="btn btn-primary btn-sm" onClick={() => setActionModal('upload-document')}>
                    <Upload size={14} className="mr-1"/> Upload Document
                  </button>
                )}
              </div>
              
              {(!driver.documents || driver.documents.length === 0) ? (
                <div className="text-center p-8 text-muted bg-surface rounded-lg border border-dashed border-border">No documents uploaded.</div>
              ) : (
                <div className="table-container">
                  <table className="mock-table">
                    <thead>
                      <tr>
                        <th>Document Type</th>
                        <th>Doc Number</th>
                        <th>Expiry Date</th>
                        <th>Verification</th>
                        {userRole !== 'driver' && <th className="text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {driver.documents.map(doc => {
                        let badgeClass = 'bg-surface text-text border border-border';
                        if (doc.status === 'Verified') badgeClass = 'badge-success bg-success/10 text-success border-success/20';
                        if (doc.status === 'Pending Verification') badgeClass = 'badge-warning bg-warning/10 text-warning border-warning/20';
                        if (doc.status === 'Expired') badgeClass = 'badge-danger bg-danger/10 text-danger border-danger/20';
                        if (doc.status === 'Rejected') badgeClass = 'badge-danger bg-danger text-white border-danger';

                        return (
                          <tr key={doc.id} className={`table-row-hover transition-colors ${doc.status === 'Expired' || doc.status === 'Rejected' ? 'bg-danger/5' : ''}`}>
                            <td className="font-bold">{doc.type}</td>
                            <td className="text-sm">{doc.number}</td>
                            <td className={`text-sm font-medium ${doc.status === 'Expired' ? 'text-danger font-bold' : ''}`}>{doc.expiryDate}</td>
                            <td><span className={`badge ${badgeClass} text-xs`}>{doc.status}</span></td>
                            {userRole !== 'driver' && (
                              <td className="text-right">
                                <button className="btn btn-secondary btn-sm" onClick={() => { setActionModal('verify-document'); /* need to store doc id */ }}>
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
            {/* Operational Assignment */}
            <div className="card shadow-sm bg-surface border border-border rounded-xl p-8">
              <div className="flex-between mb-6 pb-3 border-b border-border">
                <h3 className="flex items-center gap-2 text-lg"><Truck size={20}/> Vehicle Association</h3>
                {(userRole === 'admin' || userRole === 'fleet_manager') && (
                  <button className="btn btn-primary btn-sm" onClick={() => setActionModal('assign-vehicle')}>
                    <Edit size={14} className="mr-1"/> {driver.vehicleId ? 'Change' : 'Assign'}
                  </button>
                )}
              </div>
              
              {!driver.vehicleId ? (
                <div className="text-center p-6 text-muted bg-surface rounded-lg border border-dashed border-border mb-6">Driver is not currently assigned to a vehicle.</div>
              ) : (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-5 mb-6">
                  <div className="text-sm text-primary font-bold mb-1">Current Vehicle</div>
                  <div className="text-2xl font-black">{driver.vehicleId}</div>
                  {(userRole === 'admin' || userRole === 'fleet_manager') && driver.availability !== 'On Trip' && (
                    <button 
                      className="btn text-danger text-sm mt-4 p-0 h-auto hover:underline"
                      onClick={() => {
                        if(window.confirm('Remove vehicle association?')) {
                          removeVehicleFromDriver(driver.id);
                        }
                      }}
                    >
                      Remove Association
                    </button>
                  )}
                </div>
              )}

              <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2 text-lg"><Activity size={20}/> Current Trip</h3>
              {!driver.loadId ? (
                <div className="text-sm text-muted">No active trip assignments.</div>
              ) : (
                <div className="bg-surface rounded-lg p-5 border border-border">
                  <div className="text-sm text-muted mb-1">Trip Reference</div>
                  <div className="font-bold text-lg mb-3">{driver.loadId}</div>
                  <div className="text-xs text-primary font-medium">Active Trip in Progress</div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    );
  };

  const renderCreateEditForm = (isEdit) => {
    const driver = isEdit ? drivers.find(d => d.id === selectedDriverId) : {};

    const handleCreateSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      createDriver({
        ...data,
        name: data.name,
        fleetId: getMyFleetId() || data.fleetId // Admin can select, others use own
      });
      setViewState('list');
    };

    const handleEditSubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      updateDriver(driver.id, data);
      setViewState('detail');
    };

    return (
      <div className="card max-w-4xl mx-auto mt-8 animate-fade-in shadow-sm p-8">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl">
            <User size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{isEdit ? 'Edit Driver Profile' : 'Create New Driver'}</h2>
            <p className="text-muted">{isEdit ? `Update information for ${driver.name}` : 'Add a new driver to the platform'}</p>
          </div>
        </div>

        <form onSubmit={isEdit ? handleEditSubmit : handleCreateSubmit} className="flex flex-col gap-6">
          <h3 className="font-bold border-b border-border pb-2 text-lg">Personal Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" type="text" className="input-field" required defaultValue={driver.name || ''} readOnly={isEdit && userRole === 'driver'} />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input name="dob" type="date" className="input-field" defaultValue={driver.dob || ''} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" type="tel" className="input-field" required defaultValue={driver.phone || ''} />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input name="email" type="email" className="input-field" defaultValue={driver.email || ''} />
            </div>
            <div className="form-group col-span-2">
              <label>Address</label>
              <input name="address" type="text" className="input-field" defaultValue={driver.address || ''} />
            </div>
            <div className="form-group col-span-2">
              <label>Emergency Contact</label>
              <input name="emergencyContact" type="tel" className="input-field" defaultValue={driver.emergencyContact || ''} />
            </div>
          </div>

          <h3 className="font-bold border-b border-border pb-2 mt-4 text-lg">Professional Details</h3>
          <div className="grid grid-cols-2 gap-4">
            {canViewAll && !isEdit && (
              <div className="form-group col-span-2">
                <label>Assign to Fleet</label>
                <select name="fleetId" className="input-field" required>
                  <option value="">Select Fleet...</option>
                  {fleets.map(f => (
                    <option key={f.id} value={f.id}>{f.name} ({f.id})</option>
                  ))}
                </select>
              </div>
            )}
            <div className="form-group">
              <label>Driver Type</label>
              <select name="driverType" className="input-field" defaultValue={driver.driverType || 'Company Driver'} disabled={isEdit && userRole === 'driver'}>
                <option value="Company Driver">Company Driver</option>
                <option value="Contractor">Contractor</option>
                <option value="Owner Operator">Owner Operator</option>
              </select>
            </div>
            <div className="form-group">
              <label>Employment Status</label>
              <select name="employmentStatus" className="input-field" defaultValue={driver.employmentStatus || 'Full Time'} disabled={isEdit && userRole === 'driver'}>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input name="experience" type="text" className="input-field" placeholder="e.g. 5 Years" defaultValue={driver.experience || ''} disabled={isEdit && userRole === 'driver'} />
            </div>
            <div className="form-group">
              <label>Joining Date</label>
              <input name="joiningDate" type="date" className="input-field" defaultValue={driver.joiningDate || ''} disabled={isEdit && userRole === 'driver'} />
            </div>
          </div>

          <h3 className="font-bold border-b border-border pb-2 mt-4 text-lg">Identification</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>License Number</label>
              <input name="licenseNumber" type="text" className="input-field" required defaultValue={driver.licenseNumber || ''} disabled={isEdit && userRole === 'driver'} />
            </div>
            <div className="form-group">
              <label>License Expiry</label>
              <input name="licenseExpiry" type="date" className="input-field" required defaultValue={driver.licenseExpiry || ''} disabled={isEdit && userRole === 'driver'} />
            </div>
            <div className="form-group">
              <label>License Type</label>
              <select name="licenseType" className="input-field" defaultValue={driver.licenseType || 'Heavy Commercial Vehicle'} disabled={isEdit && userRole === 'driver'}>
                <option value="Heavy Commercial Vehicle">Heavy Commercial Vehicle</option>
                <option value="Light Commercial Vehicle">Light Commercial Vehicle</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Government ID Type</label>
              <select name="govIdType" className="input-field" defaultValue={driver.govIdType || 'Aadhaar'} disabled={isEdit && userRole === 'driver'}>
                <option value="Aadhaar">Aadhaar</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Voter ID">Voter ID</option>
              </select>
            </div>
            <div className="form-group">
              <label>Government ID Number</label>
              <input name="govIdNumber" type="text" className="input-field" required defaultValue={driver.govIdNumber || ''} disabled={isEdit && userRole === 'driver'} />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
            <button type="button" className="btn btn-secondary" onClick={() => setViewState(isEdit ? 'detail' : 'list')}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? 'Save Changes' : 'Create Driver'}</button>
          </div>
        </form>
      </div>
    );
  };

  const renderModals = () => {
    if (!actionModal) return null;
    const driver = drivers.find(d => d.id === selectedDriverId);
    if (!driver) return null;

    if (actionModal === 'status') {
      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h3>Manage Driver Status</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              {driver.availability === 'On Trip' ? (
                <div className="p-4 bg-danger/10 text-danger rounded-lg border border-danger/20 text-sm">
                  <strong>Validation Error:</strong> Cannot change status. The driver is currently on an active trip.
                </div>
              ) : (
                <>
                  <p className="text-muted mb-4">Select the new operational status for <strong>{driver.name}</strong>.</p>
                  <div className="flex flex-col gap-3">
                    <button 
                      className={`btn ${driver.status === 'Active' ? 'btn-success text-white' : 'btn-secondary'} justify-start`}
                      onClick={() => { updateDriverStatus(driver.id, 'Active', 'Available'); setActionModal(null); }}
                    >
                      <CheckCircle size={16} className="mr-2"/> Active (Available)
                    </button>
                    <button 
                      className={`btn ${driver.status === 'Inactive' ? 'btn-warning text-white' : 'btn-secondary'} justify-start`}
                      onClick={() => { updateDriverStatus(driver.id, 'Inactive', 'Unavailable'); setActionModal(null); }}
                    >
                      <XCircle size={16} className="mr-2"/> Inactive (Off Duty)
                    </button>
                    <button 
                      className={`btn ${driver.status === 'Suspended' ? 'btn-danger text-white' : 'btn-secondary'} justify-start`}
                      onClick={() => { updateDriverStatus(driver.id, 'Suspended', 'Unavailable'); setActionModal(null); }}
                    >
                      <ShieldAlert size={16} className="mr-2"/> Suspended (Cannot Assign)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (actionModal === 'upload-document') {
      const handleUpload = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addDriverDocument(driver.id, {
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
              <h3>Upload Document</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleUpload} className="flex flex-col gap-4">
                <div className="form-group">
                  <label>Document Type</label>
                  <select name="type" className="input-field" required>
                    <option value="Driving License">Driving License</option>
                    <option value="Government ID">Government ID</option>
                    <option value="Medical Certificate">Medical Certificate</option>
                    <option value="Training Certificate">Training Certificate</option>
                    <option value="Background Verification">Background Verification</option>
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
      // In a real app, we'd pass the specific doc ID. Here we'll just show pending docs.
      const pendingDoc = driver.documents.find(d => d.status === 'Pending Verification') || driver.documents[0];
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
              <p className="text-muted mb-4">Please review the physical or scanned document. Does it match the records and appear authentic?</p>
              <div className="flex gap-3">
                <button 
                  className="btn btn-success text-white flex-1"
                  onClick={() => { updateDocumentStatus(driver.id, pendingDoc.id, 'Verified'); setActionModal(null); }}
                >
                  <CheckCircle size={16} className="mr-2"/> Approve & Verify
                </button>
                <button 
                  className="btn btn-danger text-white flex-1"
                  onClick={() => { updateDocumentStatus(driver.id, pendingDoc.id, 'Rejected'); setActionModal(null); }}
                >
                  <XCircle size={16} className="mr-2"/> Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (actionModal === 'assign-vehicle') {
      const hasExpiredDocs = driver.documents.some(d => d.status === 'Expired');
      const hasPendingDocs = driver.documents.some(d => d.status === 'Pending Verification');
      const isEligible = driver.status === 'Active' && driver.availability === 'Available' && !hasExpiredDocs;

      // Fleet Manager can only see vehicles in their fleet. Admin sees all.
      const availableVehicles = vehicles.filter(v => {
        if (v.id === driver.vehicleId) return false;
        if (userRole === 'fleet_manager') return v.fleetId === driver.fleetId;
        return true;
      });

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '600px'}}>
            <div className="modal-header">
              <h3>Assign Vehicle</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body max-h-[60vh] overflow-y-auto">
              {!isEligible ? (
                <div className="p-4 bg-danger/10 text-danger rounded-lg border border-danger/20 text-sm">
                  <strong>Assignment Blocked:</strong> Driver is not eligible. 
                  {driver.status !== 'Active' && <span> Status is not Active. </span>}
                  {driver.availability !== 'Available' && <span> Driver is not Available. </span>}
                  {hasExpiredDocs && <span> Driver has expired documents. </span>}
                </div>
              ) : availableVehicles.length === 0 ? (
                <p className="text-center text-muted py-4">No available vehicles found in your fleet.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {driver.vehicleId && (
                    <div className="mb-4 p-4 border border-warning/50 bg-warning/5 rounded-lg text-warning-dark">
                      <strong>Note:</strong> Reassigning will remove the driver from their current vehicle ({driver.vehicleId}).
                    </div>
                  )}
                  {availableVehicles.map(v => {
                    // Check if vehicle already has a driver associated
                    const currentDriver = drivers.find(d => d.vehicleId === v.id);
                    return (
                      <div key={v.id} className="card p-4 border border-border flex-between hover:border-primary transition-colors">
                        <div>
                          <strong className="text-lg">{v.id}</strong>
                          <div className="text-sm text-muted mt-1">{v.type} • {v.capacity}</div>
                          {currentDriver && (
                            <div className="text-xs text-warning mt-2 font-medium">
                              Warning: Currently assigned to {currentDriver.name}
                            </div>
                          )}
                        </div>
                        <button 
                          className={`btn ${currentDriver ? 'btn-warning text-white' : 'btn-primary'}`}
                          onClick={() => { 
                            if (currentDriver) {
                              if(window.confirm(`Reassign vehicle ${v.id} from ${currentDriver.name} to ${driver.name}?`)) {
                                assignVehicleToDriver(driver.id, v.id);
                                setActionModal(null);
                              }
                            } else {
                              assignVehicleToDriver(driver.id, v.id);
                              setActionModal(null);
                            }
                          }}
                        >
                          {currentDriver ? 'Reassign' : 'Assign'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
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
            <button className="btn-icon back-btn" onClick={() => { setViewState('list'); setSelectedDriverId(null); }}>
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="module-icon gradient-bg flex flex-col items-center justify-center text-white">
            <User size={32} />
          </div>
          <div>
            <h1>{moduleConfig.name}</h1>
            <p>Manage driver profiles, documents, and status.</p>
          </div>
        </div>
        <div className="module-actions">
          {viewState === 'list' && canCreate && userRole !== 'driver' && (
            <button className="btn btn-primary" onClick={() => setViewState('create')}>
              <Plus size={16} /> Create Driver
            </button>
          )}
        </div>
      </div>

      <div className="module-content flex-1 overflow-y-auto p-6 bg-background">
        {viewState === 'list' && renderList()}
        {viewState === 'detail' && renderDetail()}
        {viewState === 'create' && renderCreateEditForm(false)}
        {viewState === 'edit' && renderCreateEditForm(true)}
      </div>

      {renderModals()}
    </div>
  );
};

export default DriverMasterView;
