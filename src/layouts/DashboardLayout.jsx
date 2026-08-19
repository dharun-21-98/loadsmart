import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { getModulesForRole } from '../constants/roles';
import { LogOut, Truck, Bell, Search, Menu, X } from 'lucide-react';
import './DashboardLayout.css';

const DashboardLayout = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  
  const allowedModules = getModulesForRole(user.role);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className={`sidebar glass-panel ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-placeholder gradient-bg flex-center">
            <Truck color="white" size={20} />
          </div>
          {sidebarOpen && <h2 className="gradient-text">Loadsmart</h2>}
        </div>
        
        <nav className="sidebar-nav">
          <p className="nav-section-title">{sidebarOpen ? 'Modules' : '...'}</p>
          <ul>
            {allowedModules.map((module) => (
              <li key={module.id}>
                <NavLink 
                  to={module.path}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  end={module.id === 'dashboard'}
                  title={module.name}
                >
                  <div className="nav-icon"><module.icon size={20} /></div>
                  {sidebarOpen && <span className="nav-label">{module.name}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout-btn" onClick={handleLogout} title="Logout">
            <div className="nav-icon"><LogOut size={20} /></div>
            {sidebarOpen && <span className="nav-label">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="top-header glass-panel">
          <div className="header-left">
            <button className="btn-icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="search-bar">
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search operations..." className="input-field search-input" />
            </div>
          </div>
          
          <div className="header-right">
            <button className="btn-icon notification-btn">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            <div className="user-profile">
              <div className="avatar gradient-bg">{user.name.charAt(5)}</div>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role badge badge-info">{user.personaName}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="page-content animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
