import React, { createContext, useState, useContext } from 'react';

const MockDataContext = createContext();

export const useMockData = () => useContext(MockDataContext);

// Initial Seed Data
const initialFleets = [
  { id: 'FLT-001', name: 'ABC Logistics Fleet', owner: 'ABC Logistics', organization: 'ABC Logistics', contactPerson: 'Raman Singh', contactNumber: '+91 9876500001', location: 'Chennai', type: 'Commercial', status: 'Active', createdDate: '2026-08-01', lastUpdated: '2026-08-15' },
  { id: 'FLT-002', name: 'XYZ Transport Fleet', owner: 'XYZ Transport', organization: 'XYZ Transport', contactPerson: 'Arun Kumar', contactNumber: '+91 9876500002', location: 'Mumbai', type: 'Commercial', status: 'Active', createdDate: '2026-08-02', lastUpdated: '2026-08-16' },
  { id: 'FLT-003', name: 'Global Movers', owner: 'Global Logistics', organization: 'Global Logistics', contactPerson: 'Priya Raj', contactNumber: '+91 9876500003', location: 'Bengaluru', type: 'Commercial', status: 'Inactive', createdDate: '2026-08-03', lastUpdated: '2026-08-17' },
  { id: 'FLT-004', name: 'North India Freight', owner: 'North India Freight', organization: 'North India Freight', contactPerson: 'Vikram Sharma', contactNumber: '+91 9876500004', location: 'Delhi', type: 'Commercial', status: 'Active', createdDate: '2026-08-04', lastUpdated: '2026-08-18' },
  { id: 'FLT-005', name: 'Mock Fleet Manager Fleet', owner: 'Mock Fleet Manager', organization: 'Mock Fleet Manager Org', contactPerson: 'Fleet Manager', contactNumber: '+91 9876500005', location: 'Pune', type: 'Commercial', status: 'Active', createdDate: '2026-08-05', lastUpdated: '2026-08-19' },
  { id: 'FLT-006', name: 'Mock Vehicle Provider Fleet', owner: 'Mock Vehicle Provider', organization: 'Mock Vehicle Provider Org', contactPerson: 'Vehicle Provider', contactNumber: '+91 9876500006', location: 'Hyderabad', type: 'Commercial', status: 'Unavailable', createdDate: '2026-08-06', lastUpdated: '2026-08-19' }
];

const initialVehicles = [
  { 
    id: 'TRK-00125', registrationNumber: 'TN-38-AB-1234', registrationDate: '2022-01-15', registrationExpiry: '2027-01-14', state: 'Tamil Nadu',
    type: '32 FT Truck', make: 'Tata Motors', model: 'Signa 4825.TK', year: '2021', capacity: '20 Tons', bodyType: 'Open Body', fuelType: 'Diesel',
    ownerName: 'ABC Logistics Pvt Ltd', organization: 'ABC Logistics', fleetId: 'FLT-001', ownershipType: 'Company Owned',
    status: 'Active', availability: 'Available', location: 'Chennai, TN', driverId: 'DRV-001', loadId: null,
    documents: [
      { id: 'doc-v1', type: 'Registration Certificate', number: 'RC-TN38AB1234', issueDate: '2022-01-15', expiryDate: '2027-01-14', status: 'Verified', uploadedDate: '2022-01-20' },
      { id: 'doc-v2', type: 'Insurance', number: 'INS-009876543', issueDate: '2026-01-10', expiryDate: '2027-01-09', status: 'Verified', uploadedDate: '2026-01-12' },
      { id: 'doc-v3', type: 'Fitness Certificate', number: 'FC-98765', issueDate: '2026-02-01', expiryDate: '2027-02-01', status: 'Verified', uploadedDate: '2026-02-05' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00126', registrationNumber: 'TN-45-CD-5678', registrationDate: '2020-05-20', registrationExpiry: '2025-05-19', state: 'Tamil Nadu',
    type: '32 FT Truck', make: 'Ashok Leyland', model: '3718', year: '2019', capacity: '18 Tons', bodyType: 'Container', fuelType: 'Diesel',
    ownerName: 'Mock Fleet Manager Org', organization: 'Mock Fleet Manager Org', fleetId: 'FLT-005', ownershipType: 'Leased',
    status: 'Active', availability: 'Available', location: 'Pune, MH', driverId: 'DRV-002', loadId: null,
    documents: [
      { id: 'doc-v4', type: 'Registration Certificate', number: 'RC-TN45CD5678', issueDate: '2020-05-20', expiryDate: '2025-05-19', status: 'Verified', uploadedDate: '2020-06-01' },
      { id: 'doc-v5', type: 'Pollution Certificate', number: 'PUC-112233', issueDate: '2026-07-01', expiryDate: '2026-12-31', status: 'Pending Verification', uploadedDate: '2026-08-15' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00127', registrationNumber: 'TN-22-XY-9012', registrationDate: '2023-03-10', registrationExpiry: '2028-03-09', state: 'Tamil Nadu',
    type: '20 FT Truck', make: 'Eicher', model: 'Pro 3015', year: '2022', capacity: '10 Tons', bodyType: 'Closed Body', fuelType: 'Diesel',
    ownerName: 'Vehicle Provider One', organization: 'Mock Vehicle Provider Org', fleetId: 'FLT-006', ownershipType: 'Attached',
    status: 'Under Maintenance', availability: 'Unavailable', location: 'Hyderabad workshop', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v6', type: 'Registration Certificate', number: 'RC-TN22XY9012', issueDate: '2023-03-10', expiryDate: '2028-03-09', status: 'Verified', uploadedDate: '2023-04-01' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00128', registrationNumber: 'MH-12-AB-1234', registrationDate: '2018-09-05', registrationExpiry: '2023-09-04', state: 'Maharashtra',
    type: 'LCV', make: 'Mahindra', model: 'Bolero Pik-Up', year: '2017', capacity: '4 Tons', bodyType: 'Open Body', fuelType: 'Diesel',
    ownerName: 'Ravi Transport', organization: 'Independent', fleetId: null, ownershipType: 'Owner Operator',
    status: 'Suspended', availability: 'Unavailable', location: 'Mumbai, MH', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v7', type: 'Fitness Certificate', number: 'FC-12345', issueDate: '2022-09-05', expiryDate: '2023-09-04', status: 'Expired', uploadedDate: '2022-09-10' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00129', registrationNumber: 'DL-01-XY-9876', registrationDate: '2021-11-20', registrationExpiry: '2026-11-19', state: 'Delhi',
    type: 'Trailer', make: 'Volvo', model: 'FH16', year: '2021', capacity: '40 Tons', bodyType: 'Flatbed', fuelType: 'Diesel',
    ownerName: 'XYZ Transport', organization: 'XYZ Transport', fleetId: 'FLT-002', ownershipType: 'Company Owned',
    status: 'Active', availability: 'On Trip', location: 'En route to Jaipur', driverId: 'DRV-003', loadId: 'REQ-10025',
    documents: [
      { id: 'doc-v8', type: 'Insurance', number: 'INS-88776655', issueDate: '2025-11-01', expiryDate: '2026-10-31', status: 'Verified', uploadedDate: '2025-11-05' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00130', registrationNumber: 'KA-01-MM-4455', registrationDate: '2024-02-14', registrationExpiry: '2029-02-13', state: 'Karnataka',
    type: '32 FT Truck', make: 'Tata Motors', model: 'LPT 4925', year: '2023', capacity: '24 Tons', bodyType: 'Open Body', fuelType: 'Diesel',
    ownerName: 'Global Movers', organization: 'Global Logistics', fleetId: 'FLT-003', ownershipType: 'Company Owned',
    status: 'Inactive', availability: 'Unavailable', location: 'Bengaluru Depot', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v9', type: 'Registration Certificate', number: 'RC-KA01MM4455', issueDate: '2024-02-14', expiryDate: '2029-02-13', status: 'Verified', uploadedDate: '2024-02-20' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00131', registrationNumber: 'TS-09-PQ-1122', registrationDate: '2019-10-10', registrationExpiry: '2024-10-09', state: 'Telangana',
    type: '20 FT Truck', make: 'Ashok Leyland', model: 'Ecomet 1615', year: '2019', capacity: '11 Tons', bodyType: 'Closed Body', fuelType: 'Diesel',
    ownerName: 'Mock Vehicle Provider Org', organization: 'Mock Vehicle Provider Org', fleetId: 'FLT-006', ownershipType: 'Company Owned',
    status: 'Active', availability: 'Available', location: 'Hyderabad, TS', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v10', type: 'Permit', number: 'NP-445566', issueDate: '2023-10-10', expiryDate: '2024-10-09', status: 'Verified', uploadedDate: '2023-10-15' },
      { id: 'doc-v11', type: 'Insurance', number: 'INS-000111', issueDate: '2023-01-01', expiryDate: '2023-12-31', status: 'Expired', uploadedDate: '2023-01-10' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00132', registrationNumber: 'HR-38-RT-6677', registrationDate: '2025-01-05', registrationExpiry: '2030-01-04', state: 'Haryana',
    type: 'Reefer', make: 'BharatBenz', model: '2823R', year: '2024', capacity: '15 Tons', bodyType: 'Refrigerated', fuelType: 'Diesel',
    ownerName: 'North India Freight', organization: 'North India Freight', fleetId: 'FLT-004', ownershipType: 'Attached',
    status: 'Active', availability: 'Available', location: 'Delhi Hub', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v12', type: 'Registration Certificate', number: 'RC-HR38RT6677', issueDate: '2025-01-05', expiryDate: '2030-01-04', status: 'Pending Verification', uploadedDate: '2026-08-18' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00133', registrationNumber: 'UP-16-ZZ-9900', registrationDate: '2022-07-22', registrationExpiry: '2027-07-21', state: 'Uttar Pradesh',
    type: 'Trailer', make: 'Tata Motors', model: 'Prima 5530.S', year: '2022', capacity: '40 Tons', bodyType: 'Flatbed', fuelType: 'Diesel',
    ownerName: 'North India Freight', organization: 'North India Freight', fleetId: 'FLT-004', ownershipType: 'Company Owned',
    status: 'Active', availability: 'Available', location: 'Noida, UP', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v13', type: 'Fitness Certificate', number: 'FC-9900', issueDate: '2026-07-01', expiryDate: '2027-07-01', status: 'Verified', uploadedDate: '2026-07-05' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'TRK-00134', registrationNumber: 'MH-04-EE-3322', registrationDate: '2021-04-18', registrationExpiry: '2026-04-17', state: 'Maharashtra',
    type: '32 FT Truck', make: 'Eicher', model: 'Pro 6048', year: '2020', capacity: '25 Tons', bodyType: 'Container', fuelType: 'CNG',
    ownerName: 'XYZ Transport', organization: 'XYZ Transport', fleetId: 'FLT-002', ownershipType: 'Leased',
    status: 'Active', availability: 'Available', location: 'Thane, MH', driverId: null, loadId: null,
    documents: [
      { id: 'doc-v14', type: 'Registration Certificate', number: 'RC-MH04EE3322', issueDate: '2021-04-18', expiryDate: '2026-04-17', status: 'Verified', uploadedDate: '2021-05-01' }
    ],
    lastUpdated: '2026-08-19'
  }
];

const initialDrivers = [
  { 
    id: 'DRV-001', name: 'Raj Kumar', dob: '1985-05-12', phone: '+91 9876543210', email: 'raj.kumar@example.com', address: '123 Main St, Chennai, TN', emergencyContact: '+91 9876500010',
    driverType: 'Company Driver', experience: '10 Years', joiningDate: '2020-01-15', employmentStatus: 'Full Time',
    licenseNumber: 'TN-38-2010-12345', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2027-12-15', govIdType: 'Aadhaar', govIdNumber: '1234 5678 9012',
    status: 'Active', availability: 'Available', fleetId: 'FLT-001', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-1', type: 'Driving License', number: 'TN-38-2010-12345', issueDate: '2010-05-20', expiryDate: '2027-12-15', status: 'Verified', uploadedDate: '2020-01-15' },
      { id: 'doc-2', type: 'Government ID', number: '1234 5678 9012', issueDate: '2015-08-10', expiryDate: '2035-08-10', status: 'Verified', uploadedDate: '2020-01-15' },
      { id: 'doc-3', type: 'Medical Certificate', number: 'MED-789', issueDate: '2026-01-05', expiryDate: '2027-01-05', status: 'Verified', uploadedDate: '2026-01-06' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-002', name: 'Suresh Iyer', dob: '1990-08-22', phone: '+91 9876543211', email: 'suresh.i@example.com', address: '45 Park Ave, Pune, MH', emergencyContact: '+91 9876500011',
    driverType: 'Contractor', experience: '5 Years', joiningDate: '2022-03-10', employmentStatus: 'Contract',
    licenseNumber: 'MH-12-2015-67890', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2025-06-20', govIdType: 'Aadhaar', govIdNumber: '9876 5432 1098',
    status: 'Active', availability: 'Available', fleetId: 'FLT-005', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-4', type: 'Driving License', number: 'MH-12-2015-67890', issueDate: '2015-06-20', expiryDate: '2025-06-20', status: 'Pending Verification', uploadedDate: '2026-08-18' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-003', name: 'Manoj Singh', dob: '1982-11-05', phone: '+91 9876543212', email: 'manoj.s@example.com', address: '88 Market St, Delhi', emergencyContact: '+91 9876500012',
    driverType: 'Company Driver', experience: '15 Years', joiningDate: '2018-07-01', employmentStatus: 'Full Time',
    licenseNumber: 'DL-01-2005-54321', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2024-05-10', govIdType: 'Aadhaar', govIdNumber: '5678 1234 9012',
    status: 'Active', availability: 'On Trip', fleetId: 'FLT-004', vehicleId: 'DL-01-XY-9876', loadId: 'REQ-10025',
    documents: [
      { id: 'doc-5', type: 'Driving License', number: 'DL-01-2005-54321', issueDate: '2005-05-10', expiryDate: '2024-05-10', status: 'Expired', uploadedDate: '2018-07-01' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-004', name: 'Amit Patel', dob: '1988-02-18', phone: '+91 9876543213', email: 'amit.p@example.com', address: '22 Jubilee Hills, Hyderabad', emergencyContact: '+91 9876500013',
    driverType: 'Owner Operator', experience: '8 Years', joiningDate: '2021-09-12', employmentStatus: 'Self Employed',
    licenseNumber: 'TS-09-2012-98765', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2028-10-01', govIdType: 'Aadhaar', govIdNumber: '3456 7890 1234',
    status: 'Unavailable', availability: 'Unavailable', fleetId: 'FLT-006', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-6', type: 'Driving License', number: 'TS-09-2012-98765', issueDate: '2012-10-01', expiryDate: '2028-10-01', status: 'Verified', uploadedDate: '2021-09-12' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-005', name: 'Karthik Raja', dob: '1992-07-30', phone: '+91 9876543214', email: 'karthik.r@example.com', address: '14 Cross St, Bengaluru', emergencyContact: '+91 9876500014',
    driverType: 'Company Driver', experience: '4 Years', joiningDate: '2023-05-01', employmentStatus: 'Full Time',
    licenseNumber: 'KA-05-2018-11223', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2030-05-01', govIdType: 'Aadhaar', govIdNumber: '1122 3344 5566',
    status: 'Active', availability: 'Assigned', fleetId: 'FLT-003', vehicleId: 'TN-45-CD-5678', loadId: null,
    documents: [
      { id: 'doc-7', type: 'Driving License', number: 'KA-05-2018-11223', issueDate: '2018-05-01', expiryDate: '2030-05-01', status: 'Verified', uploadedDate: '2023-05-01' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-006', name: 'Ganesh Kumar', dob: '1980-12-15', phone: '+91 9876543215', email: 'ganesh.k@example.com', address: '77 Temple Rd, Madurai', emergencyContact: '+91 9876500015',
    driverType: 'Company Driver', experience: '18 Years', joiningDate: '2015-02-20', employmentStatus: 'Full Time',
    licenseNumber: 'TN-59-2002-33445', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2027-02-20', govIdType: 'Aadhaar', govIdNumber: '7788 9900 1122',
    status: 'Suspended', availability: 'Unavailable', fleetId: 'FLT-001', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-8', type: 'Driving License', number: 'TN-59-2002-33445', issueDate: '2002-02-20', expiryDate: '2027-02-20', status: 'Verified', uploadedDate: '2015-02-20' },
      { id: 'doc-9', type: 'Medical Certificate', number: 'MED-112', issueDate: '2020-01-01', expiryDate: '2021-01-01', status: 'Rejected', uploadedDate: '2026-08-01' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-007', name: 'Vikram Das', dob: '1995-03-25', phone: '+91 9876543216', email: 'vikram.d@example.com', address: '90 Industrial Area, Mumbai', emergencyContact: '+91 9876500016',
    driverType: 'Contractor', experience: '3 Years', joiningDate: '2024-01-10', employmentStatus: 'Contract',
    licenseNumber: 'MH-01-2020-55667', licenseType: 'Light Commercial Vehicle', licenseExpiry: '2030-10-10', govIdType: 'Aadhaar', govIdNumber: '9988 7766 5544',
    status: 'Active', availability: 'Available', fleetId: 'FLT-002', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-10', type: 'Driving License', number: 'MH-01-2020-55667', issueDate: '2020-10-10', expiryDate: '2030-10-10', status: 'Verified', uploadedDate: '2024-01-10' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-008', name: 'Ravi Teja', dob: '1987-09-09', phone: '+91 9876543217', email: 'ravi.t@example.com', address: '12 Hill View, Hyderabad', emergencyContact: '+91 9876500017',
    driverType: 'Company Driver', experience: '12 Years', joiningDate: '2019-06-15', employmentStatus: 'Full Time',
    licenseNumber: 'TS-07-2008-77889', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2026-08-15', govIdType: 'Aadhaar', govIdNumber: '2233 4455 6677',
    status: 'Inactive', availability: 'Unavailable', fleetId: 'FLT-006', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-11', type: 'Driving License', number: 'TS-07-2008-77889', issueDate: '2008-08-15', expiryDate: '2026-08-15', status: 'Verified', uploadedDate: '2019-06-15' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-009', name: 'Sanjay Dutt', dob: '1991-04-14', phone: '+91 9876543218', email: 'sanjay.d@example.com', address: '33 Ring Road, Delhi', emergencyContact: '+91 9876500018',
    driverType: 'Company Driver', experience: '7 Years', joiningDate: '2021-02-28', employmentStatus: 'Full Time',
    licenseNumber: 'DL-04-2015-99001', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2035-12-01', govIdType: 'Aadhaar', govIdNumber: '6677 8899 0011',
    status: 'Active', availability: 'Available', fleetId: 'FLT-004', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-12', type: 'Driving License', number: 'DL-04-2015-99001', issueDate: '2015-12-01', expiryDate: '2035-12-01', status: 'Verified', uploadedDate: '2021-02-28' }
    ],
    lastUpdated: '2026-08-19'
  },
  { 
    id: 'DRV-010', name: 'Arjun Reddy', dob: '1993-11-20', phone: '+91 9876543219', email: 'arjun.r@example.com', address: '45 IT Park, Bengaluru', emergencyContact: '+91 9876500019',
    driverType: 'Company Driver', experience: '5 Years', joiningDate: '2022-08-10', employmentStatus: 'Full Time',
    licenseNumber: 'KA-01-2017-22334', licenseType: 'Heavy Commercial Vehicle', licenseExpiry: '2029-07-25', govIdType: 'Aadhaar', govIdNumber: '4455 6677 8899',
    status: 'Active', availability: 'Available', fleetId: 'FLT-005', vehicleId: null, loadId: null,
    documents: [
      { id: 'doc-13', type: 'Driving License', number: 'KA-01-2017-22334', issueDate: '2017-07-25', expiryDate: '2029-07-25', status: 'Pending Verification', uploadedDate: '2026-08-10' }
    ],
    lastUpdated: '2026-08-19'
  }
];

const initialLoads = [
  {
    id: 'REQ-10024',
    shipper: 'Acme Transport Ltd.',
    origin: 'Chennai, TN',
    destination: 'Bengaluru, KA',
    weight: '18',
    vehicleType: '32 FT Truck',
    pickupDate: '2026-08-22',
    pickupTime: '08:00',
    status: 'Created',
    vehicleId: null,
    driverId: null,
    history: [
      { id: 'ev1', timestamp: '2026-08-19 10:00', type: 'STATUS_UPDATE', title: 'Load Created', details: 'Awaiting dispatch planning.' }
    ]
  },
  {
    id: 'REQ-10025',
    shipper: 'Global Logistics',
    origin: 'Mumbai, MH',
    destination: 'Pune, MH',
    weight: '10',
    vehicleType: '20 FT Truck',
    pickupDate: '2026-08-23',
    pickupTime: '10:00',
    status: 'Vehicle Assigned',
    vehicleId: 'TN-22-XY-9012',
    driverId: null,
    history: [
      { id: 'ev1', timestamp: '2026-08-19 09:00', type: 'STATUS_UPDATE', title: 'Load Created', details: 'Awaiting dispatch planning.' },
      { id: 'ev2', timestamp: '2026-08-19 11:30', type: 'STATUS_UPDATE', title: 'Vehicle Assigned', details: 'TN-22-XY-9012 has been allocated.' }
    ]
  }
];

const initialMaintenanceSchedules = [
  { id: 'MS-001', vehicleId: 'TRK-00127', type: 'Preventive', serviceTask: 'Engine Oil Change', scheduledDate: '2026-08-25', status: 'Scheduled', priority: 'High', location: 'Hyderabad Workshop', assignedTo: 'Internal' },
  { id: 'MS-002', vehicleId: 'TRK-00125', type: 'Inspection', serviceTask: 'Brake Pad Replacement', scheduledDate: '2026-08-18', status: 'Overdue', priority: 'Critical', location: 'Chennai Service Center', assignedTo: 'Vendor' }
];

const initialMaintenanceRecords = [
  { id: 'MR-001', vehicleId: 'TRK-00129', type: 'Repair', serviceTask: 'Transmission Fluid Flush', completionDate: '2026-08-10', cost: '₹ 15,000', vendor: 'Volvo Service', status: 'Completed' },
  { id: 'MR-002', vehicleId: 'TRK-00126', type: 'Preventive', serviceTask: 'Routine Servicing', completionDate: '2026-07-22', cost: '₹ 8,500', vendor: 'Internal', status: 'Completed' }
];

export const MockDataProvider = ({ children }) => {
  const [fleets, setFleets] = useState(initialFleets);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [drivers, setDrivers] = useState(initialDrivers);
  const [loads, setLoads] = useState(initialLoads);
  const [maintenanceSchedules, setMaintenanceSchedules] = useState(initialMaintenanceSchedules);
  const [maintenanceRecords, setMaintenanceRecords] = useState(initialMaintenanceRecords);

  // --- Fleet Master Functions ---
  const createFleet = (newFleet) => {
    const id = `FLT-${String(fleets.length + 1).padStart(3, '0')}`;
    const date = new Date().toISOString().split('T')[0];
    setFleets([{ ...newFleet, id, createdDate: date, lastUpdated: date }, ...fleets]);
  };

  const updateFleetStatus = (fleetId, status) => {
    const date = new Date().toISOString().split('T')[0];
    setFleets(current => current.map(f => f.id === fleetId ? { ...f, status, lastUpdated: date } : f));
  };

  const updateFleetInfo = (fleetId, updatedData) => {
    const date = new Date().toISOString().split('T')[0];
    setFleets(current => current.map(f => f.id === fleetId ? { ...f, ...updatedData, lastUpdated: date } : f));
  };

  const associateVehicleToFleet = (vehicleId, fleetId) => {
    setVehicles(current => current.map(v => v.id === vehicleId ? { ...v, fleetId } : v));
  };

  const associateDriverToFleet = (driverId, fleetId) => {
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, fleetId } : d));
  };

  const removeVehicleFromFleet = (vehicleId) => {
    setVehicles(current => current.map(v => v.id === vehicleId ? { ...v, fleetId: null } : v));
  };

  const removeDriverFromFleet = (driverId) => {
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, fleetId: null } : d));
  };

  // --- Driver Master Functions ---
  
  const createDriver = (newDriver) => {
    const id = `DRV-${String(drivers.length + 1).padStart(3, '0')}`;
    const date = new Date().toISOString().split('T')[0];
    setDrivers([{ ...newDriver, id, documents: [], status: 'Active', availability: 'Available', vehicleId: null, loadId: null, lastUpdated: date }, ...drivers]);
  };

  const updateDriver = (driverId, updatedData) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, ...updatedData, lastUpdated: date } : d));
  };

  const updateDriverStatus = (driverId, status, availability) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, status, availability, lastUpdated: date } : d));
  };

  const assignVehicleToDriver = (driverId, vehicleId) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, vehicleId, availability: 'Assigned', lastUpdated: date } : d));
    // Remove vehicle from any other driver
    setDrivers(current => current.map(d => (d.id !== driverId && d.vehicleId === vehicleId) ? { ...d, vehicleId: null, availability: 'Available', lastUpdated: date } : d));
  };

  const removeVehicleFromDriver = (driverId) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => d.id === driverId ? { ...d, vehicleId: null, availability: 'Available', lastUpdated: date } : d));
  };

  const addDriverDocument = (driverId, documentData) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => {
      if (d.id === driverId) {
        const newDoc = { ...documentData, id: `doc-${Date.now()}`, uploadedDate: date };
        return { ...d, documents: [...d.documents, newDoc], lastUpdated: date };
      }
      return d;
    }));
  };

  const updateDocumentStatus = (driverId, docId, status) => {
    const date = new Date().toISOString().split('T')[0];
    setDrivers(current => current.map(d => {
      if (d.id === driverId) {
        const updatedDocs = d.documents.map(doc => doc.id === docId ? { ...doc, status } : doc);
        return { ...d, documents: updatedDocs, lastUpdated: date };
      }
      return d;
    }));
  };

  // --- Truck Master Functions ---

  const createVehicle = (newVehicle) => {
    const id = `TRK-${10000 + vehicles.length + 125}`;
    const date = new Date().toISOString().split('T')[0];
    setVehicles([{ ...newVehicle, id, documents: [], status: 'Active', availability: 'Available', driverId: null, loadId: null, lastUpdated: date }, ...vehicles]);
  };

  const updateVehicle = (vehicleId, updatedData) => {
    const date = new Date().toISOString().split('T')[0];
    setVehicles(current => current.map(v => v.id === vehicleId ? { ...v, ...updatedData, lastUpdated: date } : v));
  };

  const updateVehicleStatus = (vehicleId, status, availability) => {
    const date = new Date().toISOString().split('T')[0];
    setVehicles(current => current.map(v => v.id === vehicleId ? { ...v, status, availability, lastUpdated: date } : v));
  };

  const addVehicleDocument = (vehicleId, documentData) => {
    const date = new Date().toISOString().split('T')[0];
    setVehicles(current => current.map(v => {
      if (v.id === vehicleId) {
        const newDoc = { ...documentData, id: `doc-v-${Date.now()}`, uploadedDate: date };
        return { ...v, documents: [...v.documents, newDoc], lastUpdated: date };
      }
      return v;
    }));
  };

  const updateVehicleDocumentStatus = (vehicleId, docId, status) => {
    const date = new Date().toISOString().split('T')[0];
    setVehicles(current => current.map(v => {
      if (v.id === vehicleId) {
        const updatedDocs = v.documents.map(doc => doc.id === docId ? { ...doc, status } : doc);
        return { ...v, documents: updatedDocs, lastUpdated: date };
      }
      return v;
    }));
  };

  // --- Load Management Functions ---

  const createLoad = (newLoad) => {
    const id = `REQ-${10000 + loads.length + 25}`;
    const initialHistory = [{
      id: `ev-${Date.now()}`, timestamp: new Date().toLocaleString(), type: 'STATUS_UPDATE', title: 'Load Created', details: 'Awaiting dispatch planning.'
    }];
    setLoads([{ ...newLoad, id, status: 'Created', vehicleId: null, driverId: null, history: initialHistory }, ...loads]);
  };

  const addEventToLoad = (loadId, event) => {
    const newEvent = { ...event, id: `ev-${Date.now()}-${Math.random()}`, timestamp: new Date().toLocaleString() };
    setLoads(currentLoads => currentLoads.map(load => 
      load.id === loadId ? { ...load, history: [...load.history, newEvent] } : load
    ));
  };

  const updateLoadStatus = (loadId, newStatus) => {
    setLoads(currentLoads => currentLoads.map(load => {
      if (load.id === loadId) {
        const newEvent = { id: `ev-${Date.now()}`, timestamp: new Date().toLocaleString(), type: 'STATUS_UPDATE', title: `Status Update: ${newStatus}`, details: `Trip moved to ${newStatus}.` };
        return { ...load, status: newStatus, history: [...load.history, newEvent] };
      }
      return load;
    }));
  };

  const assignVehicle = (loadId, vehicleId) => {
    updateLoadStatus(loadId, 'Vehicle Assigned');
    setLoads(currentLoads => currentLoads.map(load => load.id === loadId ? { ...load, vehicleId } : load));
    setVehicles(vehicles.map(v => v.id === vehicleId ? { ...v, status: 'Assigned' } : v));
  };

  const assignDriver = (loadId, driverId) => {
    updateLoadStatus(loadId, 'Driver Assigned');
    setLoads(currentLoads => currentLoads.map(load => load.id === loadId ? { ...load, driverId } : load));
    setDrivers(drivers.map(d => d.id === driverId ? { ...d, status: 'Assigned' } : d));
  };

  const confirmDispatch = (loadId) => {
    updateLoadStatus(loadId, 'Dispatch Confirmed');
  };

  const editLoad = (loadId, updatedData) => {
    setLoads(loads.map(load => load.id === loadId ? { ...load, ...updatedData } : load));
  };

  return (
    <MockDataContext.Provider value={{
      fleets,
      vehicles,
      drivers,
      loads,
      // Fleet Functions
      createFleet,
      updateFleetStatus,
      updateFleetInfo,
      associateVehicleToFleet,
      associateDriverToFleet,
      removeVehicleFromFleet,
      removeDriverFromFleet,
      // Driver Master Functions
      createDriver,
      updateDriver,
      updateDriverStatus,
      assignVehicleToDriver,
      removeVehicleFromDriver,
      addDriverDocument,
      updateDocumentStatus,
      // Truck Master Functions
      createVehicle,
      updateVehicle,
      updateVehicleStatus,
      addVehicleDocument,
      updateVehicleDocumentStatus,
      // Load Functions
      createLoad,
      updateLoadStatus,
      assignVehicle,
      assignDriver,
      confirmDispatch,
      editLoad,
      addEventToLoad,
      // Maintenance State
      maintenanceSchedules,
      maintenanceRecords
    }}>
      {children}
    </MockDataContext.Provider>
  );
};
