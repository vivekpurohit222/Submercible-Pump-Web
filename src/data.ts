import { SubmersiblePump, Lead, UserActivity } from './types';

export const INITIAL_PUMPS: SubmersiblePump[] = [
  {
    id: 'kp4-bore-50',
    name: 'Kirloskar KP4 Jalraaj 4-Inch',
    category: 'borewell',
    hp: 5.0,
    phase: 'Three Phase',
    headRange: '45 - 180 m',
    flowRate: '80 - 320 LPM',
    outletSize: '2.0 inch (50mm)',
    voltage: '415V',
    applications: ['Agricultural Irrigation', 'Industrial Water Supply', 'High-rise Apartments'],
    stock: 24,
    price: 28500,
    imagePrompt: 'A robust stainless steel 4-inch borewell submersible pump with visible multi-stage impellers, clean metallic finish, isolated white background.',
    isFeatured: true
  },
  {
    id: 'tex-open-30',
    name: 'Texmo Taro Openwell TO4',
    category: 'openwell',
    hp: 3.0,
    phase: 'Three Phase',
    headRange: '15 - 45 m',
    flowRate: '150 - 600 LPM',
    outletSize: '2.5 inch (65mm)',
    voltage: '415V',
    applications: ['Open Well Farming', 'Sump Tank Lifting', 'Community Water Schemes'],
    stock: 18,
    price: 22400,
    imagePrompt: 'A cast iron blue openwell submersible pump with a sturdy handle and wide base, heavy-duty build, clean studio lighting.',
    isFeatured: true
  },
  {
    id: 'cr-drain-20',
    name: 'CRI Mudmax Drainage D-200',
    category: 'drainage',
    hp: 2.0,
    phase: 'Single Phase',
    headRange: '8 - 22 m',
    flowRate: '200 - 800 LPM',
    outletSize: '3.0 inch (80mm)',
    voltage: '220V',
    applications: ['Sewage Dewatering', 'Construction Site Slurry', 'Basement Flood Control'],
    stock: 12,
    price: 19800,
    imagePrompt: 'A rugged dark green dewatering submersible pump with a built-in float switch and yellow power cord, high durability construction.',
    isFeatured: false
  },
  {
    id: 'kds-mono-15',
    name: 'Kirloskar KDS-115 Monoblock',
    category: 'monoblock',
    hp: 1.5,
    phase: 'Single Phase',
    headRange: '6 - 28 m',
    flowRate: '120 - 450 LPM',
    outletSize: '1.5 inch (38mm)',
    voltage: '220V',
    applications: ['Domestic Overhead Tanks', 'Gardening and Sprinklers', 'Car Washing Stations'],
    stock: 35,
    price: 14500,
    imagePrompt: 'A compact green monoblock submersible pump, horizontally aligned, with premium brass terminal covers and clean industrial design.',
    isFeatured: true
  },
  {
    id: 'kp6-bore-75',
    name: 'Kirloskar KP6 Jaldhara 6-Inch',
    category: 'borewell',
    hp: 7.5,
    phase: 'Three Phase',
    headRange: '60 - 240 m',
    flowRate: '100 - 500 LPM',
    outletSize: '2.5 inch (65mm)',
    voltage: '415V',
    applications: ['Deep Agricultural Borewells', 'Heavy Process Industries', 'Municipal Water Supply'],
    stock: 15,
    price: 42000,
    imagePrompt: 'A long, heavy-duty stainless steel 6-inch submersible borewell pump casing, industrial-grade engineering, highly polished steel surface.',
    isFeatured: false
  },
  {
    id: 'tex-open-50',
    name: 'Texmo Taro Super-flow Openwell',
    category: 'openwell',
    hp: 5.0,
    phase: 'Three Phase',
    headRange: '20 - 65 m',
    flowRate: '200 - 800 LPM',
    outletSize: '3.0 inch (80mm)',
    voltage: '415V',
    applications: ['Canal Water Lifting', 'Micro & Drip Irrigation', 'Large Agricultural Estates'],
    stock: 9,
    price: 31200,
    imagePrompt: 'A high-performance blue openwell pump with a protective bronze mesh intake screen, robust heavy-duty motor housing.',
    isFeatured: false
  },
  {
    id: 'cr-bore-30',
    name: 'CRI Silver Line 4-Inch CS4',
    category: 'borewell',
    hp: 3.0,
    phase: 'Single Phase',
    headRange: '30 - 110 m',
    flowRate: '50 - 250 LPM',
    outletSize: '2.0 inch (50mm)',
    voltage: '220V',
    applications: ['Residential Complexes', 'Farmhouses', 'Greenhouse Sprinklers'],
    stock: 22,
    price: 24700,
    imagePrompt: 'A slender silver-finish multi-stage submersible pump for 4-inch agricultural or residential bores, clean modern product shot.',
    isFeatured: true
  },
  {
    id: 'wp-drain-50',
    name: 'Wilo Drain-Slurry Heavy S50',
    category: 'drainage',
    hp: 5.0,
    phase: 'Three Phase',
    headRange: '10 - 32 m',
    flowRate: '300 - 1200 LPM',
    outletSize: '4.0 inch (100mm)',
    voltage: '415V',
    applications: ['Paper & Chemical Refineries', 'Metro Tunnel Construction', 'City Stormwater Management'],
    stock: 6,
    price: 58000,
    imagePrompt: 'A highly industrial black cast-iron heavy slurry dewatering submersible pump with dynamic impeller design.',
    isFeatured: true
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    date: '2026-05-20T10:14:00Z',
    name: 'Ramesh Patel',
    email: 'ramesh.patel@agrifarm.in',
    phone: '+91 98450 12345',
    company: 'Patel Agro Farms',
    location: 'Gujarat',
    pumpId: 'kp6-bore-75',
    pumpName: 'Kirloskar KP6 Jaldhara 6-Inch (7.5 HP)',
    message: 'Need 3 units for deep borewell installation in our Rajkot fields. Please provide your best quote including shipping.',
    status: 'New',
    value: 126000
  },
  {
    id: 'lead-2',
    date: '2026-05-21T08:30:00Z',
    name: 'Meenakshi Sundaram',
    email: 'm.sundaram@chennaibuilders.co.in',
    phone: '+91 94440 98765',
    company: 'Sundaram Housing & Infrastructure',
    location: 'Tamil Nadu',
    pumpId: 'kp4-bore-50',
    pumpName: 'Kirloskar KP4 Jalraaj 4-Inch (5.0 HP)',
    message: 'Looking for overhead lift pumps for a newly constructed 12-story high-rise project. Need the dual-stage performance certificate.',
    status: 'Contacted',
    value: 57000
  },
  {
    id: 'lead-3',
    date: '2026-05-21T14:45:00Z',
    name: 'Sanjeev Deshmukh',
    email: 'sanjeev@deshmukhsugars.com',
    phone: '+91 88882 11223',
    company: 'Deshmukh Sugar Mills Ltd',
    location: 'Maharashtra',
    pumpId: 'tex-open-50',
    pumpName: 'Texmo Taro Super-flow Openwell (5.0 HP)',
    message: 'We are expanding the river-water lifting system for mill sugarcane cooling lines. Need 4 pumps urgently. Immediate dispatch requested.',
    status: 'Closed',
    value: 124800
  },
  {
    id: 'lead-4',
    date: '2026-05-21T17:20:00Z',
    name: 'Arvind Kumar',
    email: 'arvind.k@biharinfrastructure.org',
    phone: '+91 76543 45678',
    company: 'Bihar Water Board Liaison',
    location: 'Bihar',
    pumpId: 'wp-drain-50',
    pumpName: 'Wilo Drain-Slurry Heavy S50 (5.0 HP)',
    message: 'Tender specification inquiry for municipal flood drainage system. Need specifications certified by structural engineer.',
    status: 'New',
    value: 348000
  },
  {
    id: 'lead-5',
    date: '2026-05-19T09:00:00Z',
    name: 'Gurnam Singh',
    email: 'gurnamsingh@punjabtuber.com',
    phone: '+91 91122 33445',
    company: 'Singh Tubewell Tube Corp',
    location: 'Punjab',
    pumpId: 'cr-bore-30',
    pumpName: 'CRI Silver Line 4-Inch CS4 (3.0 HP)',
    message: 'Distributorship pricing request for Moga region. We sell around 15 borewell pumps per month.',
    status: 'Contacted',
    value: 148200
  }
];

export const INITIAL_ACTIVITIES: UserActivity[] = [
  {
    id: 'act-1',
    timestamp: '2026-05-21T18:00:00Z',
    type: 'web_visit',
    detail: 'Visitor from Pune, Maharashtra viewed Kirloskar KP4 Jalraaj 4-Inch.'
  },
  {
    id: 'act-2',
    timestamp: '2026-05-21T21:12:00Z',
    type: 'web_visit',
    detail: 'Visitor from Jalandhar, Punjab searched for "heavy duty agricultural pump".'
  },
  {
    id: 'act-3',
    timestamp: '2026-05-22T02:30:00Z',
    type: 'inquiry_submitted',
    detail: 'New inquiry submitted by Ramesh Patel (Patel Agro Farms).'
  },
  {
    id: 'act-4',
    timestamp: '2026-05-22T04:15:00Z',
    type: 'admin_action',
    detail: 'Admin updated stock of Wilo Drain-Slurry Heavy S50 from 5 to 6.'
  },
  {
    id: 'act-5',
    timestamp: '2026-05-22T05:00:00Z',
    type: 'chat_started',
    detail: 'Live chat inquiry from a contractor in Hyderabad regarding 3 Phase power ratings.'
  }
];

// LocalStorage helpers
export const getPumps = (): SubmersiblePump[] => {
  const data = localStorage.getItem('pumps_catalog');
  if (!data) {
    localStorage.setItem('pumps_catalog', JSON.stringify(INITIAL_PUMPS));
    return INITIAL_PUMPS;
  }
  return JSON.parse(data);
};

export const savePumps = (pumps: SubmersiblePump[]) => {
  localStorage.setItem('pumps_catalog', JSON.stringify(pumps));
};

export const getLeads = (): Lead[] => {
  const data = localStorage.getItem('leads_tracker');
  if (!data) {
    localStorage.setItem('leads_tracker', JSON.stringify(INITIAL_LEADS));
    return INITIAL_LEADS;
  }
  return JSON.parse(data);
};

export const saveLeads = (leads: Lead[]) => {
  localStorage.setItem('leads_tracker', JSON.stringify(leads));
};

export const getActivities = (): UserActivity[] => {
  const data = localStorage.getItem('user_activities');
  if (!data) {
    localStorage.setItem('user_activities', JSON.stringify(INITIAL_ACTIVITIES));
    return INITIAL_ACTIVITIES;
  }
  return JSON.parse(data);
};

export const saveActivities = (activities: UserActivity[]) => {
  localStorage.setItem('user_activities', JSON.stringify(activities));
};

export const logActivity = (type: UserActivity['type'], detail: string) => {
  const list = getActivities();
  const newAct: UserActivity = {
    id: 'act-' + Date.now(),
    timestamp: new Date().toISOString(),
    type,
    detail
  };
  saveActivities([newAct, ...list].slice(0, 50)); // limit to 50 logs
};

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu & Kashmir'
];
