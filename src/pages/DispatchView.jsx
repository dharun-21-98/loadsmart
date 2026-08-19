import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Filter, Download, Plus, MapPin, Navigation, Truck, User, Search, CheckCircle, Package, ArrowLeft, ArrowRight, FileText, Receipt, Activity, Clock } from 'lucide-react';
import './ModuleView.css';
import './DispatchView.css';

const DispatchView = ({ moduleConfig, userRole }) => {
  const hasAccess = moduleConfig.roles.includes(userRole);

  const { loads, vehicles, drivers, createLoad, assignVehicle, assignDriver, confirmDispatch, updateLoadStatus, addEventToLoad } = useMockData();
  
  const [activeTab, setActiveTab] = useState('All');
  const [viewState, setViewState] = useState('board'); // 'board', 'create', 'driver-tracking'
  
  // Modals state
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [driverActionModal, setDriverActionModal] = useState(null); // 'upload-loading', 'add-expense', 'upload-delivery'
  const [selectedLoadId, setSelectedLoadId] = useState(null);
  
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseType, setExpenseType] = useState('Fuel');

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  // Role-based filtering
  const visibleLoads = loads.filter(load => {
    if (userRole === 'admin' || userRole === 'fleet_manager') return true;
    if (userRole === 'shipper') return load.shipper === 'Your Company'; // Simplified for demo
    if (userRole === 'driver') return load.driverId === 'DRV-001'; // Mocking driver identity
    return false;
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    createLoad({
      shipper: 'Your Company',
      origin: e.target.origin.value,
      destination: e.target.destination.value,
      weight: e.target.weight.value,
      vehicleType: e.target.vehicleType.value,
      pickupDate: e.target.pickupDate.value,
    });
    setViewState('board');
  };

  const handleAssignVehicle = (vehicleId) => {
    assignVehicle(selectedLoadId, vehicleId);
    setShowVehicleModal(false);
  };

  const handleAssignDriver = (driverId) => {
    assignDriver(selectedLoadId, driverId);
    setShowDriverModal(false);
  };

  const renderModals = () => {
    return (
      <>
        {showVehicleModal && (
          <div className="modal-overlay">
            <div className="modal-content card animate-fade-in">
              <div className="modal-header">
                <h3>Assign Vehicle</h3>
                <button onClick={() => setShowVehicleModal(false)} className="btn-icon">×</button>
              </div>
              <div className="modal-body">
                <p className="text-muted mb-4">Select an available vehicle for load {selectedLoadId}</p>
                <div className="selection-list">
                  {vehicles.filter(v => v.availability === 'Available').map(vehicle => (
                    <div key={vehicle.id} className="selection-item">
                      <div className="selection-info">
                        <strong>{vehicle.id}</strong>
                        <span className="text-muted text-sm">{vehicle.type} • {vehicle.capacity}</span>
                      </div>
                      <button className="btn btn-primary btn-sm" onClick={() => handleAssignVehicle(vehicle.id)}>Select</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {showDriverModal && (
          <div className="modal-overlay">
            <div className="modal-content card animate-fade-in">
              <div className="modal-header">
                <h3>Assign Driver</h3>
                <button onClick={() => setShowDriverModal(false)} className="btn-icon">×</button>
              </div>
              <div className="modal-body">
                <p className="text-muted mb-4">Select an available driver for load {selectedLoadId}</p>
                <div className="selection-list">
                  {drivers.filter(d => d.availability === 'Available').map(driver => (
                    <div key={driver.id} className="selection-item">
                      <div className="selection-info">
                        <strong>{driver.name}</strong>
                        <span className="text-muted text-sm">{driver.licenseType} • Exp: {driver.licenseExpiry}</span>
                      </div>
                      <button className="btn btn-primary btn-sm" onClick={() => handleAssignDriver(driver.id)}>Select</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {driverActionModal === 'upload-loading' && (
          <div className="modal-overlay">
            <div className="modal-content card animate-fade-in">
              <div className="modal-header">
                <h3>Upload Loading Documents</h3>
                <button onClick={() => setDriverActionModal(null)} className="btn-icon">×</button>
              </div>
              <div className="modal-body">
                <p className="text-muted mb-4">Please upload the Invoice and other relevant loading documents to start the trip.</p>
                <div className="form-group">
                  <label>Invoice File</label>
                  <input type="file" className="input-field" />
                </div>
                <div className="form-group">
                  <label>E-Way Bill / Other Docs</label>
                  <input type="file" className="input-field" />
                </div>
                <button 
                  className="btn btn-primary w-full mt-4" 
                  onClick={() => {
                    const id = selectedLoadId || visibleLoads[0]?.id;
                    addEventToLoad(id, { type: 'DOCUMENT_UPLOAD', title: 'Loading Documents Uploaded', details: 'Invoice and E-Way Bill attached.' });
                    updateLoadStatus(id, 'En Route to Pickup');
                    setDriverActionModal(null);
                  }}
                >
                  Upload & Start Trip
                </button>
              </div>
            </div>
          </div>
        )}

        {driverActionModal === 'add-expense' && (
          <div className="modal-overlay">
            <div className="modal-content card animate-fade-in">
              <div className="modal-header">
                <h3>Add Expense</h3>
                <button onClick={() => setDriverActionModal(null)} className="btn-icon">×</button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label>Expense Type</label>
                  <select className="input-field" value={expenseType} onChange={e => setExpenseType(e.target.value)}>
                    <option>Fuel</option>
                    <option>Toll</option>
                    <option>Maintenance</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Amount (₹)</label>
                  <input type="number" className="input-field" placeholder="e.g. 1500" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Receipt Upload</label>
                  <input type="file" className="input-field" />
                </div>
                <button 
                  className="btn btn-primary w-full mt-4" 
                  onClick={() => {
                    if (expenseAmount) {
                      addEventToLoad(selectedLoadId || visibleLoads[0]?.id, { type: 'EXPENSE_ADDED', title: `${expenseType} Expense`, details: `₹${expenseAmount} added for ${expenseType}.` });
                      setExpenseAmount('');
                    }
                    setDriverActionModal(null);
                  }}
                >
                  Save Expense
                </button>
              </div>
            </div>
          </div>
        )}

        {driverActionModal === 'upload-delivery' && (
          <div className="modal-overlay">
            <div className="modal-content card animate-fade-in">
              <div className="modal-header">
                <h3>Upload Delivery Documents</h3>
                <button onClick={() => setDriverActionModal(null)} className="btn-icon">×</button>
              </div>
              <div className="modal-body">
                <p className="text-muted mb-4">Please upload the Proof of Delivery (POD) to complete this trip.</p>
                <div className="form-group">
                  <label>Proof of Delivery (POD)</label>
                  <input type="file" className="input-field" />
                </div>
                <div className="form-group">
                  <label>Delivery Remarks</label>
                  <textarea className="input-field" placeholder="Any comments..."></textarea>
                </div>
                <button 
                  className="btn btn-success w-full mt-4" 
                  onClick={() => {
                    const id = selectedLoadId || visibleLoads[0]?.id;
                    addEventToLoad(id, { type: 'DOCUMENT_UPLOAD', title: 'Delivery Documents Uploaded', details: 'POD and comments saved.' });
                    updateLoadStatus(id, 'Delivered');
                    setDriverActionModal(null);
                  }}
                >
                  Complete Trip
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderCreateView = () => {
    return (
      <div className="form-container">
        <div className="form-header">
          <h3>Create Transportation Requirement</h3>
          <p className="text-muted">Enter load details below.</p>
        </div>
        <form onSubmit={handleCreateSubmit} className="form-grid">
          <div className="form-group">
            <label>Origin</label>
            <input name="origin" type="text" className="input-field" placeholder="City, State" required />
          </div>
          <div className="form-group">
            <label>Destination</label>
            <input name="destination" type="text" className="input-field" placeholder="City, State" required />
          </div>
          <div className="form-group">
            <label>Weight (Tons)</label>
            <input name="weight" type="number" className="input-field" required />
          </div>
          <div className="form-group">
            <label>Vehicle Type Requirement</label>
            <select name="vehicleType" className="input-field" required>
              <option value="32 FT Truck">32 FT Truck</option>
              <option value="20 FT Truck">20 FT Truck</option>
              <option value="LCV">LCV</option>
              <option value="Trailer">Trailer</option>
            </select>
          </div>
          <div className="form-group">
            <label>Pickup Date</label>
            <input name="pickupDate" type="date" className="input-field" required />
          </div>
          <div className="form-actions-row form-group-full">
            <button type="button" className="btn btn-secondary" onClick={() => setViewState('board')}>Cancel</button>
            <button type="submit" className="btn btn-primary">Create Requirement</button>
          </div>
        </form>
      </div>
    );
  };

  const renderDriverTracking = () => {
    const myTrip = userRole === 'driver' ? visibleLoads[0] : loads.find(l => l.id === selectedLoadId);
    if (!myTrip) return <div className="p-8 text-center text-muted">No trip selected or available.</div>;

    const cycleStatus = () => {
      const statuses = ['Dispatch Confirmed', 'En Route to Pickup', 'Arrived at Pickup', 'Loading', 'In Transit', 'Arrived at Destination', 'Delivered'];
      const currentIndex = statuses.indexOf(myTrip.status);
      
      if (myTrip.status === 'Dispatch Confirmed') {
        setSelectedLoadId(myTrip.id);
        setDriverActionModal('upload-loading');
      } else if (myTrip.status === 'Arrived at Destination') {
        setSelectedLoadId(myTrip.id);
        setDriverActionModal('upload-delivery');
      } else if (currentIndex < statuses.length - 1) {
        updateLoadStatus(myTrip.id, statuses[currentIndex + 1]);
      }
    };

    return (
      <div className="driver-tracking-layout">
        <div className="tracking-header gradient-bg text-white p-8 rounded-lg shadow-md mb-6 flex-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">{myTrip.id}</h2>
            <span className="opacity-90">{myTrip.shipper}</span>
            <div className="flex items-center gap-6 mt-4 text-sm font-medium">
              <span className="flex items-center gap-2"><Truck size={16}/> {myTrip.vehicleType}</span>
              <span className="flex items-center gap-2"><Package size={16}/> {myTrip.weight} Tons</span>
            </div>
          </div>
          <div className="text-right">
            <span className="badge bg-white text-primary uppercase tracking-wide font-bold mb-4">{myTrip.status}</span>
            <div className="flex items-center gap-2 justify-end opacity-90 mb-2">
              <MapPin size={18}/> <span>{myTrip.origin}</span>
              <ArrowRight size={16} className="mx-2"/>
              <MapPin size={18}/> <span>{myTrip.destination}</span>
            </div>
            <div className="text-sm opacity-80 flex justify-end items-center gap-2"><Clock size={14}/> Pickup: {myTrip.pickupDate}</div>
          </div>
        </div>

        <div className="tracking-body flex flex-col gap-6">
          <div className="tracking-actions w-full">
            <div className="card p-6 shadow-sm">
              <h3 className="mb-4">Trip Actions</h3>
              <div className="flex items-center gap-4">
                {myTrip.status !== 'Delivered' ? (
                  <button 
                    className="btn btn-primary py-2 px-6 shadow-sm hover:-translate-y-1 transition-transform"
                    onClick={cycleStatus}
                  >
                    {myTrip.status === 'Dispatch Confirmed' ? 'Start Trip' : `Update: ${myTrip.status} →`}
                  </button>
                ) : (
                  <div className="text-success flex items-center gap-2 px-4 py-2 bg-success/10 rounded font-bold">
                    <CheckCircle size={18} /> Trip Completed
                  </div>
                )}
                
                {myTrip.status === 'In Transit' && (
                  <button 
                    className="btn btn-secondary px-6"
                    onClick={() => { setSelectedLoadId(myTrip.id); setDriverActionModal('add-expense'); }}
                  >
                    <Plus size={16} className="mr-1"/> Add Expense
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="tracking-timeline w-full card p-8 shadow-sm">
            <h3 className="mb-6 flex items-center gap-2"><Activity size={20}/> Trip History</h3>
            <div className="timeline-tabular w-full">
              {(myTrip.history || []).map((event, idx) => (
                <div key={event.id} className="grid grid-cols-[40px_minmax(150px,max-content)_1fr_auto] items-center py-3 border-b border-border last:border-b-0 animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                  
                  {/* Column 1: Icon */}
                  <div className="flex justify-center text-muted">
                    {event.type === 'STATUS_UPDATE' && <Activity size={16}/>}
                    {event.type === 'DOCUMENT_UPLOAD' && <FileText size={16}/>}
                    {event.type === 'EXPENSE_ADDED' && <Receipt size={16}/>}
                  </div>

                  {/* Column 2: Title */}
                  <div className="pr-4 font-bold text-text text-right">
                    {event.title}
                  </div>

                  {/* Column 3: Description */}
                  <div className="text-muted text-sm pr-4">
                    {event.details}
                  </div>

                  {/* Column 4: Timestamp */}
                  <div className="text-right text-muted text-sm whitespace-nowrap">
                    {event.timestamp}
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBoard = () => {
    // Driver List View
    if (userRole === 'driver') {
      const myTrips = visibleLoads;
      if (myTrips.length === 0) return <div className="p-8 text-center text-muted">No trips assigned to you.</div>;

      return (
        <div className="driver-list-view p-6">
          <h2 className="mb-6">My Assigned Trips</h2>
          <div className="grid grid-cols-2 gap-6">
            {myTrips.map(trip => (
              <div key={trip.id} className="card p-6 shadow-sm border border-border hover:border-primary transition-colors cursor-pointer" onClick={() => { setSelectedLoadId(trip.id); setViewState('driver-tracking'); }}>
                <div className="flex-between mb-4">
                  <span className="text-primary font-bold text-lg">{trip.id}</span>
                  <span className={`badge ${trip.status === 'Delivered' ? 'badge-success' : 'badge-warning'} px-3 py-1`}>
                    {trip.status}
                  </span>
                </div>
                <div className="text-muted mb-4">{trip.shipper}</div>
                <div className="flex items-center gap-4 text-sm font-medium mb-4">
                  <div className="flex-1">
                    <div className="text-muted mb-1 text-xs">Origin</div>
                    <div>{trip.origin}</div>
                  </div>
                  <ArrowRight size={16} className="text-muted"/>
                  <div className="flex-1 text-right">
                    <div className="text-muted mb-1 text-xs">Destination</div>
                    <div>{trip.destination}</div>
                  </div>
                </div>
                <div className="border-t border-border pt-4 flex-between text-sm">
                  <span className="text-muted flex items-center gap-1"><Clock size={14}/> {trip.pickupDate}</span>
                  <span className="text-primary font-medium flex items-center gap-1"><Activity size={14}/> View Trip Details</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Admin / Fleet Manager Kanban View
    return (
      <div className="dispatch-board p-6">
        <div className="board-header flex-between mb-6">
          <h2>Dispatch Operations</h2>
          <div className="flex gap-2">
            <input type="text" className="input-field" placeholder="Search loads..." />
            <button className="btn btn-secondary"><Filter size={16} /> Filter</button>
          </div>
        </div>

        <div className="kanban-grid">
          {/* Column 1: Needs Vehicle */}
          <div className="kanban-col">
            <div className="kanban-col-header">
              <h4>Needs Vehicle</h4>
              <span className="badge">{visibleLoads.filter(l => l.status === 'Created').length}</span>
            </div>
            <div className="kanban-cards">
              {visibleLoads.filter(l => l.status === 'Created').map(load => (
                <div key={load.id} className="kanban-card">
                  <div className="flex-between mb-2">
                    <strong>{load.id}</strong>
                    <span className="text-muted text-sm">{load.pickupDate}</span>
                  </div>
                  <div className="text-sm mb-3">
                    <div>{load.origin} → {load.destination}</div>
                    <div className="text-muted mt-1">{load.vehicleType} • {load.weight} Tons</div>
                  </div>
                  {(userRole === 'admin' || userRole === 'fleet_manager') ? (
                    <button 
                      className="btn btn-primary btn-sm w-full"
                      onClick={() => { setSelectedLoadId(load.id); setShowVehicleModal(true); }}
                    >
                      <Truck size={14} className="mr-1"/> Assign Vehicle
                    </button>
                  ) : (
                    <div className="text-center text-xs text-muted mt-2 bg-base p-2 rounded border border-border border-dashed">
                      Pending Assignment by Fleet Manager
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Needs Driver */}
          <div className="kanban-col">
            <div className="kanban-col-header">
              <h4>Needs Driver</h4>
              <span className="badge">{visibleLoads.filter(l => l.status === 'Vehicle Assigned').length}</span>
            </div>
            <div className="kanban-cards">
              {visibleLoads.filter(l => l.status === 'Vehicle Assigned').map(load => (
                <div key={load.id} className="kanban-card border-warning">
                  <div className="flex-between mb-2">
                    <strong>{load.id}</strong>
                    <span className="badge badge-warning text-xs">Vehicle Assigned</span>
                  </div>
                  <div className="text-sm mb-3">
                    <div>{load.origin} → {load.destination}</div>
                    <div className="mt-2 p-2 bg-base rounded border border-border flex items-center gap-2">
                      <Truck size={14} className="text-muted"/> 
                      <span className="font-medium">{load.vehicleId}</span>
                    </div>
                  </div>
                  {(userRole === 'admin' || userRole === 'fleet_manager') ? (
                    <button 
                      className="btn btn-primary btn-sm w-full"
                      onClick={() => { setSelectedLoadId(load.id); setShowDriverModal(true); }}
                    >
                      <User size={14} className="mr-1"/> Assign Driver
                    </button>
                  ) : (
                    <div className="text-center text-xs text-muted mt-2 bg-base p-2 rounded border border-border border-dashed">
                      Pending Driver Allocation
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Ready for Dispatch */}
          <div className="kanban-col">
            <div className="kanban-col-header">
              <h4>Ready for Dispatch</h4>
              <span className="badge">{visibleLoads.filter(l => l.status === 'Driver Assigned').length}</span>
            </div>
            <div className="kanban-cards">
              {visibleLoads.filter(l => l.status === 'Driver Assigned').map(load => (
                <div key={load.id} className="kanban-card border-info">
                  <div className="flex-between mb-2">
                    <strong>{load.id}</strong>
                    <span className="badge badge-info text-xs">Ready</span>
                  </div>
                  <div className="text-sm mb-3">
                    <div>{load.origin} → {load.destination}</div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="p-1 bg-base rounded border text-center text-xs font-medium cursor-pointer" onClick={() => { setSelectedLoadId(load.id); setViewState('driver-tracking'); }}>
                        <Truck size={12} className="mx-auto mb-1 text-primary"/>
                        {load.vehicleId}
                      </div>
                      <div className="p-1 bg-base rounded border text-center text-xs font-medium cursor-pointer" onClick={() => { setSelectedLoadId(load.id); setViewState('driver-tracking'); }}>
                        <User size={12} className="mx-auto mb-1 text-primary"/>
                        {load.driverId}
                      </div>
                    </div>
                  </div>
                  {(userRole === 'admin' || userRole === 'fleet_manager') && (
                    <button 
                      className="btn btn-success btn-sm w-full bg-success text-white"
                      onClick={() => confirmDispatch(load.id)}
                    >
                      <CheckCircle size={14} className="mr-1"/> Confirm Dispatch
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Vehicle & Driver Allocated */}
          <div className="kanban-col">
            <div className="kanban-col-header">
              <h4>Vehicle & Driver Allocated</h4>
              <span className="badge">{visibleLoads.filter(l => !['Created', 'Vehicle Assigned', 'Driver Assigned'].includes(l.status)).length}</span>
            </div>
            <div className="kanban-cards">
              {visibleLoads.filter(l => !['Created', 'Vehicle Assigned', 'Driver Assigned'].includes(l.status)).map(load => (
                <div key={load.id} className="kanban-card bg-surface opacity-80">
                  <div className="flex-between mb-2">
                    <strong>{load.id}</strong>
                    <span className={`badge ${load.status === 'Delivered' ? 'badge-success' : 'badge-warning'} text-xs`}>
                      {load.status}
                    </span>
                  </div>
                  <div className="text-sm cursor-pointer hover:text-primary transition-colors" onClick={() => { setSelectedLoadId(load.id); setViewState('driver-tracking'); }}>
                    <div>{load.origin} → {load.destination}</div>
                    <div className="text-muted mt-2 text-xs">Driver: <span className="font-medium text-text">{load.driverId}</span></div>
                    <div className="text-primary text-xs mt-2 font-medium flex items-center gap-1">
                      <Activity size={12}/> View Timeline
                    </div>
                  </div>
                  {(userRole === 'admin' || userRole === 'fleet_manager') && load.status !== 'Delivered' && (
                    <div className="mt-3 flex flex-col gap-2 pt-2 border-t border-border">
                      <button 
                        className="btn btn-primary btn-sm w-full"
                        onClick={() => {
                          setSelectedLoadId(load.id);
                          const statuses = ['Dispatch Confirmed', 'En Route to Pickup', 'Arrived at Pickup', 'Loading', 'In Transit', 'Arrived at Destination', 'Delivered'];
                          const currentIndex = statuses.indexOf(load.status);
                          
                          if (load.status === 'Dispatch Confirmed') {
                            setDriverActionModal('upload-loading');
                          } else if (load.status === 'Arrived at Destination') {
                            setDriverActionModal('upload-delivery');
                          } else if (currentIndex < statuses.length - 1) {
                            updateLoadStatus(load.id, statuses[currentIndex + 1]);
                          }
                        }}
                      >
                        {load.status === 'Dispatch Confirmed' ? 'Start Trip' : `Update: ${load.status} →`}
                      </button>
                      
                      {load.status === 'In Transit' && (
                        <button 
                          className="btn btn-secondary btn-sm w-full"
                          onClick={() => { setSelectedLoadId(load.id); setDriverActionModal('add-expense'); }}
                        >
                          <Plus size={14} className="mr-1"/> Add Expense
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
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
          {viewState !== 'board' && (
            <button className="btn-icon back-btn" onClick={() => setViewState('board')}>
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="module-icon gradient-bg flex flex-col items-center justify-center text-white">
            <Package size={32} />
          </div>
          <div>
            <h1>{moduleConfig.name}</h1>
            <p>Manage end-to-end dispatch and fleet operations.</p>
          </div>
        </div>
        <div className="module-actions">
          {(userRole === 'admin' || userRole === 'shipper') && viewState === 'board' && (
            <button className="btn btn-primary" onClick={() => setViewState('create')}>
              <Plus size={16} /> Create Requirement
            </button>
          )}
        </div>
      </div>

      <div className="module-content flex-1 overflow-y-auto p-6 bg-background">
        {viewState === 'create' ? renderCreateView() : 
         viewState === 'driver-tracking' ? renderDriverTracking() : 
         renderBoard()}
      </div>

      {renderModals()}
    </div>
  );
};

export default DispatchView;
