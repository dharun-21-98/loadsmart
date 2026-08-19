// A generic fallback form configuration (single step)
const genericForm = [
  {
    title: 'General Details',
    fields: [
      { name: 'recordId', label: 'Record ID', type: 'text', placeholder: 'Auto-generated', readOnly: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Pending', 'Inactive'] },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Enter details...' },
      { name: 'assignedTo', label: 'Assigned To', type: 'text', placeholder: 'Name or ID' },
      { name: 'dateCreated', label: 'Date Created', type: 'date' }
    ]
  }
];

export const SUB_MODULE_FORMS = {
  // --- CONSOLIDATED MEGA-WIZARD ---
  'Organization Registration': [
    {
      title: 'Business Identity & Tax',
      fields: [
        { name: 'orgName', label: 'Legal Business Name', type: 'text', placeholder: 'e.g. Acme Transport Ltd.' },
        { name: 'dba', label: 'Trade Name (if different)', type: 'text', placeholder: 'Optional' },
        { name: 'orgRole', label: 'Organization Role', type: 'select', options: ['Shipper', 'Fleet Manager', 'Driver', 'Vehicle Provider'] },
        { name: 'pan', label: 'PAN (Permanent Account Number)', type: 'text', placeholder: 'ABCDE1234F' },
        { name: 'gstin', label: 'GSTIN', type: 'text', placeholder: '27ABCDE1234F1Z5' },
        { name: 'cin', label: 'Company Registration Number / CIN', type: 'text', placeholder: 'Optional' },
      ]
    },
    {
      title: 'Contact Information',
      fields: [
        { name: 'address', label: 'Registered Address', type: 'textarea', placeholder: 'Street, City, State, PIN Code' },
        { name: 'primaryContact', label: 'Primary Contact Name', type: 'text' },
        { name: 'email', label: 'Contact Email', type: 'email' },
        { name: 'phone', label: 'Contact Mobile Number', type: 'tel', placeholder: '+91' },
      ]
    },
    {
      title: 'KYC Document Uploads',
      fields: [
        { name: 'gstCert', label: 'Upload GST Certificate', type: 'file' },
        { name: 'panCard', label: 'Upload PAN Card Copy', type: 'file' },
        { name: 'cancelledCheque', label: 'Upload Cancelled Cheque', type: 'file' },
        { name: 'declaration', label: 'I certify these documents are accurate and self-attested', type: 'select', options: ['Yes', 'No'] },
      ]
    },
    {
      title: 'Primary Admin Setup',
      fields: [
        { name: 'adminFirstName', label: 'Admin First Name', type: 'text' },
        { name: 'adminLastName', label: 'Admin Last Name', type: 'text' },
        { name: 'adminEmail', label: 'Admin Login Email', type: 'email' },
        { name: 'adminPhone', label: 'Admin Mobile Number', type: 'tel', placeholder: '+91' },
        { name: 'password', label: 'Setup Password', type: 'password' },
      ]
    }
  ],

  // --- VERIFICATION STATUS ---
  'Verification Status': [
    {
      title: 'Entity Information',
      fields: [
        { name: 'verificationId', label: 'Verification ID', type: 'text', readOnly: true },
        { name: 'entityName', label: 'Organization Name', type: 'text', readOnly: true },
        { name: 'submissionDate', label: 'Submitted On', type: 'date', readOnly: true },
        { name: 'orgRole', label: 'Requested Role', type: 'text', readOnly: true, placeholder: 'Shipper' },
      ]
    },
    {
      title: 'Business Identity & Tax',
      fields: [
        { name: 'pan', label: 'PAN (Permanent Account Number)', type: 'text', readOnly: true, placeholder: 'ABCDE1234F' },
        { name: 'gstin', label: 'GSTIN', type: 'text', readOnly: true, placeholder: '27ABCDE1234F1Z5' },
        { name: 'cin', label: 'Company Registration Number / CIN', type: 'text', readOnly: true, placeholder: 'N/A' },
      ]
    },
    {
      title: 'Contact Information',
      fields: [
        { name: 'address', label: 'Registered Address', type: 'textarea', readOnly: true, placeholder: '123 Logistics Park, Mumbai, MH 400001' },
        { name: 'primaryContact', label: 'Primary Contact Name', type: 'text', readOnly: true, placeholder: 'Ravi Kumar' },
        { name: 'email', label: 'Contact Email', type: 'email', readOnly: true, placeholder: 'contact@acme.in' },
        { name: 'phone', label: 'Contact Mobile Number', type: 'tel', readOnly: true, placeholder: '+91 9876543210' },
      ]
    },
    {
      title: 'Primary Admin Setup',
      fields: [
        { name: 'adminName', label: 'Admin Name', type: 'text', readOnly: true, placeholder: 'Ravi Kumar' },
        { name: 'adminEmail', label: 'Admin Login Email', type: 'email', readOnly: true, placeholder: 'ravi@acme.in' },
        { name: 'adminPhone', label: 'Admin Mobile Number', type: 'tel', readOnly: true, placeholder: '+91 9876543210' },
      ]
    },
    {
      title: 'Verification Documents',
      fields: [
        { name: 'gstCertLink', label: 'GST Certificate', type: 'text', readOnly: true, placeholder: 'gst-cert-signed.pdf' },
        { name: 'panCardLink', label: 'PAN Card Copy', type: 'text', readOnly: true, placeholder: 'pan-scan.png' },
        { name: 'chequeLink', label: 'Cancelled Cheque', type: 'text', readOnly: true, placeholder: 'cheque-img.jpg' },
      ]
    }
  ],

  // --- RICH ORGANIZATION PROFILE ---
  'Organization Profile': [
    {
      title: 'Business Info & Billing',
      fields: [
        { name: 'orgId', label: 'Organization ID', type: 'text', readOnly: true, placeholder: 'ORG-8392' },
        { name: 'orgName', label: 'Legal Business Name', type: 'text', readOnly: true, placeholder: 'Acme Transport Ltd.' },
        { name: 'billingAddress', label: 'Billing Address', type: 'textarea', placeholder: '123 Logistics Park, Mumbai, MH 400001' },
        { name: 'paymentTerms', label: 'Payment Terms', type: 'select', options: ['Advance', 'Net 15', 'Net 30', 'Net 60'] },
        { name: 'paymentMode', label: 'Preferred Payment Mode', type: 'select', options: ['NEFT/RTGS', 'UPI', 'Cheque'] },
      ]
    },
    {
      title: 'Uploaded KYC Documents',
      fields: [
        { name: 'doc1', label: 'GST Certificate', type: 'text', readOnly: true, placeholder: 'Verified on 12-Oct-2026' },
        { name: 'doc2', label: 'PAN Card', type: 'text', readOnly: true, placeholder: 'Verified on 12-Oct-2026' },
      ]
    },
    {
      title: 'Organization Users & Drivers',
      fields: [
        { 
          name: 'users', 
          label: 'Active Users', 
          type: 'list', 
          data: [
            { id: 1, name: 'John Doe', description: 'Platform Admin' },
            { id: 2, name: 'Jane Smith', description: 'Fleet Manager' },
            { id: 3, name: 'Ravi Kumar', description: 'Driver' }
          ]
        },
      ]
    },
    {
      title: 'Operational History',
      fields: [
        { 
          name: 'history', 
          label: 'Activity Metrics', 
          type: 'metrics', 
          data: [
            { label: 'Total Trips', value: '142', change: '+12%' },
            { label: 'Active Loads', value: '3', change: 'Stable' },
            { label: 'Last Activity', value: 'Dispatch confirmed', description: '2 hrs ago' }
          ]
        },
        {
          name: 'tripList',
          label: 'Recent Trips',
          type: 'trip-history',
          data: [
            { id: 'TRP-1049', from: 'Mumbai, MH', to: 'Pune, MH', distance: '150 km', vehicle: 'MH-12-AB-1234 (LCV)', expense: '₹ 4,500', date: '18-Aug-2026' },
            { id: 'TRP-1048', from: 'Delhi, DL', to: 'Jaipur, RJ', distance: '280 km', vehicle: 'DL-01-XY-9876 (Trailer)', expense: '₹ 12,200', date: '15-Aug-2026' },
            { id: 'TRP-1047', from: 'Bangalore, KA', to: 'Chennai, TN', distance: '350 km', vehicle: 'KA-05-PQ-5555 (Container)', expense: '₹ 15,800', date: '10-Aug-2026' }
          ]
        }
      ]
    }
  ],

  // Dispatch Workflow -> Load Creation
  'Load Creation': [
    {
      title: 'Route Information',
      fields: [
        { name: 'loadId', label: 'Load ID', type: 'text', placeholder: 'Auto-generated', readOnly: true },
        { name: 'origin', label: 'Origin Address', type: 'text', placeholder: 'City, State, PIN' },
        { name: 'destination', label: 'Destination Address', type: 'text', placeholder: 'City, State, PIN' },
      ]
    },
    {
      title: 'Schedule & Requirements',
      fields: [
        { name: 'pickupDate', label: 'Pickup Date', type: 'date' },
        { name: 'deliveryDate', label: 'Delivery Date', type: 'date' },
        { name: 'weight', label: 'Total Weight (Tons)', type: 'number', placeholder: 'e.g., 20' },
        { name: 'equipmentType', label: 'Required Truck Type', type: 'select', options: ['Open', 'Container', 'Trailer', 'LCV'] },
        { name: 'specialInstructions', label: 'Special Instructions', type: 'textarea' },
      ]
    }
  ]
};

export const getFormConfig = (subModuleName) => {
  return SUB_MODULE_FORMS[subModuleName] || genericForm;
};
