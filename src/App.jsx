import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import ModuleView from './pages/ModuleView';
import DashboardHome from './pages/DashboardHome';
import { MODULES } from './constants/roles';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (persona) => {
    setUser({
      role: persona.id,
      name: `Mock ${persona.name}`,
      personaName: persona.name
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />} 
        />
        
        {user ? (
          <Route path="/dashboard" element={<DashboardLayout user={user} onLogout={handleLogout} />}>
            <Route index element={<DashboardHome user={user} />} />
            
            {MODULES.filter(m => m.id !== 'dashboard').map(module => {
              if (module.id === 'dispatch_workflow') {
                const DispatchView = React.lazy(() => import('./pages/DispatchView'));
                return (
                  <Route 
                    key={module.id} 
                    path={module.path.replace('/dashboard/', '')} 
                    element={
                      <React.Suspense fallback={<div>Loading Dispatch Workflow...</div>}>
                        <DispatchView moduleConfig={module} userRole={user.role} />
                      </React.Suspense>
                    } 
                  />
                );
              }
              if (module.id === 'fleet_master') {
                const FleetMasterView = React.lazy(() => import('./pages/FleetMasterView'));
                return (
                  <Route 
                    key={module.id} 
                    path={module.path.replace('/dashboard/', '')} 
                    element={
                      <React.Suspense fallback={<div>Loading Fleet Master...</div>}>
                        <FleetMasterView moduleConfig={module} userRole={user.role} />
                      </React.Suspense>
                    } 
                  />
                );
              }
              if (module.id === 'truck_master') {
                const TruckMasterView = React.lazy(() => import('./pages/TruckMasterView'));
                return (
                  <Route 
                    key={module.id} 
                    path={module.path.replace('/dashboard/', '')} 
                    element={
                      <React.Suspense fallback={<div>Loading Truck Master...</div>}>
                        <TruckMasterView moduleConfig={module} userRole={user.role} />
                      </React.Suspense>
                    } 
                  />
                );
              }
              if (module.id === 'driver_master') {
                const DriverMasterView = React.lazy(() => import('./pages/DriverMasterView'));
                return (
                  <Route 
                    key={module.id} 
                    path={module.path.replace('/dashboard/', '')} 
                    element={
                      <React.Suspense fallback={<div>Loading Driver Master...</div>}>
                        <DriverMasterView moduleConfig={module} userRole={user.role} />
                      </React.Suspense>
                    } 
                  />
                );
              }
              return (
                <Route 
                  key={module.id} 
                  path={module.path.replace('/dashboard/', '')} 
                  element={<ModuleView moduleConfig={module} userRole={user.role} />} 
                />
              );
            })}
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
