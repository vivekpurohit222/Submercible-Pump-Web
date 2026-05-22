import { SubmersiblePump, Lead, UserActivity } from './types';

export const INITIAL_PUMPS: SubmersiblePump[] = [
  {
    id: 'pump-1',
    name: 'Tejas Agriculture Prime 7.5',
    category: 'borewell',
    hp: 7.5,
    phase: 'Three Phase',
    headRange: '45 - 180 m',
    flowRate: '120 - 640 LPM',
    outletSize: '2.5 inch (65mm)',
    voltage: '415V, 50Hz AC',
    applications: ['Agricultural Irrigation', 'Deep Borewell Extraction', 'Rural Water Supply Schemes'],
    stock: 24,
    price: 34500,
    imagePrompt: 'agriculture borewell pump high flow multi stage stainless steel',
    isFeatured: true
  },
  {
    id: 'pump-2',
    name: 'Jal-Doot Openwell V4-S',
    category: 'openwell',
    hp: 5.0,
    phase: 'Single Phase',
    headRange: '15 - 55 m',
    flowRate: '80 - 450 LPM',
    outletSize: '2.0 inch (50mm)',
    voltage: '220V, 50Hz AC',
    applications: ['Sump & Well Pumping', 'Drip Irrigation', 'High-Rise Residential Complexes'],
    stock: 18,
    price: 24900,
    imagePrompt: 'cast iron openwell submersible pump horizontal structure',
    isFeatured: true
  },
  {
    id: 'pump-3',
    name: 'Vajra Sewerage-Drain 100',
    category: 'drainage',
    hp: 10.0,
    phase: 'Three Phase',
    headRange: '8 - 32 m',
    flowRate: '200 - 1200 LPM',
    outletSize: '3.0 inch (80mm)',
    voltage: '415V, 50Hz AC',
    applications: ['Industrial Wastewater Treatment', 'Basement dewatering', 'Municipal Sewage Drain'],
    stock: 12,
    price: 48000,
    imagePrompt: 'industrial heavy duty drainage submersible muddy water pump',
    isFeatured: true
  },
  {
    id: 'pump-4',
    name: 'Kaveri Monoblock KM-2',
    category: 'monoblock',
    hp: 2.0,
    phase: 'Single Phase',
    headRange: '6 - 28 m',
    flowRate: '40 - 200 LPM',
    outletSize: '1.25 inch (32mm)',
    voltage: '220V, 50Hz AC',
    applications: ['Domestic Water Systems', 'Gardening & Fountains', 'Dairy Farm Washing'],
    stock: 35,
    price: 13500,
    imagePrompt: 'domestic water lifting monoblock pump compact design',
    isFeatured: false
  },
  {
    id: 'pump-5',
    name: 'Tejas Industrial Max 15',
    category: 'borewell',
    hp: 15.0,
    phase: 'Three Phase',
    headRange: '80 - 260 m',
    flowRate: '150 - 850 LPM',
    outletSize: '3.0 inch (80mm)',
    voltage: '415V, 50Hz AC',
    applications: ['Mining operations', 'Industrial boilers feeding', 'Commercial complex water distribution'],
    stock: 8,
    price: 62500,
    imagePrompt: 'heavy duty multistage stainless steel borewell submersible pump',
    isFeatured: false
  },
  {
    id: 'pump-6',
    name: 'Neer-Shakti Openwell V6',
    category: 'openwell',
    hp: 7.5,
    phase: 'Three Phase',
    headRange: '20 - 75 m',
    flowRate: '100 - 550 LPM',
    outletSize: '2.5 inch (65mm)',
    voltage: '415V, 50Hz AC',
    applications: ['Canal irrigation lifting', 'Industrial plant cooling loops', 'Sprinkler layouts'],
    stock: 15,
    price: 31200,
    imagePrompt: 'commercial heavy iron vertical openwell pump water',
    isFeatured: false
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    date: '2026-05-20T09:15:00Z',
    name: 'Rajesh Patel',
    email: 'rajesh.patel@kisanagro.com',
    phone: '+91 98250 12345',
    company: 'Kisan Agro Enterprises',
    location: 'Gujarat',
    pumpId: 'pump-1',
    pumpName: 'Tejas Agriculture Prime 7.5',
    message: 'We require 12 units of 7.5 HP borewell pumps for our sugar plantation expansion in Mehsana district. Please share bulk dealership pricing and delivery timeline.',
    status: 'New',
    value: 414000
  },
  {
    id: 'lead-2',
    date: '2026-05-21T14:30:00Z',
    name: 'Senthil Kumar',
    email: 'senthil@coimbatorefoundry.in',
    phone: '+91 94431 87654',
    company: 'Coimbatore Alloys Ltd',
    location: 'Tamil Nadu',
    pumpId: 'pump-3',
    pumpName: 'Vajra Sewerage-Drain 100',
    message: 'Looking for a heavy duty drainage pump for hot wastewater dewatering with chemical resistance. We need it commissioned by next week.',
    status: 'Contacted',
    value: 96000
  },
  {
    id: 'lead-3',
    date: '2026-05-18T11:00:00Z',
    name: 'Anil Deshmukh',
    email: 'deshmukh.builders@gmail.com',
    phone: '+91 88888 54321',
    company: 'Deshmukh Infrastructure',
    location: 'Maharashtra',
    pumpId: 'pump-2',
    pumpName: 'Jal-Doot Openwell V4-S',
    message: 'Interested in buying 4 openwell pumps for dual-sump layouts in our upcoming residential project in Pune. Please share warranty details.',
    status: 'Closed',
    value: 99600
  },
  {
    id: 'lead-4',
    date: '2026-05-19T16:45:00Z',
    name: 'Sanjeev Khanna',
    email: 'sanjeev.k@khannatextiles.com',
    phone: '+91 98112 00456',
    company: 'Khanna Textiles Ltd',
    location: 'Punjab',
    pumpId: 'pump-5',
    pumpName: 'Tejas Industrial Max 15',
    message: 'We requested quotation for high head borewell pumps but our borewell diameter is only 6 inches. Need to confirm if your 15HP variant matches.',
    status: 'Rejected',
    value: 62500
  }
];

export const INITIAL_ACTIVITIES: UserActivity[] = [
  {
    id: 'act-1',
    timestamp: '2026-05-22T04:20:00Z',
    type: 'web_visit',
    detail: 'Industrial buyer from Surat, Gujarat browsed Tejas Agriculture Prime 7.5 specs'
  },
  {
    id: 'act-2',
    timestamp: '2026-05-22T04:35:00Z',
    type: 'chat_started',
    detail: 'Chat session initiated with prompt: "Do you have 3-phase openwell pumps?"'
  },
  {
    id: 'act-3',
    timestamp: '2026-05-22T05:00:00Z',
    type: 'inquiry_submitted',
    detail: 'New bulk lead registered by Rajesh Patel (Kisan Agro Enterprises)'
  },
  {
    id: 'act-4',
    timestamp: '2026-05-22T05:10:00Z',
    type: 'admin_action',
    detail: 'Stock updated for Jal-Doot Openwell V4-S from 15 to 18 units by administrator'
  }
];
