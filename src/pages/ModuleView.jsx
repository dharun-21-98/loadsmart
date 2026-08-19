import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Filter, Download, Plus, ArrowLeft, Save, Edit3, Trash2, ArrowRight, CheckCircle, XCircle, FileText, Users as UsersIcon, Eye, MapPin, Navigation } from 'lucide-react';
import { getFormConfig } from '../constants/moduleFields';
import './ModuleView.css';

const generateMockData = (userRole, activeSubModule) => {
  // If non-admin is looking at any Onboarding module, they only see their own 1 record.
  const isOnboardingModule = ['Organization Registration', 'Organization Profile', 'Verification Status'].includes(activeSubModule);
  const isNonAdminProfile = userRole !== 'admin' && isOnboardingModule;
  const count = isNonAdminProfile ? 1 : 5;

  const roles = ['Shipper', 'Fleet Manager', 'Driver', 'Vehicle Provider'];
  const orgNames = ['Acme Transport', 'Global Movers', 'Raj Kumar (Independent)', 'XYZ Fleet Providers', 'North India Freight'];

  return Array.from({ length: count }).map((_, index) => {
    const item = index + 1;
    const role = isNonAdminProfile 
      ? (userRole === 'shipper' ? 'Shipper' : userRole === 'fleet_manager' ? 'Fleet Manager' : userRole === 'driver' ? 'Driver' : 'Vehicle Provider')
      : roles[index % roles.length];
      
    const orgName = isNonAdminProfile ? 'Your Company' : orgNames[index % orgNames.length];

    return {
      id: `#${Math.floor(Math.random() * 90000) + 10000}`,
      orgName: orgName,
      role: role,
      status: item % 3 === 0 ? 'Pending Review' : item % 2 === 0 ? 'Verified' : 'Active',
      date: `Today, 10:${item * 12 || '00'} AM`,
      assigned: isNonAdminProfile ? 'Your Company' : 'System'
    };
  });
};

const ModuleView = ({ moduleConfig, userRole }) => {
  if (!moduleConfig.roles.includes(userRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  const [activeTab, setActiveTab] = useState(0);
  const [viewState, setViewState] = useState('list'); // 'list', 'create', 'detail'
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  // Multi-step form state
  const [currentStep, setCurrentStep] = useState(0);
  
  // Trip history state
  const [expandedTripId, setExpandedTripId] = useState(null);

  const subModules = moduleConfig.subModules || ['Overview'];
  const activeSubModule = subModules[activeTab];
  
  // Local records state to simulate saving
  const [records, setRecords] = useState(generateMockData(userRole, activeSubModule));

  let baseFormConfig = getFormConfig(activeSubModule);
  
  const currentRole = viewState === 'detail' && selectedRecord ? selectedRecord.role : userRole;
  
  const formConfig = baseFormConfig.map(section => {
    if (section.title.includes('KYC') && currentRole === 'Driver') {
      return {
        ...section,
        title: 'License & ID Uploads',
        fields: [
          { name: 'dlUpload', label: 'Upload Driving License', type: 'file' },
          { name: 'aadharUpload', label: 'Upload Aadhar Card', type: 'file' },
          { name: 'medicalUpload', label: 'Upload Medical Certificate', type: 'file' },
          { name: 'declaration', label: 'I certify these documents are accurate', type: 'select', options: ['Yes', 'No'] },
        ]
      };
    }
    if (section.title === 'Verification Documents' && currentRole === 'Driver') {
      return {
        ...section,
        title: 'Verification Documents',
        fields: [
          { name: 'dlLink', label: 'Driving License', type: 'text', readOnly: true, placeholder: 'dl-copy.pdf' },
          { name: 'aadharLink', label: 'Aadhar Card', type: 'text', readOnly: true, placeholder: 'aadhar-scan.png' },
          { name: 'medLink', label: 'Medical Certificate', type: 'text', readOnly: true, placeholder: 'med-cert.jpg' },
        ]
      };
    }
    if (section.title === 'Uploaded KYC Documents' && currentRole === 'Driver') {
      return {
        ...section,
        title: 'Uploaded License & ID',
        fields: [
          { name: 'doc1', label: 'Driving License', type: 'text', readOnly: true, placeholder: 'Verified on 12-Oct-2026' },
          { name: 'doc2', label: 'Aadhar Card', type: 'text', readOnly: true, placeholder: 'Verified on 12-Oct-2026' },
        ]
      };
    }
    return section;
  });

  // Reset states when switching submodules
  useEffect(() => {
    setViewState('list');
    setCurrentStep(0);
    setRecords(generateMockData(userRole, activeSubModule));
  }, [activeSubModule, userRole]);

  const handleTabChange = (index) => {
    setActiveTab(index);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (currentStep < formConfig.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final Submit
      const newRecord = {
        id: `#${Math.floor(Math.random() * 90000) + 10000}`,
        orgName: 'Your Company',
        role: userRole === 'shipper' ? 'Shipper' : userRole === 'fleet_manager' ? 'Fleet Manager' : userRole === 'driver' ? 'Driver' : 'Vehicle Provider',
        status: activeSubModule === 'Organization Registration' ? 'Pending Review' : 'Active',
        date: 'Just now',
        assigned: 'You'
      };
      setRecords([newRecord, ...records]);
      setViewState('list');
      setCurrentStep(0);
    }
  };

  const renderFormFields = (fields, isReadOnly = false) => {
    return (
      <div className="form-grid">
        {fields.map((field, idx) => {
          const isFullWidth = field.type === 'textarea' || field.type === 'file' || field.type === 'list' || field.type === 'metrics';
          return (
            <div key={idx} className={`form-group ${isFullWidth ? 'form-group-full' : ''}`}>
              <label>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea 
                  className="input-field" 
                  placeholder={field.placeholder} 
                  rows={4}
                  disabled={isReadOnly || field.readOnly}
                  defaultValue={isReadOnly ? (field.placeholder ? field.placeholder : `Mock data for ${field.label}`) : ''}
                />
              ) : field.type === 'list' ? (
                <div className="custom-list-view">
                  {field.data.map((item, i) => (
                    <div key={i} className="list-item-card">
                      <div className="list-item-avatar gradient-bg">{item.name.charAt(0)}</div>
                      <div className="list-item-info">
                        <strong>{item.name}</strong>
                        <span className="text-muted text-sm">{item.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : field.type === 'metrics' ? (
                <div className="custom-metrics-grid">
                  {field.data.map((metric, i) => (
                    <div key={i} className="metric-card">
                      <span className="metric-label text-muted">{metric.label}</span>
                      <strong className="metric-value">{metric.value}</strong>
                      {metric.change && <span className="metric-change text-sm badge badge-success">{metric.change}</span>}
                      {metric.description && <span className="metric-desc text-muted text-sm">{metric.description}</span>}
                    </div>
                  ))}
                </div>
              ) : field.type === 'trip-history' ? (
                <div className="custom-trip-history">
                  <h5 className="sub-section-title">{field.label}</h5>
                  <div className="trip-list-container">
                    {field.data.map((trip) => (
                      <div key={trip.id} className="trip-card">
                        <div className="trip-card-header flex-between">
                          <div className="trip-card-summary">
                            <span className="trip-id font-medium">{trip.id}</span>
                            <span className="trip-date text-muted text-sm">{trip.date}</span>
                            <div className="trip-route">
                              <MapPin size={14} className="text-muted" /> 
                              <span>{trip.from}</span>
                              <ArrowRight size={14} className="text-muted mx-2" />
                              <span>{trip.to}</span>
                            </div>
                          </div>
                          <button 
                            className="btn-icon" 
                            title="View Complete Info"
                            onClick={() => setExpandedTripId(expandedTripId === trip.id ? null : trip.id)}
                          >
                            <Eye size={18} className={expandedTripId === trip.id ? 'text-primary' : 'text-muted'} />
                          </button>
                        </div>
                        {expandedTripId === trip.id && (
                          <div className="trip-card-details animate-fade-in">
                            <div className="trip-map-snapshot gradient-bg flex-center">
                              <Navigation size={32} color="white" />
                              <span className="mt-2 text-white font-medium">Map Snapshot</span>
                            </div>
                            <div className="trip-stats-grid">
                              <div className="trip-stat">
                                <span className="text-muted text-sm">Trip Distance</span>
                                <strong>{trip.distance}</strong>
                              </div>
                              <div className="trip-stat">
                                <span className="text-muted text-sm">Vehicle Used</span>
                                <strong>{trip.vehicle}</strong>
                              </div>
                              <div className="trip-stat">
                                <span className="text-muted text-sm">Total Expense</span>
                                <strong className="text-danger">{trip.expense}</strong>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : field.type === 'select' ? (
                <select 
                  className="input-field" 
                  disabled={isReadOnly || field.readOnly}
                >
                  <option value="">Select option...</option>
                  {field.options?.map(opt => <option key={opt} value={opt} selected={isReadOnly && opt === field.options[0]}>{opt}</option>)}
                </select>
              ) : field.type === 'file' ? (
                <div className="file-upload-mock">
                  <input 
                    type="file" 
                    className="input-field" 
                    disabled={isReadOnly || field.readOnly}
                  />
                  {isReadOnly && <span className="text-muted text-sm mt-1 inline-block">File uploaded successfully.</span>}
                </div>
              ) : (
                <input 
                  type={field.type} 
                  className="input-field" 
                  placeholder={field.placeholder}
                  disabled={isReadOnly || field.readOnly}
                  defaultValue={isReadOnly ? (field.type === 'date' ? '2026-10-15' : field.type === 'number' ? '40' : field.placeholder || `Mock ${field.label}`) : ''}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    if (viewState === 'create') {
      const stepConfig = formConfig[currentStep];
      const isLastStep = currentStep === formConfig.length - 1;
      
      return (
        <div className="form-container">
          <div className="form-header">
            <h3>Create New: {activeSubModule}</h3>
            <p className="text-muted">Fill out the information below. Step {currentStep + 1} of {formConfig.length}.</p>
            
            <div className="wizard-progress">
              {formConfig.map((step, idx) => (
                <div key={idx} className={`wizard-step ${idx === currentStep ? 'active' : idx < currentStep ? 'completed' : ''}`}>
                  <div className="step-circle">{idx < currentStep ? <CheckCircle size={14}/> : idx + 1}</div>
                  <span className="step-title">{step.title}</span>
                  {idx < formConfig.length - 1 && <div className="step-line"></div>}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleCreateSubmit}>
            <div className="step-content animate-fade-in">
              <h4 className="step-section-title">{stepConfig.title}</h4>
              {renderFormFields(stepConfig.fields, false)}
            </div>

            <div className="form-actions-row">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={() => {
                  if (currentStep > 0) setCurrentStep(currentStep - 1);
                  else setViewState('list');
                }}
              >
                {currentStep > 0 ? 'Previous Step' : 'Cancel'}
              </button>
              
              <button type="submit" className="btn btn-primary">
                {isLastStep ? (
                  <><Save size={16} /> Submit Record</>
                ) : (
                  <>Next Step <ArrowRight size={16} /></>
                )}
              </button>
            </div>
          </form>
        </div>
      );
    }

    if (viewState === 'detail') {
      // Custom action buttons based on the sub-module
      let actionButtons = null;
      
      if (activeSubModule === 'Verification Status' && userRole === 'admin') {
        actionButtons = (
          <div className="action-group">
            <button className="btn btn-secondary text-danger" style={{color: 'var(--danger)'}}><XCircle size={16} /> Reject Submission</button>
            <button className="btn btn-primary" style={{backgroundColor: 'var(--success)', boxShadow: '0 4px 14px 0 rgba(5, 150, 105, 0.2)'}}><CheckCircle size={16} /> Mark as Verified</button>
          </div>
        );
      } else if (activeSubModule === 'Organization Profile') {
        actionButtons = (
          <div className="action-group">
            <button className="btn btn-secondary"><FileText size={16} /> Upload New Doc</button>
            <button className="btn btn-secondary"><UsersIcon size={16} /> Add User</button>
            <button className="btn btn-secondary"><Edit3 size={16} /> Edit Profile</button>
          </div>
        );
      } else {
        actionButtons = (
          <div className="action-group">
            <button className="btn btn-secondary"><Edit3 size={16} /> Edit</button>
            <button className="btn btn-secondary text-danger" style={{color: 'var(--danger)'}}><Trash2 size={16} /> Delete</button>
          </div>
        );
      }

      return (
        <div className="form-container">
          <div className="form-header flex-between">
            <div>
              <h3>{activeSubModule === 'Verification Status' ? 'Review Submission' : 'Record Details'}</h3>
              <p className="text-muted">Read-only view for {activeSubModule}.</p>
            </div>
            {actionButtons}
          </div>
          
          <div className="detail-sections">
            {formConfig.map((section, idx) => (
              <div key={idx} className="detail-section card">
                <h4 className="detail-section-title">{section.title}</h4>
                {renderFormFields(section.fields, true)}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Default 'list' view
    return (
      <>
        <div className="content-header">
          <h2>{activeSubModule}</h2>
          <div className="search-bar-small">
            <input type="text" placeholder={`Search ${activeSubModule}...`} className="input-field" />
          </div>
        </div>
        
        <div className="table-container">
          <table className="mock-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Organization Name</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Updated</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item, idx) => {
                let badgeClass = 'badge-info';
                if (item.status.includes('Pending')) badgeClass = 'badge-warning';
                if (item.status.includes('Verified') || item.status.includes('Completed')) badgeClass = 'badge-success';
                
                return (
                  <tr key={idx} className="table-row-hover">
                    <td className="font-medium">{item.id}</td>
                    <td className="font-bold">{item.orgName}</td>
                    <td>{item.role}</td>
                    <td>
                      <span className={`badge ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="text-muted">{item.date}</td>
                    <td>{item.assigned}</td>
                    <td>
                      <button className="btn-link" onClick={() => { setViewState('detail'); setSelectedRecord(item); }}>
                        {activeSubModule === 'Verification Status' ? (userRole === 'admin' ? 'Review & Verify' : 'View Status') : 'View Details'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="pagination">
          <span className="text-muted">Showing 1 to {records.length} of 24 entries</span>
          <div className="pagination-controls">
            <button className="btn btn-secondary" disabled>Previous</button>
            <button className="btn btn-secondary">Next</button>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="module-view animate-fade-in">
      <div className="module-header glass-panel">
        <div className="module-title-area">
          {viewState !== 'list' && (
            <button className="btn-icon back-btn" onClick={() => {
              setViewState('list');
              setCurrentStep(0);
            }} title="Back to list">
              <ArrowLeft size={24} />
            </button>
          )}
          <div className="module-icon gradient-bg flex-center">
            <moduleConfig.icon size={28} color="white" />
          </div>
          <div>
            <h1>{moduleConfig.name}</h1>
            <p>Manage {moduleConfig.name.toLowerCase()} operations and configuration.</p>
          </div>
        </div>
        <div className="module-actions">
          {viewState === 'list' && (
            <>
              <button className="btn btn-secondary"><Filter size={16} /> Filter</button>
              <button className="btn btn-secondary"><Download size={16} /> Export</button>
              {/* Only show 'Create New' for certain modules. E.g., Verification Status usually doesn't have create */}
              {activeSubModule !== 'Verification Status' && (
                <button className="btn btn-primary" onClick={() => setViewState('create')}><Plus size={16} /> Create New</button>
              )}
            </>
          )}
        </div>
      </div>

      {viewState === 'list' && (
        <div className="module-tabs">
          {subModules.map((sub, index) => (
            <button
              key={index}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => handleTabChange(index)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className="module-content card">
        {renderContent()}
      </div>
    </div>
  );
};

export default ModuleView;
