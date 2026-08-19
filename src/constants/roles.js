import { 
  Users, Truck, FileText, Settings, Activity, ShieldCheck, 
  Map, DollarSign, PenTool, GitPullRequest, LayoutDashboard 
} from 'lucide-react';

export const PERSONAS = [
  { id: 'admin', name: 'Platform Admin', description: 'Full platform-wide visibility and administrative control.' },
  { id: 'shipper', name: 'Shipper', description: 'Manages transportation requirements and customer/load information.' },
  { id: 'vehicle_provider', name: 'Vehicle Provider', description: 'Manages fleet, trucks, drivers, availability and fuel.' },
  { id: 'fleet_manager', name: 'Fleet Manager', description: 'Manages day-to-day fleet, driver, dispatch and operations.' },
  { id: 'driver', name: 'Driver', description: 'Completes assigned operational activities and views trip info.' }
];

export const MODULES = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['admin', 'shipper', 'vehicle_provider', 'fleet_manager', 'driver'] },
  { 
    id: 'registration_onboarding', 
    name: 'Registration & Onboarding', 
    icon: Users,
    path: '/dashboard/onboarding',
    roles: ['admin', 'shipper', 'vehicle_provider', 'fleet_manager', 'driver'],
    subModules: ['Organization Registration', 'Verification Status', 'Organization Profile']
  },
  { 
    id: 'dispatch_workflow', 
    name: 'Dispatch Workflow', 
    icon: GitPullRequest,
    path: '/dashboard/dispatch',
    roles: ['admin', 'shipper', 'fleet_manager', 'driver'],
    subModules: ['Load Creation', 'Dispatch Planning', 'Vehicle Assignment', 'Driver Assignment', 'Dispatch Confirmation', 'Dispatch Status']
  },
  { 
    id: 'fleet_master', 
    name: 'Fleet Master', 
    icon: Truck,
    path: '/dashboard/fleet',
    roles: ['admin', 'fleet_manager', 'vehicle_provider'],
    subModules: ['Fleet Profile', 'Fleet Status', 'Fleet Association']
  },
  { 
    id: 'driver_master', 
    name: 'Driver Master', 
    icon: Users,
    path: '/dashboard/drivers',
    roles: ['admin', 'fleet_manager', 'vehicle_provider', 'driver'],
    subModules: ['Driver Profile', 'Driver Documents', 'Driver Status', 'Driver-Vehicle Association']
  },
  { 
    id: 'truck_master', 
    name: 'Truck Master', 
    icon: Truck,
    path: '/dashboard/trucks',
    roles: ['admin', 'fleet_manager', 'vehicle_provider'],
    subModules: ['Truck Directory', 'Maintenance Schedule', 'Maintenance Records', 'Maintenance Alerts']
  }
];
export const getModulesForRole = (roleId) => {
  return MODULES.filter(module => module.roles.includes(roleId));
};
