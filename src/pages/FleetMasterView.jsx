import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Filter, Search, Plus, ArrowLeft, Truck, Users, Activity, Settings, CheckCircle, XCircle, MapPin, Phone, User, Building, Calendar, Trash2, Edit, FileText } from 'lucide-react';
import './ModuleView.css';
import './FleetMasterView.css';

const FleetMasterView = ({ moduleConfig, userRole }) => {
  const hasAccess = moduleConfig.roles.includes(userRole);

  const { fleets, vehicles, drivers, createFleet, updateFleetStatus, updateFleetInfo, associateVehicleToFleet, associateDriverToFleet, removeVehicleFromFleet, removeDriverFromFleet } = useMockData();
  
  const [viewState, setViewState] = useState('list'); // 'list', 'detail', 'create', 'edit'
  const [selectedFleetId, setSelectedFleetId] = useState(null);
  
  // Modals state
  const [actionModal, setActionModal] = useState(null); // 'status', 'associate-vehicle', 'associate-driver'

  // Search/Filter state
  const [searchQuery, setSearchQuery] = useState('');

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  // Permission Matrix logic
  const canViewAll = userRole === 'admin';
  const canCreate = userRole === 'admin';
  const canEditInfo = (fleetOwner) => userRole === 'admin' || (userRole === 'fleet_manager' && fleetOwner === 'Mock Fleet Manager') || (userRole === 'vehicle_provider' && fleetOwner === 'Mock Vehicle Provider');
  const canChangeStatus = canEditInfo;
  const canAssociateVehicle = canEditInfo;
  const canAssociateDriver = (fleetOwner) => userRole === 'admin' || (userRole === 'fleet_manager' && fleetOwner === 'Mock Fleet Manager'); // Vehicle provider cannot associate drivers

  // Filter fleets based on role scope
  const visibleFleets = fleets.filter(fleet => {
    if (!canViewAll) {
      if (userRole === 'fleet_manager' && fleet.owner !== 'Mock Fleet Manager') return false;
      if (userRole === 'vehicle_provider' && fleet.owner !== 'Mock Vehicle Provider') return false;
    }
    if (searchQuery) {
      return fleet.name.toLowerCase().includes(searchQuery.toLowerCase()) || fleet.id.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const getFleetVehicles = (fId) => vehicles.filter(v => v.fleetId === fId);
  const getFleetDrivers = (fId) => drivers.filter(d => d.fleetId === fId);

  const getStatusBadgeClass = (status) => {
    if (status === 'Active') return 'badge-success';
    if (status === 'Inactive') return 'badge-warning';
    return 'badge-danger';
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    createFleet({
      name: e.target.name.value,
      owner: e.target.owner.value,
      organization: e.target.organization.value,
      contactPerson: e.target.contactPerson.value,
      contactNumber: e.target.contactNumber.value,
      location: e.target.location.value,
      type: e.target.type.value,
      status: 'Active'
    });
    setViewState('list');
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateFleetInfo(selectedFleetId, {
      name: e.target.name.value,
      owner: e.target.owner.value,
      organization: e.target.organization.value,
      contactPerson: e.target.contactPerson.value,
      contactNumber: e.target.contactNumber.value,
      location: e.target.location.value,
      type: e.target.type.value
    });
    setViewState('detail');
  };

  const renderCreateEditForm = (isEdit) => {
    const fleet = isEdit ? fleets.find(f => f.id === selectedFleetId) : {};
    return (
      <div className="form-container animate-fade-in">
        <div className="form-header">
          <h2>{isEdit ? 'Edit Fleet' : 'Create New Fleet'}</h2>
          <p className="text-muted">{isEdit ? 'Update fleet information.' : 'Enter details to register a new fleet.'}</p>
        </div>
        <form onSubmit={isEdit ? handleEditSubmit : handleCreateSubmit} className="form-grid">
          <div className="form-group">
            <label>Fleet Name</label>
            <input name="name" type="text" className="input-field" required defaultValue={fleet.name || ''} />
          </div>
          <div className="form-group">
            <label>Fleet Owner</label>
            <input name="owner" type="text" className="input-field" required defaultValue={fleet.owner || ''} />
          </div>
          <div className="form-group">
            <label>Organization</label>
            <input name="organization" type="text" className="input-field" required defaultValue={fleet.organization || ''} />
          </div>
          <div className="form-group">
            <label>Contact Person</label>
            <input name="contactPerson" type="text" className="input-field" required defaultValue={fleet.contactPerson || ''} />
          </div>
          <div className="form-group">
            <label>Contact Number</label>
            <input name="contactNumber" type="text" className="input-field" required defaultValue={fleet.contactNumber || ''} />
          </div>
          <div className="form-group">
            <label>Operating Location</label>
            <input name="location" type="text" className="input-field" required defaultValue={fleet.location || ''} />
          </div>
          <div className="form-group">
            <label>Fleet Type</label>
            <select name="type" className="input-field" required defaultValue={fleet.type || 'Commercial'}>
              <option value="Commercial">Commercial</option>
              <option value="Private">Private</option>
              <option value="Specialized">Specialized</option>
            </select>
          </div>
          
          <div className="form-actions-row form-group-full">
            <button type="button" className="btn btn-secondary" onClick={() => setViewState(isEdit ? 'detail' : 'list')}>Cancel</button>
            <button type="submit" className="btn btn-primary">{isEdit ? 'Save Changes' : 'Create Fleet'}</button>
          </div>
        </form>
      </div>
    );
  };

  const renderModals = () => {
    if (!actionModal) return null;

    const fleet = fleets.find(f => f.id === selectedFleetId);

    if (actionModal === 'status') {
      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '400px'}}>
            <div className="modal-header">
              <h3>Change Fleet Status</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body">
              <p className="text-muted mb-4">Select the new operational status for <strong>{fleet.name}</strong>.</p>
              <div className="flex flex-col gap-3">
                <button 
                  className={`btn ${fleet.status === 'Active' ? 'btn-success text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => { updateFleetStatus(fleet.id, 'Active'); setActionModal(null); }}
                >
                  <CheckCircle size={16} className="mr-2"/> Active (Operational)
                </button>
                <button 
                  className={`btn ${fleet.status === 'Inactive' ? 'btn-warning text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => { updateFleetStatus(fleet.id, 'Inactive'); setActionModal(null); }}
                >
                  <XCircle size={16} className="mr-2"/> Inactive (Not Operating)
                </button>
                <button 
                  className={`btn ${fleet.status === 'Unavailable' ? 'btn-danger text-white' : 'btn-secondary'} justify-start`}
                  onClick={() => { updateFleetStatus(fleet.id, 'Unavailable'); setActionModal(null); }}
                >
                  <Settings size={16} className="mr-2"/> Unavailable (Temporarily Down)
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (actionModal === 'associate-vehicle') {
      const availableVehicles = vehicles.filter(v => {
        if (v.fleetId === fleet.id) return false;
        if (userRole === 'vehicle_provider') return !v.fleetId; 
        return true; 
      });

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '600px'}}>
            <div className="modal-header">
              <h3>Associate Vehicle</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body max-h-[60vh] overflow-y-auto">
              {availableVehicles.length === 0 ? (
                <p className="text-center text-muted py-4">No eligible vehicles found.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {availableVehicles.map(v => {
                    const isReassignment = v.fleetId !== null;
                    const currentFleet = isReassignment ? fleets.find(f => f.id === v.fleetId)?.name : 'None';
                    return (
                      <div key={v.id} className="card p-4 border border-border flex-between hover:border-primary transition-colors">
                        <div>
                          <strong className="text-lg">{v.id}</strong>
                          <div className="text-sm text-muted mt-1">{v.type} • {v.capacity}</div>
                          {isReassignment && (
                            <div className="text-xs text-warning mt-2 font-medium">
                              Currently Associated with: {currentFleet}
                            </div>
                          )}
                        </div>
                        <button 
                          className={`btn ${isReassignment ? 'btn-warning text-white' : 'btn-primary'}`}
                          onClick={() => { 
                            if (isReassignment) {
                              if(window.confirm(`Reassign vehicle ${v.id} from ${currentFleet} to ${fleet.name}?`)) {
                                associateVehicleToFleet(v.id, fleet.id);
                                setActionModal(null);
                              }
                            } else {
                              associateVehicleToFleet(v.id, fleet.id);
                              setActionModal(null);
                            }
                          }}
                        >
                          {isReassignment ? 'Reassign Vehicle' : 'Associate'}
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

    if (actionModal === 'associate-driver') {
      const availableDrivers = drivers.filter(d => {
        if (d.fleetId === fleet.id) return false;
        return true;
      });

      return (
        <div className="modal-overlay">
          <div className="modal-content card animate-fade-in" style={{maxWidth: '600px'}}>
            <div className="modal-header">
              <h3>Associate Driver</h3>
              <button onClick={() => setActionModal(null)} className="btn-icon"><XCircle size={20}/></button>
            </div>
            <div className="modal-body max-h-[60vh] overflow-y-auto">
              {availableDrivers.length === 0 ? (
                <p className="text-center text-muted py-4">No eligible drivers found.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {availableDrivers.map(d => {
                    const isReassignment = d.fleetId !== null;
                    const currentFleet = isReassignment ? fleets.find(f => f.id === d.fleetId)?.name : 'None';
                    return (
                      <div key={d.id} className="card p-4 border border-border flex-between hover:border-primary transition-colors">
                        <div>
                          <strong className="text-lg">{d.name} <span className="text-muted text-sm font-normal ml-2">({d.id})</span></strong>
                          <div className="text-sm text-muted mt-1">{d.phone} • Status: {d.status}</div>
                          {isReassignment && (
                            <div className="text-xs text-warning mt-2 font-medium">
                              Currently Associated with: {currentFleet}
                            </div>
                          )}
                        </div>
                        <button 
                          className={`btn ${isReassignment ? 'btn-warning text-white' : 'btn-primary'}`}
                          onClick={() => { 
                            if (isReassignment) {
                              if(window.confirm(`Reassign driver ${d.name} from ${currentFleet} to ${fleet.name}?`)) {
                                associateDriverToFleet(d.id, fleet.id);
                                setActionModal(null);
                              }
                            } else {
                              associateDriverToFleet(d.id, fleet.id);
                              setActionModal(null);
                            }
                          }}
                        >
                          {isReassignment ? 'Reassign Driver' : 'Associate'}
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

  const renderList = () => {
    return (
      <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden animate-fade-in">
        <div className="content-header">
          <h2>Fleets Directory</h2>
          <div className="search-bar search-bar-small bg-white px-3 py-2 rounded-lg border border-border flex items-center gap-2">
            <Search size={16} className="text-muted"/>
            <input 
              type="text" 
              placeholder="Search fleet or ID..." 
              className="bg-transparent border-none outline-none text-sm w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          {visibleFleets.length === 0 ? (
            <div className="p-12 text-center text-muted">
              No fleets found matching your criteria.
            </div>
          ) : (
            <table className="mock-table">
              <thead>
                <tr>
                  <th>Fleet Name</th>
                  <th>Fleet ID</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Vehicles</th>
                  <th>Drivers</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleFleets.map((fleet) => (
                  <tr key={fleet.id} className="table-row-hover transition-colors">
                    <td className="font-bold flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Truck size={16} />
                      </div>
                      {fleet.name}
                    </td>
                    <td className="font-medium text-primary">{fleet.id}</td>
                    <td>{fleet.owner}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(fleet.status)}`}>{fleet.status}</span>
                    </td>
                    <td className="font-medium">
                      {getFleetVehicles(fleet.id).length} Associated
                    </td>
                    <td className="font-medium">
                      {getFleetDrivers(fleet.id).length} Associated
                    </td>
                    <td className="text-right">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => { setSelectedFleetId(fleet.id); setViewState('detail'); }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  };

  const renderDetail = () => {
    const fleet = fleets.find(f => f.id === selectedFleetId);
    if (!fleet) return null;

    const fleetVehicles = getFleetVehicles(fleet.id);
    const fleetDrivers = getFleetDrivers(fleet.id);

    return (
      <div className="fleet-detail animate-fade-in flex flex-col gap-6">
        {/* Fleet Header */}
        <div className="card shadow-sm bg-surface border border-border rounded-xl p-8 border-l-4 border-l-primary flex-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold">{fleet.name}</h2>
              <span className={`badge ${getStatusBadgeClass(fleet.status)} px-3 py-1 uppercase tracking-wide font-bold`}>{fleet.status}</span>
            </div>
            <div className="text-muted flex items-center gap-4 text-sm font-medium">
              <span className="flex items-center gap-1"><Building size={16}/> {fleet.organization}</span>
              <span className="flex items-center gap-1 text-primary"><Truck size={16}/> {fleet.id}</span>
            </div>
          </div>
          <div className="flex gap-2">
            {canEditInfo(fleet.owner) && (
              <button className="btn btn-secondary" onClick={() => setViewState('edit')}>
                <Edit size={16} className="mr-1"/> Edit Profile
              </button>
            )}
            {canChangeStatus(fleet.owner) && (
              <button className="btn btn-primary" onClick={() => setActionModal('status')}>
                <Activity size={16} className="mr-1"/> Change Status
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Information Block */}
          <div className="col-span-1 card shadow-sm bg-surface border border-border rounded-xl p-8 h-fit">
            <h3 className="mb-4 pb-2 border-b border-border flex items-center gap-2"><FileText size={18}/> Fleet Information</h3>
            <div className="flex flex-col gap-5">
              <div>
                <div className="text-muted text-xs mb-1">Fleet Owner</div>
                <strong className="text-sm block">{fleet.owner}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Contact Person</div>
                <strong className="text-sm flex items-center gap-2"><User size={14} className="text-primary"/> {fleet.contactPerson}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Contact Number</div>
                <strong className="text-sm flex items-center gap-2"><Phone size={14} className="text-primary"/> {fleet.contactNumber}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Operating Location</div>
                <strong className="text-sm flex items-center gap-2"><MapPin size={14} className="text-primary"/> {fleet.location}</strong>
              </div>
              <div>
                <div className="text-muted text-xs mb-1">Fleet Type</div>
                <span className="badge badge-info inline-block">{fleet.type}</span>
              </div>
              <div className="pt-5 mt-2 border-t border-border grid grid-cols-2 gap-4">
                <div>
                   <div className="text-muted text-xs mb-1">Created Date</div>
                   <span className="text-sm font-medium flex items-center gap-1"><Calendar size={12}/> {fleet.createdDate}</span>
                </div>
                <div>
                   <div className="text-muted text-xs mb-1">Last Updated</div>
                   <span className="text-sm font-medium flex items-center gap-1"><Calendar size={12}/> {fleet.lastUpdated}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Associations Block */}
          <div className="col-span-2 flex flex-col gap-6">
            
            {/* Vehicles Table */}
            <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden">
              <div className="content-header border-b border-border">
                <h3 className="flex items-center gap-2 text-lg"><Truck size={18}/> Associated Vehicles <span className="badge bg-background text-muted ml-2">{fleetVehicles.length}</span></h3>
                {canAssociateVehicle(fleet.owner) && (
                  <button className="btn btn-primary btn-sm" onClick={() => setActionModal('associate-vehicle')}>
                    <Plus size={14} className="mr-1"/> Associate Vehicle
                  </button>
                )}
              </div>
              
              {fleetVehicles.length === 0 ? (
                <div className="text-center p-8 text-muted bg-background">No vehicles currently associated.</div>
              ) : (
                <div className="table-container">
                  <table className="mock-table">
                    <thead>
                      <tr>
                        <th>Vehicle</th>
                        <th>Type</th>
                        <th>Capacity</th>
                        <th>Status</th>
                        {canAssociateVehicle(fleet.owner) && <th className="text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {fleetVehicles.map(v => (
                        <tr key={v.id} className="table-row-hover transition-colors">
                          <td className="font-bold">{v.id}</td>
                          <td>{v.type}</td>
                          <td>{v.capacity}</td>
                          <td><span className="badge bg-background border border-border text-xs">{v.status}</span></td>
                          {canAssociateVehicle(fleet.owner) && (
                            <td className="text-right">
                              <button 
                                className="btn-icon text-danger" 
                                title="Remove Association"
                                onClick={() => { if(window.confirm(`Remove vehicle ${v.id} from fleet?`)) removeVehicleFromFleet(v.id); }}
                              >
                                <Trash2 size={18}/>
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Drivers Table */}
            <div className="card shadow-sm bg-surface border border-border rounded-xl overflow-hidden">
              <div className="content-header border-b border-border">
                <h3 className="flex items-center gap-2 text-lg"><Users size={18}/> Associated Drivers <span className="badge bg-background text-muted ml-2">{fleetDrivers.length}</span></h3>
                {canAssociateDriver(fleet.owner) && (
                  <button className="btn btn-primary btn-sm" onClick={() => setActionModal('associate-driver')}>
                    <Plus size={14} className="mr-1"/> Associate Driver
                  </button>
                )}
              </div>
              
              {fleetDrivers.length === 0 ? (
                <div className="text-center p-8 text-muted bg-background">No drivers currently associated.</div>
              ) : (
                <div className="table-container">
                  <table className="mock-table">
                    <thead>
                      <tr>
                        <th>Driver</th>
                        <th>Driver ID</th>
                        <th>Status</th>
                        <th>Contact</th>
                        {canAssociateDriver(fleet.owner) && <th className="text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {fleetDrivers.map(d => (
                        <tr key={d.id} className="table-row-hover transition-colors">
                          <td className="font-bold">{d.name}</td>
                          <td className="text-primary font-medium">{d.id}</td>
                          <td><span className={`badge ${d.status === 'Active' ? 'badge-success' : 'badge-warning'} text-xs`}>{d.status}</span></td>
                          <td>{d.phone}</td>
                          {canAssociateDriver(fleet.owner) && (
                            <td className="text-right">
                              <button 
                                className="btn-icon text-danger" 
                                title="Remove Association"
                                onClick={() => { if(window.confirm(`Remove driver ${d.name} from fleet?`)) removeDriverFromFleet(d.id); }}
                              >
                                <Trash2 size={18}/>
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="module-view h-full bg-background overflow-hidden animate-fade-in flex flex-col">
      <div className="module-header bg-surface border-b border-border shadow-sm">
        <div className="module-title-area">
          {viewState !== 'list' && (
            <button className="btn-icon back-btn" onClick={() => { setViewState('list'); setSelectedFleetId(null); }}>
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="module-icon gradient-bg flex flex-col items-center justify-center text-white">
            <Truck size={32} />
          </div>
          <div>
            <h1>{moduleConfig.name}</h1>
            <p>Manage fleet associations and permissions.</p>
          </div>
        </div>
        <div className="module-actions">
          {viewState === 'list' && canCreate && (
            <button className="btn btn-primary" onClick={() => setViewState('create')}>
              <Plus size={16} /> Create Fleet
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

export default FleetMasterView;
