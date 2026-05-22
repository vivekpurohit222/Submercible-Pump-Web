export interface SubmersiblePump {
  id: string;
  name: string;
  category: 'borewell' | 'openwell' | 'drainage' | 'monoblock';
  hp: number; // Horsepower, e.g. 5, 7.5, 10
  phase: 'Single Phase' | 'Three Phase';
  headRange: string; // m (meters), e.g. "30 - 120 m"
  flowRate: string; // LPM (litres per minute), e.g. "50 - 450 LPM"
  outletSize: string; // Inches/mm, e.g. "2.5 inch (65mm)"
  voltage: string; // e.g. "415V" or "220V"
  applications: string[];
  stock: number;
  price: number; // in INR, e.g. 18500
  imagePrompt: string; // description for visual representation
  isFeatured: boolean;
}

export type LeadStatus = 'New' | 'Contacted' | 'Closed' | 'Rejected';

export interface Lead {
  id: string;
  date: string; // ISO string
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string; // State or City, e.g. "Gujarat", "Maharashtra"
  pumpId: string;
  pumpName: string;
  message: string;
  status: LeadStatus;
  value: number; // estimated contract value in INR
}

export interface UserActivity {
  id: string;
  timestamp: string; // ISO string
  type: 'web_visit' | 'inquiry_submitted' | 'chat_started' | 'admin_action' | 'export_report';
  detail: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
