import React from 'react';
import { getModulesForRole } from '../constants/roles';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Truck, AlertTriangle } from 'lucide-react';
import './DashboardHome.css';

const DashboardHome = ({ user }) => {
  const allowedModules = getModulesForRole(user.role).filter(m => m.id !== 'dashboard');

  return (
    <div className="dashboard-home">
      <div className="welcome-section">
        <h1 className="gradient-text">Welcome back, {user.name}</h1>
        <p>Here's what's happening with your operations today.</p>
      </div>

      {/* Mock Analytics Cards - Shows different stats based on persona conceptually, 
          but for MVP we just show a nice generic set */}
      <div className="stats-grid">
        <div className="stat-card card card-hover">
          <div className="stat-header">
            <div className="stat-icon flex-center" style={{ background: 'rgba(59, 130, 246, 0.15)', color: 'var(--primary-accent)' }}>
              <TrendingUp size={24} />
            </div>
            <span className="badge badge-success">+12.5%</span>
          </div>
          <div className="stat-content">
            <h3>Active Loads</h3>
            <h2>1,248</h2>
          </div>
        </div>
        
        <div className="stat-card card card-hover">
          <div className="stat-header">
            <div className="stat-icon flex-center" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}>
              <Truck size={24} />
            </div>
            <span className="badge badge-success">+4.2%</span>
          </div>
          <div className="stat-content">
            <h3>Fleet Utilization</h3>
            <h2>87.4%</h2>
          </div>
        </div>

        <div className="stat-card card card-hover">
          <div className="stat-header">
            <div className="stat-icon flex-center" style={{ background: 'rgba(139, 92, 246, 0.15)', color: 'var(--secondary-accent)' }}>
              <Users size={24} />
            </div>
            <span className="badge badge-info">Stable</span>
          </div>
          <div className="stat-content">
            <h3>Available Drivers</h3>
            <h2>342</h2>
          </div>
        </div>

        <div className="stat-card card card-hover">
          <div className="stat-header">
            <div className="stat-icon flex-center" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)' }}>
              <AlertTriangle size={24} />
            </div>
            <span className="badge badge-danger">-2.1%</span>
          </div>
          <div className="stat-content">
            <h3>Active Alerts</h3>
            <h2>18</h2>
          </div>
        </div>
      </div>

      <div className="modules-grid-section">
        <div className="section-header">
          <h2>Your Modules</h2>
          <p>Quick access to your authorized operations</p>
        </div>
        
        <div className="modules-grid">
          {allowedModules.map((module, index) => (
            <Link to={module.path} key={module.id} className={`module-card card card-hover stagger-${(index % 4) + 1} animate-fade-in`}>
              <div className="module-icon-large flex-center gradient-bg">
                <module.icon size={32} color="white" />
              </div>
              <div className="module-info">
                <h3>{module.name}</h3>
                <p>{module.subModules ? `${module.subModules.length} Sub-modules` : 'Manage operations'}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
