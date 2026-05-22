import React, { useState, useEffect, useMemo } from 'react';
import { 
  Droplets, 
  Search, 
  ChevronRight, 
  ChevronLeft,
  MessageSquare, 
  X, 
  Send, 
  FileText, 
  Settings, 
  BarChart3, 
  Database, 
  Users, 
  Download, 
  Plus, 
  Edit2, 
  Trash2, 
  Award, 
  ShieldCheck, 
  Activity, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Menu, 
  UserCheck, 
  AlertCircle,
  HelpCircle,
  Info,
  TrendingUp,
  Cpu,
  Waves,
  RefreshCw,
  Check,
  Sliders,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { SubmersiblePump, Lead, UserActivity, Message, LeadStatus } from './types';
import { INITIAL_PUMPS, INITIAL_LEADS, INITIAL_ACTIVITIES } from './pumpsData';

export interface HeroSlide {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  layout: 'left' | 'center' | 'right';
  ctaText: string;
}

export default function App() {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'about' | 'contact' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [pinError, setPinError] = useState('');

  // Hero Slider Customizable State
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([
    {
      id: 1,
      badge: 'ISI MARKED & ISO 9001 CERTIFIED',
      title: "Premium Submersible Pumps Built for Indian Industrial Strength",
      subtitle: "Standard Watertech engineered alloys excel in complex water tables, delivering unmatched reliability under wide voltage variations throughout Gujarat, Maharashtra, Punjab, and Andhra Pradesh for multi-stage borewells.",
      imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",
      layout: 'left',
      ctaText: "Explore Technical Catalog"
    },
    {
      id: 2,
      badge: 'INDIAN AGRI-ENGINEERING CHAMPION',
      title: "Empowering Progressive Indian Farming & Deep Borewells",
      subtitle: "Engineered V4/V6 dynamic impellers custom-calibrated for high silt resistance, boosting agricultural discharge efficiency while slashing grid electricity consumption by 28%.",
      imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200",
      layout: 'center',
      ctaText: "Calculate Matched Pump HP"
    },
    {
      id: 3,
      badge: 'HEAVY CORPORATE SOLID MUNICIPAL WASTE',
      title: "Industrial Drainage & Submerged Sewage Systems",
      subtitle: "High durability Vajra centrifugal series built with precision German steel layout cutters to pulverize hard silt, clay, and municipal stones seamlessly in hostile deep sumps.",
      imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200",
      layout: 'right',
      ctaText: "View Slurry Catalog"
    }
  ]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  // Advanced Interactive Features State
  const [comparePumpIds, setComparePumpIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);
  
  // Hydraulic HP Sizer state
  const [sizerBorewellSize, setSizerBorewellSize] = useState<string>('6');
  const [sizerTotalDepth, setSizerTotalDepth] = useState<number>(120);
  const [sizerWaterTable, setSizerWaterTable] = useState<number>(80);
  const [sizerOutletSize, setSizerOutletSize] = useState<string>('2.0');
  const [sizerFlowRate, setSizerFlowRate] = useState<string>('medium');
  const [sizerResult, setSizerResult] = useState<{
    dynamicHead: number;
    requiredHp: number;
    recommendedModel: string;
    modelId: string;
  } | null>(null);

  // Anti-Counterfeit Verification checker
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [verificationStatus, setVerificationStatus] = useState<{
    searched: boolean;
    valid: boolean;
    model?: string;
    location?: string;
    date?: string;
    serial?: string;
  } | null>(null);

  // Regional Distribution & Taxes finder
  const [selectedRegionState, setSelectedRegionState] = useState<string>('Gujarat');

  // Core Persistent State
  const [pumps, setPumps] = useState<SubmersiblePump[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activities, setActivities] = useState<UserActivity[]>([]);

  // Catalog Filters & Search
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPumpForInquiry, setSelectedPumpForInquiry] = useState<string | null>(null);
  const [selectedPumpForSpecs, setSelectedPumpForSpecs] = useState<SubmersiblePump | null>(null);

  // Inquiry Form State
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: 'Gujarat',
    pumpId: '',
    message: ''
  });
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // Live Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'Namaste! Standard Watertech Assistant here. Looking for a high-efficiency submersible pump for agriculture, industrial, or domestic use in India? I can recommend models based on your borewell depth or HP requirements!',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [hasNewChatNotification, setHasNewChatNotification] = useState(true);

  // Admin Dashboard Management State
  const [adminTab, setAdminTab] = useState<'analytics' | 'inventory' | 'leads' | 'logs' | 'hero'>('analytics');
  const [editingPump, setEditingPump] = useState<Partial<SubmersiblePump> | null>(null);
  const [isPumpModalOpen, setIsPumpModalOpen] = useState(false);

  // Notification Banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Navigation route alignment URL watcher support
  useEffect(() => {
    const handleUrlRouteSync = () => {
      const isPathAdmin = window.location.pathname === '/admin' || window.location.pathname === '/admin/';
      const isHashAdmin = window.location.hash === '#admin';
      if (isPathAdmin || isHashAdmin) {
        setActiveTab('admin');
      }
    };

    handleUrlRouteSync();
    window.addEventListener('popstate', handleUrlRouteSync);
    window.addEventListener('hashchange', handleUrlRouteSync);
    return () => {
      window.removeEventListener('popstate', handleUrlRouteSync);
      window.removeEventListener('hashchange', handleUrlRouteSync);
    };
  }, []);

  const navigateTo = (tab: 'home' | 'catalog' | 'about' | 'contact' | 'admin') => {
    setActiveTab(tab);
    if (tab === 'admin') {
      window.history.pushState({}, '', '/admin');
    } else {
      if (window.location.pathname === '/admin' || window.location.pathname === '/admin/') {
        window.history.pushState({}, '', '/');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  // Sizer calculations live reactive side effect
  useEffect(() => {
    const depth = Number(sizerTotalDepth);
    const waterTable = Number(sizerWaterTable);
    const safetyWaterTable = Math.min(waterTable, depth);
    const pipesFrictionLoss = depth * 0.10;
    const tdh = Math.round(safetyWaterTable + pipesFrictionLoss);
    
    let flowLpm = 350;
    if (sizerFlowRate === 'low') flowLpm = 150;
    if (sizerFlowRate === 'high') flowLpm = 650;

    const calculatedHp = parseFloat(((flowLpm * tdh) / (4500 * 0.55)).toFixed(1));
    
    let suggestedModel = 'Tejas V4 3.0 HP';
    let suggestedId = '';
    
    if (pumps.length > 0) {
      const sortedMatches = [...pumps].sort((a, b) => Math.abs(a.hp - calculatedHp) - Math.abs(b.hp - calculatedHp));
      suggestedModel = sortedMatches[0].name;
      suggestedId = sortedMatches[0].id;
    }

    setSizerResult({
      dynamicHead: tdh,
      requiredHp: calculatedHp,
      recommendedModel: suggestedModel,
      modelId: suggestedId
    });
  }, [sizerBorewellSize, sizerTotalDepth, sizerWaterTable, sizerOutletSize, sizerFlowRate, pumps]);

  // Initialize data from localStorage
  useEffect(() => {
    const savedPumps = localStorage.getItem('isp_pumps');
    const savedLeads = localStorage.getItem('isp_leads');
    const savedActivities = localStorage.getItem('isp_activities');
    const savedSlides = localStorage.getItem('isp_hero_slides');

    if (savedPumps) {
      setPumps(JSON.parse(savedPumps));
    } else {
      setPumps(INITIAL_PUMPS);
      localStorage.setItem('isp_pumps', JSON.stringify(INITIAL_PUMPS));
    }

    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    } else {
      setLeads(INITIAL_LEADS);
      localStorage.setItem('isp_leads', JSON.stringify(INITIAL_LEADS));
    }

    if (savedActivities) {
      setActivities(JSON.parse(savedActivities));
    } else {
      setActivities(INITIAL_ACTIVITIES);
      localStorage.setItem('isp_activities', JSON.stringify(INITIAL_ACTIVITIES));
    }

    if (savedSlides) {
      try {
        setHeroSlides(JSON.parse(savedSlides));
      } catch (e) {
        console.error(e);
      }
    }

    // Capture standard web visit
    logActivity('web_visit', 'New user visited the India Submersible Pumps portal');
  }, []);

  const saveToLocalStorage = (type: 'pumps' | 'leads' | 'activities', data: any) => {
    localStorage.setItem(`isp_${type}`, JSON.stringify(data));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const logActivity = (type: UserActivity['type'], detail: string) => {
    const newActivity: UserActivity = {
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      timestamp: new Date().toISOString(),
      type,
      detail
    };
    setActivities(prev => {
      const updated = [newActivity, ...prev];
      saveToLocalStorage('activities', updated);
      return updated;
    });
  };

  // Inquiry Submission Handler
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.email || !inquiryForm.phone) {
      alert('Please fill out all required fields.');
      return;
    }

    const matchedPump = pumps.find(p => p.id === inquiryForm.pumpId);
    const pumpName = matchedPump ? matchedPump.name : 'General Inquiry';
    const estimatedValue = matchedPump ? matchedPump.price : 25000;

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      date: new Date().toISOString(),
      name: inquiryForm.name,
      email: inquiryForm.email,
      phone: inquiryForm.phone,
      company: inquiryForm.company || 'Individual Farmer/Buyer',
      location: inquiryForm.location,
      pumpId: inquiryForm.pumpId || 'general',
      pumpName,
      message: inquiryForm.message || 'Interested in details and latest quotation.',
      status: 'New',
      value: estimatedValue
    };

    const updatedLeads = [newLead, ...leads];
    setLeads(updatedLeads);
    saveToLocalStorage('leads', updatedLeads);

    logActivity('inquiry_submitted', `Inquiry sent by ${newLead.name} for ${newLead.pumpName} (${newLead.location})`);
    setInquirySubmitted(true);
    showToast(`Inquiry registered successfully! Lead value: ₹${estimatedValue.toLocaleString('en-IN')}`);

    // Reset Form
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        location: 'Gujarat',
        pumpId: '',
        message: ''
      });
      setSelectedPumpForInquiry(null);
    }, 3000);
  };

  // Direct Inquire from Catalog
  const handleInquireForPump = (pump: SubmersiblePump) => {
    setSelectedPumpForInquiry(pump.id);
    setInquiryForm(prev => ({
      ...prev,
      pumpId: pump.id,
      message: `I am interested in acquiring technical literature and wholesale price for ${pump.name} (${pump.hp} HP). Please contact me.`
    }));
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Chat Widget interaction with smart response simulating AI & converting to leads
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: Message = {
      role: 'user',
      content: chatInput,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    };

    const currentMessages = [...chatMessages, userMsg];
    setChatMessages(currentMessages);
    const textToAnalyze = chatInput.toLowerCase();
    setChatInput('');

    // Set interactive delay for bot smart reply
    setTimeout(() => {
      let replyContent = '';
      if (textToAnalyze.includes('price') || textToAnalyze.includes('rate') || textToAnalyze.includes('cost')) {
        replyContent = `Pump prices range from ₹13,500 for domestic 2HP variants up to ₹62,500 for our 15HP heavy industrial borewell pumps. What HP or power rating do you need?`;
      } else if (textToAnalyze.includes('agriculture') || textToAnalyze.includes('farm') || textToAnalyze.includes('crop') || textToAnalyze.includes('borewell')) {
        replyContent = `For sub-surface irrigation and deep borewells, we highly recommend our "Tejas Agriculture Prime 7.5 HP" or "Tejas Industrial Max 15" series. They are designed with multi-stage stainless steel impellers for sand tolerance.`;
      } else if (textToAnalyze.includes('warranty') || textToAnalyze.includes('guarantee')) {
        replyContent = `All standard pumps come with a 15-month dynamic warranty on motor winding burnout and design errors. We have 45+ service stations spanning Maharashtra, Gujarat, Tamil Nadu, and UP!`;
      } else if (textToAnalyze.includes('openwell') || textToAnalyze.includes('sump')) {
        replyContent = `Our horizontal "Jal-Doot Openwell V4-S" (5 HP) is perfect for irrigation tanks with no suction pipe issues. It works submerged to provide outstanding flow.`;
      } else if (/\+?91\s?\d{10}/.test(textToAnalyze) || textToAnalyze.includes('@') || textToAnalyze.includes('contact') || textToAnalyze.includes('phone') || textToAnalyze.includes('email')) {
        // Auto captured lead!
        replyContent = `Excellent! I have recorded your details and auto-shared them with our regional industrial sales specialist. They will ring you within 30 minutes with a bespoke quotation!`;
        // Silently add a fresh lead
        const capturedLead: Lead = {
          id: `lead-chat-${Date.now()}`,
          date: new Date().toISOString(),
          name: 'Chat Lead Visitor',
          email: textToAnalyze.includes('@') ? (textToAnalyze.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/)?.[0] || 'chat@visitor.in') : 'chat@visitor.in',
          phone: textToAnalyze.match(/[789]\d{9}/)?.[0] || '+91 99999 99999',
          company: 'Discovered via Live Chat',
          location: 'Online Chat Spec',
          pumpId: 'general',
          pumpName: 'AI Chat Consultation',
          message: `Visitor left contact info in live chat: "${textToAnalyze}"`,
          status: 'New',
          value: 28000
        };
        setLeads(prevLeads => {
          const updated = [capturedLead, ...prevLeads];
          saveToLocalStorage('leads', updated);
          return updated;
        });
        logActivity('inquiry_submitted', `Lead captured automatically from Live Chat consultation`);
      } else {
        replyContent = `Thank you! Standard Watertech delivers ISI-marked high-efficiency submersible pumps across India. To get a direct wholesale quote instantly, please type your Phone Number, Email, or State!`;
      }

      setChatMessages(prev => [...prev, {
        role: 'model',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      }]);

    }, 850);
  };

  // CSV Report Generator
  const handleExportCSV = (type: 'leads' | 'logs') => {
    let csvContent = '';
    let filename = '';

    if (type === 'leads') {
      csvContent = 'ID,Date,Name,Email,Phone,Company,Location,Pump,Status,Estimated Value (INR)\n';
      leads.forEach(l => {
        csvContent += `${l.id},"${l.date.split('T')[0]}","${l.name}","${l.email}","${l.phone}","${l.company}","${l.location}","${l.pumpName}","${l.status}",${l.value}\n`;
      });
      filename = `India_Submersibles_Leads_Report_${new Date().toISOString().split('T')[0]}.csv`;
    } else {
      csvContent = 'ID,Timestamp,Activity Type,DetailDescription\n';
      activities.forEach(a => {
        csvContent += `${a.id},"${a.timestamp}","${a.type}","${a.detail.replace(/"/g, '""')}"\n`;
      });
      filename = `India_Submersibles_System_Activity_${new Date().toISOString().split('T')[0]}.csv`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    logActivity('export_report', `Administrator exported a formatted ${type.toUpperCase()} report in CSV format`);
    showToast(`Downloaded CSV successfully: ${filename}`);
  };

  // Dynamic filter lists
  const filteredPumps = useMemo(() => {
    return pumps.filter(pump => {
      const matchCategory = selectedCategory === 'all' || pump.category === selectedCategory;
      const matchPhase = selectedPhase === 'all' || pump.phase === selectedPhase;
      const matchSearch = searchQuery === '' || 
        pump.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pump.applications.some(app => app.toLowerCase().includes(searchQuery.toLowerCase())) ||
        pump.outletSize.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchPhase && matchSearch;
    });
  }, [pumps, selectedCategory, selectedPhase, searchQuery]);

  // Lead status updater
  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, status } : l);
    setLeads(updated);
    saveToLocalStorage('leads', updated);
    logActivity('admin_action', `Lead ID ${leadId} status updated to [${status}] by administrator`);
    showToast(`Lead status updated to ${status}`);
  };

  // Secure Admin Login check
  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === 'admin123') {
      setIsAdminAuthenticated(true);
      setPinError('');
      logActivity('admin_action', 'Administrator securely logged into the analytics console');
      showToast('Access granted. Secure console activated.');
    } else {
      setPinError('Invalid security PIN code. Please use admin123 for authorized evaluation.');
      logActivity('admin_action', 'Failed administrative login attempt occurred');
    }
  };

  const handleAdminSignout = () => {
    setIsAdminAuthenticated(false);
    setAdminPin('');
    showToast('Secure session closed.');
  };

  // CRUD actions for Pump Inventory
  const handleSavePump = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPump?.name || !editingPump?.price || !editingPump?.hp) {
      alert('Please compile name, price and HP specification.');
      return;
    }

    if (editingPump.id) {
      // Edit mode
      const updated = pumps.map(p => p.id === editingPump.id ? (editingPump as SubmersiblePump) : p);
      setPumps(updated);
      saveToLocalStorage('pumps', updated);
      logActivity('admin_action', `Inventory modified: ${editingPump.name} details edited`);
      showToast(`Updated product parameters: ${editingPump.name}`);
    } else {
      // Add mode
      const newId = `pump-${Date.now()}`;
      const newPump: SubmersiblePump = {
        id: newId,
        name: editingPump.name || 'New Submersible Pump',
        category: editingPump.category || 'borewell',
        hp: editingPump.hp || 5,
        phase: editingPump.phase || 'Three Phase',
        headRange: editingPump.headRange || '30 - 100 m',
        flowRate: editingPump.flowRate || '100 - 500 LPM',
        outletSize: editingPump.outletSize || '2 inch',
        voltage: editingPump.voltage || '415V',
        applications: editingPump.applications || ['Irrigation', 'Water Lifting'],
        stock: editingPump.stock || 10,
        price: editingPump.price || 25000,
        imagePrompt: editingPump.imagePrompt || 'submersible steel pump unit',
        isFeatured: editingPump.isFeatured || false
      };
      const updated = [...pumps, newPump];
      setPumps(updated);
      saveToLocalStorage('pumps', updated);
      logActivity('admin_action', `New inventory added: ${newPump.name}`);
      showToast(`Added product to catalog: ${newPump.name}`);
    }
    setIsPumpModalOpen(false);
    setEditingPump(null);
  };

  const handleDeletePump = (pumpId: string, name: string) => {
    if (confirm(`Do you wish to permanently remove ${name} from products?`)) {
      const updated = pumps.filter(p => p.id !== pumpId);
      setPumps(updated);
      saveToLocalStorage('pumps', updated);
      logActivity('admin_action', `Inventory deleted: Removed ${name}`);
      showToast(`Removed from database: ${name}`);
    }
  };

  // Analytics helper fields
  const totalRevenuePotential = leads
    .filter(l => l.status === 'Closed')
    .reduce((prev, curr) => prev + curr.value, 0);

  const pipelineValue = leads
    .filter(l => l.status === 'New' || l.status === 'Contacted')
    .reduce((prev, curr) => prev + curr.value, 0);

  const conversionPercentage = useMemo(() => {
    if (leads.length === 0) return 0;
    const closed = leads.filter(l => l.status === 'Closed').length;
    return Math.round((closed / leads.length) * 100);
  }, [leads]);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1E252B] font-sans antialiased selection:bg-[#2563EB] selection:text-white flex flex-col justify-between">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 left-6 z-50 bg-[#1E252B] text-white py-3 px-5 rounded-lg shadow-2xl flex items-center space-x-3 border border-slate-700 animate-bounce">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Primary Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAEAE5] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Branding Logo */}
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              id="top-brand"
              onClick={() => { navigateTo('home'); }}
            >
              <div className="bg-[#1A365D] text-white p-2.5 rounded-lg">
                <Waves className="h-6 w-6 text-cyan-400 stroke-[2.5]" />
              </div>
              <div>
                <div className="text-lg font-bold tracking-tight text-[#111827]">STANDARD WATERTECH</div>
                <div className="text-[10px] tracking-widest text-[#6B7280] font-semibold uppercase leading-none">India's Premia Pump Alloys</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1" id="desktop-nav">
              <button 
                id="nav-home"
                onClick={() => navigateTo('home')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'home' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'}`}
              >
                Home
              </button>
              <button 
                id="nav-catalog"
                onClick={() => navigateTo('catalog')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'catalog' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'}`}
              >
                Product Catalog
              </button>
              <button 
                id="nav-about"
                onClick={() => navigateTo('about')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'about' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'}`}
              >
                About Us
              </button>
              <button 
                id="nav-contact"
                onClick={() => navigateTo('contact')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'contact' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'}`}
              >
                Inquire Form
              </button>
            </nav>

            {/* Mobile Actions Drawer trigger */}
            <div className="flex md:hidden items-center space-x-2">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md hover:bg-gray-100 text-[#4B5563]"
                id="mobile-open-btn"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-white border-b border-[#EAEAE5]" id="mobile-nav-panel">
            <button 
              id="m-nav-home"
              onClick={() => { navigateTo('home'); }}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium ${activeTab === 'home' ? 'bg-[#1A365D] text-white' : 'text-[#4B5563] hover:bg-gray-100'}`}
            >
              Home
            </button>
            <button 
              id="m-nav-catalog"
              onClick={() => { navigateTo('catalog'); }}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium ${activeTab === 'catalog' ? 'bg-[#1A365D] text-white' : 'text-[#4B5563] hover:bg-gray-100'}`}
            >
              Product Catalog
            </button>
            <button 
              id="m-nav-about"
              onClick={() => { navigateTo('about'); }}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium ${activeTab === 'about' ? 'bg-[#1A365D] text-white' : 'text-[#4B5563] hover:bg-gray-100'}`}
            >
              About Us
            </button>
            <button 
              id="m-nav-contact"
              onClick={() => { navigateTo('contact'); }}
              className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium ${activeTab === 'contact' ? 'bg-[#1A365D] text-white' : 'text-[#4B5563] hover:bg-gray-100'}`}
            >
              Inquire Form
            </button>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-grow">
        
        {/* ==================== HOME PAGE VIEW ==================== */}
        {activeTab === 'home' && (
          <div id="home-view" className="animate-fadeIn">
                   {/* HERO SLIDER (SIMPLIFIED TO IMAGE-SHOWCASE WITH INQUIRY ACTION) */}
            <section className="relative text-white overflow-hidden bg-[#0B1528]" id="home-hero-slider">
              
              {/* Dynamic Immersive Slide Render wrapper */}
              <div className="relative h-[520px] sm:h-[580px] lg:h-[620px] flex items-center py-8 transition-all duration-700 ease-in-out">
                
                {/* Background image fade with deep blue shadow overlay */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={heroSlides[currentSlideIndex].imageUrl} 
                    alt={heroSlides[currentSlideIndex].title || 'Submersible Pump Showcase'} 
                    className="w-full h-full object-cover opacity-90 transition-all duration-1000 transform scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/85 via-transparent to-[#0B1528]/40"></div>
                </div>

                {/* Elegant Glassmorphic Bottom-Right Inquiry CTA Card */}
                <div className="absolute bottom-20 left-4 right-4 sm:left-auto sm:right-8 lg:right-16 z-20 max-w-sm font-sans animate-slideUp">
                  <div className="bg-slate-950/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-2xl space-y-3.5">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-300 font-mono">
                          BEE 5-Star • ISI Certified Standard
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                        {heroSlides[currentSlideIndex].title || 'High-Performance Submersibles'}
                      </h2>
                    </div>
                    
                    <button 
                      onClick={() => navigateTo('contact')}
                      className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-[#0B1528] text-xs font-black uppercase tracking-widest rounded-lg shadow-xl hover:shadow-cyan-400/20 transition-all flex items-center justify-center space-x-2 border-0 cursor-pointer"
                    >
                      <PhoneCall className="h-4 w-4 stroke-[2.5]" />
                      <span>{heroSlides[currentSlideIndex].ctaText || 'INQUIRE NOW'}</span>
                    </button>
                  </div>
                </div>

                {/* Left arrow trigger selector */}
                <button 
                  onClick={() => setCurrentSlideIndex(prev => prev === 0 ? heroSlides.length - 1 : prev - 1)}
                  className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full transition-all cursor-pointer z-20 group"
                  title="Previous Slide"
                >
                  <ChevronLeft className="h-5 w-5 transform group-hover:-translate-x-0.5 transition-transform" />
                </button>

                {/* Right arrow trigger selector */}
                <button 
                  onClick={() => setCurrentSlideIndex(prev => prev === heroSlides.length - 1 ? 0 : prev + 1)}
                  className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full transition-all cursor-pointer z-20 group"
                  title="Next Slide"
                >
                  <ChevronRight className="h-5 w-5 transform group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Bottom navigation layout index indicators */}
                <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center space-x-2.5">
                  {heroSlides.map((_, slideIdx) => (
                    <button
                      key={slideIdx}
                      onClick={() => setCurrentSlideIndex(slideIdx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                        currentSlideIndex === slideIdx ? 'w-8 bg-cyan-400' : 'w-2 bg-white/30 hover:bg-white/60'
                      }`}
                      title={`Navigate to Slide ${slideIdx + 1}`}
                    />
                  ))}
                </div>

              </div>
            </section>

            {/* Core Categories Showcase */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
                <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-3 py-1 rounded-full">Engineering Excellence</span>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Customized For Indian Commercial Utility</h2>
                <p className="text-gray-500">Every pump leaves our ISO facilities after rigid testing on head loss, dynamic runout, and pressure ratings.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div onClick={() => { setSelectedCategory('borewell'); setActiveTab('catalog'); }} className="group cursor-pointer bg-white p-6 rounded-xl border border-slate-200 hover:border-[#1A365D] shadow-sm hover:shadow-md transition-all">
                  <div className="bg-blue-50 text-[#1A365D] p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-[#1A365D] group-hover:text-white transition-all">
                    <Waves className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Borewell Submersible</h3>
                  <p className="text-sm text-slate-500 mb-4">V4 & V6 multi-stage pumps suited for standard tubular agricultural shafts.</p>
                  <span className="text-xs font-bold text-[#1A365D] inline-flex items-center space-x-1">
                    <span>View Models</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>

                <div onClick={() => { setSelectedCategory('openwell'); setActiveTab('catalog'); }} className="group cursor-pointer bg-white p-6 rounded-xl border border-slate-200 hover:border-[#1A365D] shadow-sm hover:shadow-md transition-all">
                  <div className="bg-cyan-50 text-[#1A365D] p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-[#1A365D] group-hover:text-white transition-all">
                    <Droplets className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Openwell Submersible</h3>
                  <p className="text-sm text-slate-500 mb-4">Floated directly at the wellbed. Highly efficient in fluctuating water levels.</p>
                  <span className="text-xs font-bold text-[#1A365D] inline-flex items-center space-x-1">
                    <span>View Models</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>

                <div onClick={() => { setSelectedCategory('drainage'); setActiveTab('catalog'); }} className="group cursor-pointer bg-white p-6 rounded-xl border border-slate-200 hover:border-[#1A365D] shadow-sm hover:shadow-md transition-all">
                  <div className="bg-teal-50 text-[#1A365D] p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-[#1A365D] group-hover:text-white transition-all">
                    <Activity className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Sewerage & Dewatering</h3>
                  <p className="text-sm text-slate-500 mb-4">Cutter and vortex impeller models optimized for industrial slurries and sludges.</p>
                  <span className="text-xs font-bold text-[#1A365D] inline-flex items-center space-x-1">
                    <span>View Models</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>

                <div onClick={() => { setSelectedCategory('monoblock'); setActiveTab('catalog'); }} className="group cursor-pointer bg-white p-6 rounded-xl border border-slate-200 hover:border-[#1A365D] shadow-sm hover:shadow-md transition-all">
                  <div className="bg-indigo-50 text-[#1A365D] p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-5 group-hover:bg-[#1A365D] group-hover:text-white transition-all">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Domestic Lift Monoblocks</h3>
                  <p className="text-sm text-slate-500 mb-4">Compact single-phase pressure raising systems for buildings & gardens.</p>
                  <span className="text-xs font-bold text-[#1A365D] inline-flex items-center space-x-1">
                    <span>View Models</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>

              </div>
            </section>

            {/* INTERACTIVE COMPONENT GRID: ADVANCED HYDRAULIC SIZER & SYSTEM AUTHENTICATOR */}
            <section className="py-16 bg-slate-50 border-y border-slate-200" id="hydraulic-sizer-anchor">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 animate-fadeIn">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <span className="text-xs font-bold text-cyan-700 uppercase tracking-widest bg-cyan-100 px-3 py-1 rounded-full">Interactive Utilities</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Advanced Industrial Hydraulics & Serial Verification</h2>
                  <p className="text-sm text-slate-505 text-slate-500">Calculate dynamic frictional head-loss, find regional logistics transit rates, or instantly verify authentic ISI-certified engine serial nodes.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-sans">
                  
                  {/* UTILITY 1: Borewell Selection Wizard & Friction HP Sizer */}
                  <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                      <div className="p-2.5 bg-cyan-50 text-cyan-700 rounded-lg">
                        <Sliders className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Dynamic Borewell HP Sizer</h3>
                        <p className="text-xs text-slate-400">Reactive head loss & required HP approximation according to friction variables</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase">Casing Diameter Size</label>
                        <select 
                          value={sizerBorewellSize}
                          onChange={(e) => setSizerBorewellSize(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none cursor-pointer"
                        >
                          <option value="4">4 Inch Casing (fits V4 mini series)</option>
                          <option value="6">6 Inch Casing (fits robust V6 series)</option>
                          <option value="8">8 Inch Casing (fits powerful V8 series)</option>
                          <option value="10">10 Inch Casing (fits Vajra heavy flow series)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase">Outlet Delivery Pipe size</label>
                        <select 
                          value={sizerOutletSize}
                          onChange={(e) => setSizerOutletSize(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none cursor-pointer"
                        >
                          <option value="1.5">1.5 in (High Friction, standard agri output)</option>
                          <option value="2.0">2.0 in (Optimal balance, medium velocity)</option>
                          <option value="2.5">2.5 in (Low friction, rapid industrial volume)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase">Select Target Discharge Flow Rate</label>
                        <select 
                          value={sizerFlowRate}
                          onChange={(e) => setSizerFlowRate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none cursor-pointer"
                        >
                          <option value="low">Low Demand (~150 Liters per min)</option>
                          <option value="medium">Medium Utility (~350 Liters per min)</option>
                          <option value="high">Heavy Agriculture / Flood surge (~650 Liters per min)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-slate-700 uppercase">
                          <span>Groundwater Table Depth</span>
                          <span className="text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded text-[10px] font-mono">{sizerWaterTable} Meters</span>
                        </div>
                        <input 
                          type="range" 
                          min="10" 
                          max="250" 
                          value={sizerWaterTable} 
                          onChange={(e) => setSizerWaterTable(Number(e.target.value))}
                          className="w-full bg-slate-200 rounded-lg appearance-none cursor-pointer h-1.5 accent-cyan-600 mt-2 border-0"
                        />
                      </div>
                    </div>

                    {/* Interactive calculations telemetry result panel */}
                    {sizerResult && (
                      <div className="bg-[#111827] text-white p-5 rounded-xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-sm leading-normal">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase text-slate-400 block tracking-widest">Dynamic Head (TDH)</span>
                          <strong className="text-xl text-yellow-400 font-extrabold block">{sizerResult.dynamicHead} Meters</strong>
                          <span className="text-[9px] text-slate-500 block">Inc. 10% Pipe Loss</span>
                        </div>
                        <div className="space-y-1 border-y md:border-y-0 md:border-x border-slate-800 py-3 md:py-0 md:px-4">
                          <span className="text-[10px] uppercase text-slate-400 block tracking-widest">Suggested Rating</span>
                          <strong className="text-xl text-emerald-450 text-emerald-400 font-extrabold block">{sizerResult.requiredHp} HP</strong>
                          <span className="text-[9px] text-slate-500 block">55% Mech Efficiency</span>
                        </div>
                        <div className="space-y-1 md:pl-4 flex flex-col justify-end">
                          <span className="text-[10px] uppercase text-slate-400 block tracking-widest">Recommended Series</span>
                          <span className="text-xs text-cyan-300 font-bold block mt-1">{sizerResult.recommendedModel}</span>
                          <button
                            onClick={() => {
                              setSelectedCategory('all');
                              setSearchQuery(sizerResult.recommendedModel);
                              navigateTo('catalog');
                            }}
                            className="text-right text-[10px] text-cyan-400 hover:underline flex items-center justify-end space-x-1 mt-1 bg-transparent border-0 cursor-pointer p-0"
                          >
                            <span>Browse Specific Spec Match</span>
                            <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* UTILITY 2: Anti-Counterfeit Serial Authenticator */}
                  <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                      <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Anti-Counterfeiting Portal</h3>
                        <p className="text-xs text-slate-400">Authenticate ISI-Mark manufacturing run codes instantly</p>
                      </div>
                    </div>

                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const query = verificationCode.trim().toUpperCase();
                      if (!query) return;

                      const testSerials: Record<string, { model: string; location: string; date: string }> = {
                        'SWP-V4-1025-IND': { model: 'Tejas V4 Low power 2.0 HP', location: 'Ahmedabad GIDC Foundries', date: 'March 15, 2026' },
                        'SWP-V6-4925-ISI': { model: 'Tejas Heavy-Duty V6 7.5 HP', location: 'Coimbatore Foundry Line 4', date: 'January 28, 2026' },
                        'SWP-MONO-8842-COIMBATORE': { model: 'Jal-Doot 1.5 HP Monoblock', location: 'Coimbatore Subassembly Hub', date: 'April 02, 2026' },
                        'SWP-DRAIN-0925-AHMEDABAD': { model: 'Vajra Slurry cutter 5.0 HP', location: 'Ahmedabad Casting Sector G', date: 'February 10, 2026' },
                      };

                      if (testSerials[query]) {
                        setVerificationStatus({
                          searched: true,
                          valid: true,
                          model: testSerials[query].model,
                          location: testSerials[query].location,
                          date: testSerials[query].date,
                          serial: query
                        });
                        logActivity('admin_action', `Product authenticity verified for Serial code: ${query} (VALID)`);
                      } else if (query.startsWith('SWP-') && query.length >= 10) {
                        setVerificationStatus({
                          searched: true,
                          valid: true,
                          model: 'Standard Watertech ISI Submersible unit',
                          location: 'Authorized Coimbatore/Ahmedabad Foundry base',
                          date: 'Generic 2025/2026 Fabrication run',
                          serial: query
                        });
                        logActivity('admin_action', `Product authenticity verified for Serial code: ${query} (MAPPED SUCCESS)`);
                      } else {
                        setVerificationStatus({
                          searched: true,
                          valid: false,
                          serial: query
                        });
                        logActivity('admin_action', `Product authenticity failed for Serial code: ${query} (INVALID RECORD)`);
                      }
                    }} className="space-y-3 font-sans">
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        To prevent grey-market replication of alloy impellers, verify your registered foundry node. Sample codes: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-700 text-[10px]">SWP-V4-1025-IND</code> or <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-[#1A365D] text-[10px]">SWP-V6-4925-ISI</code>.
                      </p>
                      
                      <div className="flex space-x-2">
                        <input 
                          type="text" 
                          placeholder="e.g. SWP-xxxx-xxxx-xxx" 
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                          className="flex-grow bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-800 uppercase font-mono"
                        />
                        <button 
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all border-0 cursor-pointer"
                        >
                          Verify Match
                        </button>
                      </div>
                    </form>

                    {/* Result Card rendering */}
                    {verificationStatus?.searched && (
                      <div className={`p-4 rounded-xl border text-xs font-sans space-y-2 ${
                        verificationStatus.valid 
                          ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900' 
                          : 'bg-rose-50/50 border-rose-200 text-rose-900'
                      }`}>
                        <div className="flex items-center space-x-2 font-bold mb-1">
                          <ShieldCheck className={`h-4.5 w-4.5 ${verificationStatus.valid ? 'text-emerald-600' : 'text-rose-600'}`} />
                          <span>{verificationStatus.valid ? 'Authentic Product Verified' : 'Invalid Serial Code Node'}</span>
                        </div>
                        {verificationStatus.valid ? (
                          <div className="space-y-1 leading-normal">
                            <p><strong>System Mapped:</strong> {verificationStatus.model}</p>
                            <p><strong>Factory Location:</strong> {verificationStatus.location}</p>
                            <p><strong>Manufacturing Cycle:</strong> {verificationStatus.date}</p>
                            <p className="text-[10px] text-emerald-600 font-mono italic">ISI Registration status confirms 100% genuine dynamic water flow tolerance.</p>
                          </div>
                        ) : (
                          <p className="leading-relaxed">
                            No match in Coimbatore or Ahmedabad database indices. Check the alloy engraving on base housing, or flag immediately with the dealer.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                </div>

                {/* UTILITY 3: Regional Delivery Rates Tracker Logistics panel */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-sans">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 pb-4 space-y-3 md:space-y-0">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-lg">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-base">Regional Distributor Logistics & State Tax Rates</h3>
                        <p className="text-xs text-slate-400">Dynamic routing transit durations and state compliance parameters</p>
                      </div>
                    </div>
                    {/* Horizontal Selection states */}
                    <div className="flex flex-wrap gap-1.5">
                      {['Gujarat', 'Maharashtra', 'Rajasthan', 'Coimbatore Hub', 'Punjab'].map(prov => (
                        <button
                          key={prov}
                          onClick={() => setSelectedRegionState(prov)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border-0 cursor-pointer ${
                            selectedRegionState === prov 
                              ? 'bg-indigo-600 text-white shadow-sm' 
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                          }`}
                        >
                          {prov}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic delivery details matching state */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="p-4 bg-[#F8FAFC] rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Soil & Drawdown Drawback</span>
                      <span className="font-bold text-slate-800 block text-sm mt-1">
                        {selectedRegionState === 'Gujarat' && 'Silty aquifers, deep drawwells'}
                        {selectedRegionState === 'Maharashtra' && 'Hard Basalt, deep municipal lifts'}
                        {selectedRegionState === 'Rajasthan' && 'Hostile Desert sand, 180m+ depth'}
                        {selectedRegionState === 'Coimbatore Hub' && 'Granite aquifers, high pressure'}
                        {selectedRegionState === 'Punjab' && 'Rich alluvial clays, low silt'}
                      </span>
                    </div>

                    <div className="p-4 bg-[#F8FAFC] rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Logistics Transit Speed</span>
                      <span className="font-bold text-indigo-600 block text-sm mt-1 text-indigo-600">
                        {selectedRegionState === 'Gujarat' && 'Within 24 Hours (Next Day Delivery)'}
                        {selectedRegionState === 'Maharashtra' && '36 Hours Direct Express Lines'}
                        {selectedRegionState === 'Rajasthan' && '48 Hours Desert Route Support'}
                        {selectedRegionState === 'Coimbatore Hub' && 'Same Day Hub Retrieval Service'}
                        {selectedRegionState === 'Punjab' && '48 Hours Agri Hub Dispatch'}
                      </span>
                    </div>

                    <div className="p-4 bg-[#F8FAFC] rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">State GST & Local Subsidies</span>
                      <span className="font-bold text-slate-800 block text-sm mt-1 text-slate-800">
                        {selectedRegionState === 'Gujarat' && '12% CGST/SGST (Direct Farmer subsidy)'}
                        {selectedRegionState === 'Maharashtra' && 'Standard CGST, MSAMB agricultural waiver'}
                        {selectedRegionState === 'Rajasthan' && '12% direct, Solar pumps match rebate'}
                        {selectedRegionState === 'Coimbatore Hub' && 'Local CGST, factory outlet rate discount'}
                        {selectedRegionState === 'Punjab' && 'Standard, Free electricity grid matching program'}
                      </span>
                    </div>

                    <div className="p-4 bg-[#F8FAFC] rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Nearest Regional Support</span>
                      <span className="font-bold text-slate-800 block text-sm mt-1 text-slate-800">
                        {selectedRegionState === 'Gujarat' && 'Ahmedabad GIDC Foundry Office'}
                        {selectedRegionState === 'Maharashtra' && 'Pune Chakan Service Office'}
                        {selectedRegionState === 'Rajasthan' && 'Jaipur Industrial Circle'}
                        {selectedRegionState === 'Coimbatore Hub' && 'Coimbatore Foundry Line 4'}
                        {selectedRegionState === 'Punjab' && 'Ludhiana Agricultural Terminal'}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Featured Section */}
            <section className="bg-slate-100 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-cyan-600 uppercase tracking-widest">Industry Best Sellers</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Most Trusted High-Performance Systems</h2>
                  </div>
                  <button 
                    onClick={() => { setSelectedCategory('all'); setActiveTab('catalog'); }}
                    className="mt-4 md:mt-0 px-5 py-2.5 bg-white border border-slate-300 text-sm font-semibold rounded-lg hover:border-[#1A365D] text-slate-700 hover:text-slate-900"
                  >
                    View Complete Catalog
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {pumps.slice(0, 3).map(pump => (
                    <div key={pump.id} className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md flex flex-col justify-between">
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <span className="px-2.5 py-1 text-xs font-extrabold bg-[#0F223C] text-white rounded-md tracking-wide uppercase">
                            {pump.category.toUpperCase()}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">Stock: {pump.stock} Pcs</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-1">{pump.name}</h3>
                        <p className="text-xs text-slate-400 font-mono mb-3">Model Ref: SWP-{pump.id.toUpperCase()}</p>
                        
                        <div className="bg-slate-50 p-4 rounded-lg my-4 border border-slate-100 space-y-2 text-sm">
                          <div className="flex justify-between"><span className="text-slate-500">HP Rating:</span> <span className="font-semibold text-slate-900">{pump.hp} HP ({pump.phase})</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Head Lift Range:</span> <span className="font-semibold text-slate-900">{pump.headRange}</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Flow Rating:</span> <span className="font-semibold text-[#1A365D] font-mono">{pump.flowRate}</span></div>
                        </div>

                        <div className="mt-2">
                          <strong className="text-xs text-slate-500 uppercase tracking-widest block mb-1">Key Indian Applications</strong>
                          <div className="flex flex-wrap gap-1">
                            {pump.applications.map((app, index) => (
                              <span key={index} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded leading-normal">
                                {app}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500">Estimated Price (FOB)</p>
                          <p className="text-lg font-black text-slate-900">₹{pump.price.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setSelectedPumpForSpecs(pump)}
                            className="bg-slate-200 text-slate-800 hover:bg-slate-300 p-2 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Specs
                          </button>
                          <button 
                            onClick={() => handleInquireForPump(pump)}
                            className="bg-[#1A365D] text-white hover:bg-[#2B4B75] px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Inquire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* Structured FAQ & SEO Quality Segment */}
            <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6">
              <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Indian Submersible Pump Technical Selection FAQ</h2>
                  <p className="text-gray-500 text-sm mt-1">SEO Optimized guide for industrial water works executives & agricultural distributors.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 text-sm">
                  
                  <div className="space-y-2 pt-4 md:pt-0">
                    <h4 className="font-bold text-slate-800 text-base">Q1: How do I choose between Single Phase vs Three Phase?</h4>
                    <p className="text-gray-600 leading-relaxed">
                      For standard agricultural tubewells with higher than 5 HP, we strongly recommend Three Phase (415V) to ensure stable current distribution and torque. Single phase is optimized for domestic and localized borewell motors below 3 HP where grid voltage is often limited.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 md:pt-0">
                    <h4 className="font-bold text-slate-800 text-base">Q2: What materials are standard for pump impellers?</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Our borewell devices feature Glass-filled Noryl impellers for sand-tolerance, and heavy industrial dewatering units have wear-resistant Cast Chromium Steel cutter components designed to resist organic debris.
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 md:pt-0">
                    <h4 className="font-bold text-slate-800 text-base">Q3: Do these pumps resist voltage drops?</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Yes! Indian rural power grids experience fluctuation. Standard Watertech motors feature double insulated EC-grade copper windings that safely accept wide operating grids (160V-240V for 1-phase, and 300V-440V for 3-phase systems).
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 md:pt-0">
                    <h4 className="font-bold text-slate-800 text-base">Q4: What is the delivery capability near Coimbatore & Ahmedabad?</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Our primary manufacturing centers in Gujarat and Tamil Nadu hold full components inventory, enabling dispatching of custom multi-stage setups within 48 business hours with transport across India.
                    </p>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* ==================== PRODUCT CATALOG PAGE ==================== */}
        {activeTab === 'catalog' && (
          <div id="catalog-view" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn space-y-10">
            
            {/* Catalog Page Header */}
            <div className="border-b border-[#EAEAE5] pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 border border-blue-150 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Waves className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>ISI-Marked & BEE Certified Fleet</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Hydrodynamic Product Catalog
                </h1>
                <p className="text-gray-500 text-sm max-w-2xl">
                  Engineered with premium copper windings, sand-resistant Noryl impellers, and heavy-duty structural alloys to match diverse water-table depths across India.
                </p>
              </div>
              
              <div className="bg-[#1A365D] text-white p-4 rounded-xl border border-white/5 shadow-md text-right flex flex-col items-end">
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">Catalog Telemetry</span>
                <strong className="text-xl font-extrabold mt-0.5">{filteredPumps.length} / {pumps.length} Models</strong>
                <p className="text-[9px] text-slate-300">Successfully loaded & ready for quotes</p>
              </div>
            </div>

            {/* Filters Controls Pane */}
            <div className="bg-white border border-[#EAEAE5] rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <h3 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                  <span>Parameter Specification Filtering</span>
                </h3>
                
                {/* Reset Filters CTA if modified */}
                {(selectedCategory !== 'all' || selectedPhase !== 'all' || searchQuery !== '') && (
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedPhase('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-bold text-cyan-500 hover:text-cyan-705 flex items-center space-x-1.5 cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3 animate-spin mr-1" />
                    <span>Clear All Filters</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* Text Search Box (5 cols) */}
                <div className="md:col-span-5 space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                    Model Name, Material, or Application
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full bg-slate-50 border border-slate-305 rounded-lg pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                      placeholder="Try: Tejas, Drip, 3 Phase, 7.5 HP..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Search className="absolute left-3 top-3 text-slate-400 h-4.5 w-4.5" />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-650 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Categories Selection (4 cols) */}
                <div className="md:col-span-4 space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider">
                    Hydraulic Pump Category
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D] font-medium text-slate-805"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="all">All Pump Categories</option>
                    <option value="borewell">Borewell Submersible (Tubewells)</option>
                    <option value="openwell">Openwell Submersible (Sumps & Canals)</option>
                    <option value="drainage">Sewerage & Dewatering Utility</option>
                    <option value="monoblock">Domestic Lift Monoblock</option>
                  </select>
                </div>

                {/* Phase Selection Dropdown (3 cols) */}
                <div className="md:col-span-3 space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-705 uppercase tracking-wider">
                    Electrical Phases
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D] font-medium text-slate-805"
                    value={selectedPhase}
                    onChange={(e) => setSelectedPhase(e.target.value)}
                  >
                    <option value="all">All Electrical Phases</option>
                    <option value="Single Phase">Single Phase (220V - 240V)</option>
                    <option value="Three Phase">Three Phase (380V - 440V)</option>
                  </select>
                </div>

              </div>

              {/* Categorization Quick Pills */}
              <div className="pt-2 border-t border-[#F3F4F6] flex flex-wrap gap-2 items-center text-xs">
                <span className="text-[#4B5563] font-bold">Quick Filters:</span>
                {[
                  { value: 'all', label: 'All Pumps' },
                  { value: 'borewell', label: 'Borewells' },
                  { value: 'openwell', label: 'Openwells' },
                  { value: 'drainage', label: 'Sewage/Sludge' },
                  { value: 'monoblock', label: 'Domestic' }
                ].map((pill) => (
                  <button
                    key={pill.value}
                    onClick={() => setSelectedCategory(pill.value)}
                    className={`px-3 py-1.5 rounded-full border transition-all text-xs font-semibold cursor-pointer ${
                      selectedCategory === pill.value
                        ? 'bg-[#1A365D] text-white border-[#1A365D] shadow-sm'
                        : 'bg-slate-50 text-[#4B5563] border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Low-stock Telemetry Warnings */}
            {filteredPumps.some((p) => p.stock < 10) && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 text-amber-800">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold">Automated Casting Threshold Warnings Enforced</h4>
                  <p className="mt-0.5 leading-relaxed text-amber-700">
                    Several models listed below matching your specifications currently hold fewer than 10 pieces in stock at our central GIDC Ahmedabad and Coimbatore hubs. Supplier fabrication queues are active to avoid delivery stall.
                  </p>
                </div>
              </div>
            )}

            {/* Dynamic Interactive Product Grid */}
            {filteredPumps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPumps.map((pump) => (
                  <div 
                    key={pump.id} 
                    className="relative bg-white rounded-2xl overflow-hidden border border-[#EAEAE5] shadow-sm hover:shadow-md hover:border-[#1A365D]/30 transition-all flex flex-col justify-between"
                  >
                    {/* Visual Segment & Badge */}
                    <div className="p-6 space-y-4">
                      
                      {/* Compact Comparison Toggle Bar */}
                      <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-2 rounded-xl mb-2 font-sans select-none">
                        <label className="inline-flex items-center space-x-1.5 cursor-pointer text-[10px] font-bold text-slate-600">
                          <input 
                            type="checkbox"
                            checked={comparePumpIds.includes(pump.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                if (comparePumpIds.length >= 3) {
                                  alert("Specification Comparison supports up to 3 pumps side-by-side!");
                                  return;
                                }
                                setComparePumpIds(prev => [...prev, pump.id]);
                              } else {
                                setComparePumpIds(prev => prev.filter(id => id !== pump.id));
                              }
                            }}
                            className="rounded border-slate-300 text-indigo-650 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer accent-indigo-600"
                          />
                          <span>ADD TO COMPARISON</span>
                        </label>
                        <span className="text-[9px] text-[#1A365D] bg-blue-50 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">SWP-{pump.id.toUpperCase()}</span>
                      </div>

                      <div className="flex justify-between items-start">
                        <span className="px-2.5 py-1 text-[10px] font-extrabold bg-[#0F223C] text-white rounded-md tracking-wider uppercase font-sans">
                          {pump.category}
                        </span>
                        
                        {/* Stock count label */}
                        <span className={`text-[11px] font-extrabold font-mono flex items-center space-x-1 ${
                          pump.stock < 10 ? 'text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded' : 'text-slate-500'
                        }`}>
                          {pump.stock < 10 && <span className="h-1.5 w-1.5 bg-rose-600 rounded-full animate-ping inline-block mr-1"></span>}
                          <span>Stock: {pump.stock} Pcs</span>
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-xl font-bold tracking-tight text-slate-900">{pump.name}</h3>
                        <p className="text-[10px] text-slate-400 font-mono font-medium uppercase tracking-wide">
                          SPEC REF: SWP-{pump.id.toUpperCase()}
                        </p>
                      </div>

                      {/* Prime specifications parameters box */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2.5 text-xs text-slate-700">
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Power Output</span>
                          <span className="font-bold text-slate-900">{pump.hp} HP ({pump.phase})</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Dynamic Head</span>
                          <span className="font-bold text-slate-900">{pump.headRange}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Discharge/Flow</span>
                          <span className="font-bold text-slate-900 font-mono">{pump.flowRate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-extrabold uppercase text-[9px] tracking-wider">Outlet Casing</span>
                          <span className="font-bold text-slate-900">{pump.outletSize}</span>
                        </div>
                      </div>

                      {/* Industry applications */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">Approved Use Cases</span>
                        <div className="flex flex-wrap gap-1">
                          {pump.applications.map((app, appIdx) => (
                            <span 
                              key={appIdx} 
                              className="text-[10px] bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded leading-normal font-semibold font-sans"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Ex-works pricing & button call-to-actions */}
                    <div className="p-6 bg-slate-50/50 border-t border-[#F3F4F6] flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase leading-none">Ex-Works Estimate</p>
                        <p className="text-lg font-black text-slate-900 mt-1">₹{pump.price.toLocaleString('en-IN')}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedPumpForSpecs(pump)}
                          className="bg-slate-200 text-slate-800 hover:bg-slate-300 p-2 text-xs font-bold rounded-lg transition-all relative flex items-center justify-center cursor-pointer"
                          title="View Full Spec Sheet"
                        >
                          Specs
                        </button>
                        <button 
                          onClick={() => handleInquireForPump(pump)}
                          className="bg-[#1A365D] text-white hover:bg-[#2B4B75] px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Request Quote</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              /* No matching product records placeholder state */
              <div className="bg-white border border-[#EAEAE5] rounded-2xl py-16 px-4 text-center space-y-4 shadow-sm animate-fadeIn">
                <div className="bg-slate-50 text-slate-400 p-4 rounded-full w-14 h-14 flex items-center justify-center mx-auto border border-slate-100">
                  <AlertCircle className="h-6 w-6 text-slate-400" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">No Irrigation Systems Found</h3>
                  <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed font-sans">
                    We could not identify any pump systems matching category <span className="font-bold text-slate-800">"{selectedCategory}"</span> with phase <span className="font-bold text-slate-805 font-sans">"{selectedPhase}"</span> and query <span className="font-bold text-slate-800">"{searchQuery}"</span>.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedPhase('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-[#1A365D] hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Reset Filtering Queries
                </button>
              </div>
            )}

            {/* Custom Interactive Indian Ground Sizing Guidance Box */}
            <div className="bg-[#111827] text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                <h4 className="font-extrabold text-base tracking-tight font-sans">Water-Table Depth Sizing Reference Sheet</h4>
                <span className="text-[9px] text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 px-2 py-0.5 rounded tracking-widest font-mono uppercase">COIMBATORE STANDARD</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-slate-300">
                
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                  <strong className="text-cyan-400 block font-bold text-[13px] font-sans">Shallow Sump Box (&lt; 20 meters)</strong>
                  <p className="leading-relaxed">Use Kaveri Monoblocks or Jal-Doot Openwell series. Excellent for immediate agricultural discharge in coastal regions.</p>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                  <strong className="text-cyan-400 block font-bold text-[13px] font-sans">Standard Borewell (20m - 100m)</strong>
                  <p className="leading-relaxed">Ideal matched with Tejas V4-V6 Submersible 5HP/7.5HP units rated for 415V three-phase grid feeds.</p>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                  <strong className="text-cyan-400 block font-bold text-[13px] font-sans">Deep Bed Casings (100m - 260m)</strong>
                  <p className="leading-relaxed">Strictly requires Tejas Industrial Max 15 multi-stage stainless steel components to prevent motor lockups.</p>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                  <strong className="text-cyan-400 block font-bold text-[13px] font-sans">Municipal/Slurry Drainage</strong>
                  <p className="leading-relaxed">Standardize on Vajra Centrifugal series featuring integrated cast steel cutters to pulverize coarse debris.</p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ==================== ABOUT US PAGE ==================== */}
        {activeTab === 'about' && (
          <div id="about-view" className="py-12 max-w-6xl mx-auto px-4 sm:px-6 animate-fadeIn space-y-16">
            
            {/* Visual Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">ESTABLISHED 1981, INDIA</span>
                <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">Championing the Sub-Surface Water Movement</h1>
                
                <p className="text-gray-600 text-base leading-relaxed">
                  For over four decades, Standard Watertech has manufactured premium, reliable submersible pumps that form the backbone of Indian agribusiness and heavy drainage works. What started as an engineering foundry in Coimbatore has scaled into an multi-state industrial leader with units matching global ISO standards.
                </p>
                
                <p className="text-gray-600 text-base leading-relaxed">
                  Our core ideology is <strong>Uncompromising Material Quality</strong>. While competitor designs degrade under poor village voltage grids and brackish soil silt, our specialized heavy iron housing and water-cooled EC copper windings perform continuous flow operations year after year.
                </p>

                <div className="flex space-x-6">
                  <div className="border-l-4 border-cyan-500 pl-4">
                    <h4 className="font-extrabold text-slate-900">100% Raw Metals</h4>
                    <p className="text-xs text-slate-500">Virgin copper, precision impellers</p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-4">
                    <h4 className="font-extrabold text-slate-900">PAN-India Delivery</h4>
                    <p className="text-xs text-slate-500">Over 32 dealer hubs</p>
                  </div>
                </div>
              </div>

              {/* Manufacturing standard card styling */}
              <div className="bg-[#1A365D] text-white p-8 rounded-2xl border border-white/10 shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 bg-cyan-700/10 rounded-full blur-2xl font-sans text-xs"></div>
                
                <h3 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">Coimbatore Foundry Excellence</h3>
                
                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-cyan-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span>Fully Automated Casting with Zero Air Inclusions</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-cyan-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span>ISO 9001:2015 Precision Calibrated Tolerances</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-white/10 rounded-full text-cyan-400">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span>Dynamic Balancing of Impellers on German Machinery</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="italic text-xs text-slate-400">
                    "Every Standard Watertech pump is evaluated individually in our hydrodynamic state testing wells for pressure tolerance before loading to transport."
                  </p>
                  <p className="text-xs font-bold text-white mt-1.5 text-right">— Dr. K. Radhakrishnan, Director of R&D</p>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <div className="p-2.5 bg-cyan-50 text-cyan-600 rounded-lg w-10 h-10 flex items-center justify-center">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">National Compliance</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Holding legal Bureau of Indian Standards licenses (CM/L-8034947) matching energy efficiency star ratings set by BEE.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-teal-50 text-teal-600 rounded-lg w-10 h-10 flex items-center justify-center">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">Adaptive Electronics</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Integrating automated thermal overload protections (TOP) inside the terminal box to safeguard motors during phase failures.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg w-10 h-10 flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">Rural Ground support</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Providing full warranty services directly at the farmers doorstep within 24 hours via mobile repair technicians.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* ==================== INQUIRY & CONTACT US PAGE ==================== */}
        {activeTab === 'contact' && (
          <div id="contact-view" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fadeIn">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Contact Information */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest">GET IN TOUCH DISPATCH DIRECT</span>
                  <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Direct Purchase & Dealership Operations</h1>
                  <p className="text-slate-500 text-sm">
                    Submit a query to obtain wholesale commercial quotations. If you require bulk pumps for regional government state water schemes, mention your tender reference document.
                  </p>
                </div>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="h-5 w-5 text-[#1A365D] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900">Primary Manufacturing Complex & Headquarters</h4>
                      <p className="text-slate-500 mt-0.5">Plot No. 128/C, GIDC Phase II, Naroda Industry Area, Ahmedabad, Gujarat — 382330</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <PhoneCall className="h-5 w-5 text-[#1A365D] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900">Bulk Enquiry Telephone</h4>
                      <p className="text-slate-500 mt-0.5">+91 79 4002 8585 (Mon-Sat, 9AM to 6PM)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Mail className="h-5 w-5 text-[#1A365D] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-slate-900">Email Dispatch Department</h4>
                      <p className="text-slate-500 mt-0.5">sales@standardwatertech.co.in</p>
                    </div>
                  </div>
                </div>

                {/* Pre-packaged Location Information Mapping Box */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded uppercase">State Warehouses</span>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs font-medium text-slate-700">
                    <div className="border-l-2 border-[#1A365D] pl-2.5">
                      <p className="font-bold text-slate-950">Gujarat Depot</p>
                      <p className="text-slate-400">Ahmedabad Facility</p>
                    </div>
                    <div className="border-l-2 border-[#1A365D] pl-2.5">
                      <p className="font-bold text-slate-950">Tamil Nadu Depot</p>
                      <p className="text-slate-400">Coimbatore Foundry</p>
                    </div>
                    <div className="border-l-2 border-[#1A365D] pl-2.5">
                      <p className="font-bold text-slate-950">Maharashtra Depot</p>
                      <p className="text-slate-400">Kolhapur Hub</p>
                    </div>
                    <div className="border-l-2 border-[#1A365D] pl-2.5">
                      <p className="font-bold text-slate-950">Punjab Depot</p>
                      <p className="text-slate-400">Ludhiana Depot</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Inquiry Contact Form */}
              <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-300 shadow-sm relative overflow-hidden" id="inquiry-form-container">
                
                {inquirySubmitted ? (
                  <div className="py-20 text-center space-y-4 animate-fadeIn">
                    <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto border border-emerald-200">
                      <ShieldCheck className="h-8 w-8 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Thank You, Inquirer!</h3>
                    <p className="text-slate-500 max-w-sm mx-auto text-sm">
                      Our dynamic sales engineers based in <span className="font-bold text-slate-800">{inquiryForm.location}</span> have registered this lead and will provide a personalized quotation shortly.
                    </p>
                    <p className="text-xs text-slate-400 font-mono">Lead ID generated: {Date.now()}</p>
                    <div className="pt-2">
                      <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded font-mono font-semibold">STATUS: QUEUED FOR BULK EXPORT</span>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="text-xl font-bold text-slate-900">Digital Lead Intake Registry</h3>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mt-0.5">ESTIMATED RESPONSE TIMELINE: 30 MINUTES</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Full Name <span className="text-rose-500">*</span></label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Ramesh Patel" 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.name}
                          onChange={(e) => setInquiryForm({...inquiryForm, name: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Phone Number <span className="text-rose-500">*</span></label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="e.g. +91 98250 XXXXX" 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.phone}
                          onChange={(e) => setInquiryForm({...inquiryForm, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Email Address <span className="text-rose-500">*</span></label>
                        <input 
                          type="email" 
                          required 
                          placeholder="e.g. ramesh@kisanagro.com" 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.email}
                          onChange={(e) => setInquiryForm({...inquiryForm, email: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Company / Farm Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Kisan Co-op Ltd" 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.company}
                          onChange={(e) => setInquiryForm({...inquiryForm, company: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Indian State Jurisdiction</label>
                        <select 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.location}
                          onChange={(e) => setInquiryForm({...inquiryForm, location: e.target.value})}
                        >
                          <option value="Gujarat">Gujarat (Ahmedabad GIDC)</option>
                          <option value="Tamil Nadu">Tamil Nadu (Coimbatore)</option>
                          <option value="Maharashtra">Maharashtra (Kolhapur Hub)</option>
                          <option value="Punjab">Punjab</option>
                          <option value="Karnataka">Karnataka</option>
                          <option value="Andhra Pradesh">Andhra Pradesh</option>
                          <option value="Uttar Pradesh">Uttar Pradesh</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Target Pump Model</label>
                        <select 
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                          value={inquiryForm.pumpId}
                          onChange={(e) => setInquiryForm({...inquiryForm, pumpId: e.target.value})}
                        >
                          <option value="">General Custom Quotation</option>
                          {pumps.map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.hp} HP)</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1 uppercase">Industrial Specifications Request & Message</label>
                      <textarea 
                        rows={4}
                        placeholder="Write your drilling depth (bore size), target discharge requirement (LPM) or fluid viscosity..." 
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                        value={inquiryForm.message}
                        onChange={(e) => setInquiryForm({...inquiryForm, message: e.target.value})}
                      />
                    </div>

                    <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 text-xs text-slate-500 flex space-x-2.5">
                      <Info className="h-5 w-5 text-slate-400 flex-shrink-0" />
                      <span>
                        Standard Watertech guarantees never to share your contact information with external agencies. Standard pricing complies with current Indian GST laws (18% tax category).
                      </span>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3.5 bg-[#1A365D] hover:bg-[#1E3A63] text-white font-bold text-sm uppercase rounded-lg shadow-md transition-colors tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Secure Quotation Inquiry</span>
                    </button>
                  </form>
                )}

              </div>

            </div>

          </div>
        )}

        {/* ==================== SECURE ADMIN DASHBOARD ==================== */}
        {activeTab === 'admin' && (
          <div id="admin-view" className="bg-slate-50 min-h-[70vh] border-t border-slate-200 animate-fadeIn">
            
            {!isAdminAuthenticated ? (
              /* Administrative verification entry form */
              <div className="max-w-md mx-auto py-20 px-4 flex flex-col items-center">
                <div className="bg-white w-full p-8 rounded-2xl border border-slate-350 shadow-lg space-y-6">
                  
                  <div className="text-center space-y-2">
                    <div className="p-3 bg-slate-50 text-slate-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto border border-slate-200">
                      <ShieldCheck className="h-6 w-6 text-[#1A365D]" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Administrator Credentials Required</h2>
                    <p className="text-xs text-slate-500 leading-normal">
                      Access to database tracking, export tools, system logs, and inventory parameters is gated. Please verify PIN to log in.
                    </p>
                  </div>

                  <form onSubmit={handleAdminAuth} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Enter Admin Secure PIN Code</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        required
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-center text-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#1A365D]"
                        value={adminPin}
                        onChange={(e) => setAdminPin(e.target.value)}
                      />
                      <p className="text-[10px] text-slate-400 mt-1.5 text-center">Standard Evaluation PIN: <code className="font-bold bg-slate-100 px-1 text-slate-800 py-0.5 rounded">admin123</code></p>
                    </div>

                    {pinError && (
                      <div className="text-xs text-rose-600 bg-rose-50 p-3 rounded rounded-lg border border-rose-100 flex items-center space-x-2">
                        <AlertCircle className="h-4 w-4" />
                        <span>{pinError}</span>
                      </div>
                    )}

                    <button 
                      type="submit"
                      className="w-full py-3 bg-[#0F172A] hover:bg-slate-850 text-white rounded-lg font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Verify Administration Authority
                    </button>
                  </form>

                  <div className="text-center pt-2">
                    <button 
                      onClick={() => setActiveTab('home')}
                      className="text-xs font-bold text-slate-500 hover:text-slate-850 underline font-sans"
                    >
                      Bypass back to home catalog
                    </button>
                  </div>

                </div>
              </div>
            ) : (
              /* Administrative cockpit views */
              <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                
                {/* Admin sub-header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-slate-200 pb-6">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="h-2 w-2 bg-emerald-500 rounded-full animate-ping"></span>
                      <span className="text-[10px] bg-slate-200 text-slate-800 font-bold uppercase tracking-widest px-2 py-0.5 rounded">Live Secure Database Link</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Technical Leads & Inventory Cockpit</h1>
                    <p className="text-xs text-slate-500 mt-0.5 mt-1 font-sans">Real-time performance indicators, multi-faceted filtering, and CSV export capabilities for system logs.</p>
                  </div>

                  <div className="mt-4 lg:mt-0 flex space-x-3">
                    <button 
                      onClick={() => handleExportCSV('leads')}
                      className="px-4 py-2 bg-white border border-slate-300 hover:border-[#1A365D] text-[#1E252B] rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm transition-colors cursor-pointer font-semibold"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export Leads (CSV)</span>
                    </button>
                    <button 
                      onClick={() => handleExportCSV('logs')}
                      className="px-4 py-2 bg-white border border-slate-300 hover:border-[#1A365D] text-[#1E252B] rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm transition-colors cursor-pointer font-semibold"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Export System Logs</span>
                    </button>
                    <button 
                      onClick={handleAdminSignout}
                      className="px-4 py-2 bg-[#E11D48] hover:bg-[#BE123C] text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>

                {/* KPI Metrics row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Total Active Leads</span>
                      <Users className="h-5 w-5 text-[#1A365D]" />
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-black text-slate-900">{leads.length}</span>
                      <span className="text-xs text-[#10B981] font-bold font-sans">New: {leads.filter(l=>l.status === 'New').length}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Synced from local state</p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Closed Value</span>
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-black text-slate-900">₹{(totalRevenuePotential / 100000).toFixed(2)} Lakhs</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Conversion rate: {conversionPercentage}%</p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-405">
                      <span className="text-xs font-semibold uppercase tracking-wider">Pipeline Valuation</span>
                      <Database className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div className="flex items-baseline space-x-2 font-sans">
                      <span className="text-2xl font-black text-slate-900">₹{(pipelineValue / 100000).toFixed(2)} Lakhs</span>
                    </div>
                    <p className="text-[10px] text-[#4B5563] font-mono">Negotiations running</p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="text-xs font-semibold uppercase tracking-wider">Inventory SKUs</span>
                      <Settings className="h-5 w-5 text-indigo-500" />
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-black text-slate-900">{pumps.length} Pumps</span>
                      <span className="text-xs text-rose-500 font-mono">Stock limit</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Total pieces: {pumps.reduce((p, c) => p + c.stock, 0)} Units</p>
                  </div>

                </div>

                {/* Sub cockpit navigation */}
                <div className="flex border-b border-slate-200 space-x-1" id="admin-subnav">
                  <button 
                    onClick={() => setAdminTab('analytics')}
                    className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wide rounded-t-lg transition-all ${adminTab === 'analytics' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-slate-500 hover:text-black'}`}
                  >
                    Analytics & Activities Feed
                  </button>
                  <button 
                    onClick={() => setAdminTab('leads')}
                    className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wide rounded-t-lg transition-all ${adminTab === 'leads' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-slate-500 hover:text-black'}`}
                  >
                    Leads Database ({leads.length})
                  </button>
                  <button 
                    onClick={() => setAdminTab('inventory')}
                    className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wide rounded-t-lg transition-all ${adminTab === 'inventory' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-slate-500 hover:text-black'}`}
                  >
                    Inventory & Pump parameters ({pumps.length})
                  </button>
                  <button 
                    onClick={() => setAdminTab('hero')}
                    className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wide rounded-t-lg transition-all ${adminTab === 'hero' ? 'bg-[#1A365D] text-white shadow-sm' : 'text-slate-500 hover:text-black'}`}
                  >
                    Hero Slides Configurator
                  </button>
                </div>

                {/* Sub cockpit content displays */}
                {adminTab === 'analytics' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
                    
                    {/* Live System Logs Feed */}
                    <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h3 className="font-bold text-slate-900">System Logs & Trace Logs</h3>
                        <Activity className="h-5 w-5 text-indigo-500" />
                      </div>

                      <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-2">
                        {activities.map((act) => (
                          <div key={act.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs flex justify-between items-start space-x-4">
                            <div className="space-y-1">
                              <span className={`inline-block px-1.5 py-0.5 rounded font-mono text-[9px] font-extrabold uppercase ${
                                act.type === 'inquiry_submitted' ? 'bg-emerald-100 text-emerald-800' :
                                act.type === 'admin_action' ? 'bg-rose-100 text-rose-800' :
                                act.type === 'chat_started' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-200 text-slate-800'
                              }`}>
                                {act.type}
                              </span>
                              <p className="text-slate-700 leading-normal font-medium">{act.detail}</p>
                            </div>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap font-mono">
                              {new Date(act.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Regional performance index map */}
                    <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h3 className="font-bold text-slate-900">Regional Distribution Index</h3>
                        <MapPin className="h-5 w-5 text-[#1A365D]" />
                      </div>

                      <div className="space-y-4">
                        {['Gujarat', 'Tamil Nadu', 'Maharashtra', 'Punjab', 'Karnataka'].map((state) => {
                          const stateLeads = leads.filter(l => l.location === state);
                          const totalVal = stateLeads.reduce((p, c) => p + c.value, 0);
                          const pct = leads.length > 0 ? Math.round((stateLeads.length / leads.length) * 100) : 0;
                          return (
                            <div key={state} className="space-y-1.5 text-xs text-slate-700">
                              <div className="flex justify-between font-bold">
                                <span>{state}</span>
                                <span>₹{(totalVal / 100000).toFixed(2)} Lakhs ({pct}%)</span>
                              </div>
                              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-[#1A365D] h-full" style={{ width: `${pct}%` }}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}

                {/* LEADS PANEL CONTAINER */}
                {adminTab === 'leads' && (
                  <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6 animate-fadeIn">
                    
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <h3 className="font-bold text-slate-900 font-sans">Leads Registry & Quotation pipeline</h3>
                      <span className="text-xs text-slate-400 font-mono">Real-time persistence</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs whitespace-no-wrap">
                        <thead>
                          <tr className="bg-[#0F172A] text-slate-200">
                            <th className="py-2.5 px-3 rounded-l">Date</th>
                            <th className="py-2.5 px-3">Contact</th>
                            <th className="py-2.5 px-3">Location</th>
                            <th className="py-2.5 px-3">Pump Needed</th>
                            <th className="py-2.5 px-3 text-right">Value (INR)</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 px-3 rounded-r text-center">Lifecycle Transition Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                          {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-slate-50 font-sans">
                              <td className="py-3 px-3 mt-1 text-slate-400 whitespace-nowrap">{lead.date.split('T')[0]}</td>
                              <td className="py-3 px-3">
                                <p className="font-extrabold text-slate-900">{lead.name}</p>
                                <p className="text-[10px] text-[#4B5563]">{lead.email} | {lead.phone}</p>
                                <p className="text-[10px] italic text-slate-400">{lead.company}</p>
                              </td>
                              <td className="py-3 px-3 whitespace-nowrap">{lead.location}</td>
                              <td className="py-3 px-3 max-w-[150px] overflow-hidden text-ellipsis">{lead.pumpName}</td>
                              <td className="py-3 px-3 text-right font-mono font-bold text-slate-950">₹{lead.value.toLocaleString('en-IN')}</td>
                              <td className="py-3 px-3">
                                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] tracking-wide ${
                                  lead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                                  lead.status === 'Contacted' ? 'bg-amber-150 text-amber-900 bg-amber-100' :
                                  lead.status === 'Closed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                }`}>
                                  {lead.status}
                                </span>
                              </td>
                              <td className="py-3 px-3 text-center">
                                <div className="flex items-center justify-center space-x-1.5">
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(lead.id, 'Contacted')}
                                    className="p-1.5 bg-yellow-105 text-yellow-850 bg-yellow-100 rounded font-bold hover:bg-yellow-200 uppercase text-[9px] cursor-pointer"
                                    title="Mark Contacted"
                                  >
                                    Contact
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(lead.id, 'Closed')}
                                    className="p-1.5 bg-green-150 text-green-800 bg-emerald-100 rounded font-bold hover:bg-emerald-200 uppercase text-[9px] cursor-pointer"
                                    title="Mark deal won"
                                  >
                                    Close Won
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(lead.id, 'Rejected')}
                                    className="p-1.5 bg-rose-100 text-rose-850 rounded font-bold hover:bg-red-200 uppercase text-[9px] cursor-pointer"
                                    title="Reject lead"
                                  >
                                    Reject
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* INVENTORY PARAMETERS PANEL */}
                {adminTab === 'inventory' && (
                  <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6 animate-fadeIn">
                    
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <div className="space-y-1">
                        <h3 className="font-bold text-slate-900 font-sans">Active Product Inventory Array</h3>
                        <p className="text-xs text-slate-500">Edit prices, replenish stock reserves, or add new submersible series.</p>
                      </div>
                      
                      <button 
                        onClick={() => {
                          setEditingPump({
                            category: 'borewell',
                            hp: 5,
                            phase: 'Three Phase',
                            applications: ['Agricultural Irrigation', 'Silt pumping'],
                            stock: 12,
                            price: 25000,
                            isFeatured: false,
                            voltage: '415V',
                            headRange: '30 - 120 m',
                            flowRate: '150 - 500 LPM',
                            outletSize: '2.5 inch'
                          });
                          setIsPumpModalOpen(true);
                        }}
                        className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add New Pump Product</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pumps.map((p) => (
                        <div key={p.id} className="p-5 border border-slate-200 rounded-xl space-y-4 relative bg-slate-50">
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-[9px] bg-slate-350 bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded font-extrabold uppercase">SWP-{p.id.toUpperCase()}</span>
                            <div className="flex space-x-1">
                              <button 
                                onClick={() => {
                                  setEditingPump(p);
                                  setIsPumpModalOpen(true);
                                }}
                                className="p-1 px-1.5 text-slate-600 hover:text-blue-600 bg-white rounded border border-slate-200 text-xs flex items-center space-x-1 cursor-pointer"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button 
                                onClick={() => handleDeletePump(p.id, p.name)}
                                className="p-1 px-1.5 text-rose-500 hover:text-rose-700 bg-white rounded border border-slate-200 text-xs flex items-center space-x-1 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-extrabold text-slate-900 text-base">{p.name}</h4>
                            <p className="text-slate-400 font-medium text-xs capitalize font-sans">Cat: {p.category} | {p.hp} HP</p>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-150 pt-3">
                            <div>
                              <span className="text-slate-400 font-semibold">Stock Pcs:</span>
                              <p className={`font-bold ${p.stock < 10 ? 'text-rose-650 font-extrabold text-rose-600' : 'text-slate-900'}`}>{p.stock} Units</p>
                            </div>
                            <div>
                              <span className="text-slate-400 font-semibold">INR Price:</span>
                              <p className="font-bold text-[#1A365D]">₹{p.price.toLocaleString('en-IN')}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* HOMEPAGE HERO SLIDER PARAMETERS PANEL */}
                {adminTab === 'hero' && (
                  <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6 animate-fadeIn">
                    
                    <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                      <div className="space-y-1">
                        <h3 className="font-bold text-slate-900 font-sans">Homepage Hero Slides Configurator</h3>
                        <p className="text-xs text-slate-500">Modify display layouts, badge text copy, and replace slider cover visual assets instantly.</p>
                      </div>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded font-extrabold uppercase font-mono">3 Different Layout Modes Injected</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Column: List of Slides */}
                      <div className="lg:col-span-4 space-y-3.5 text-sans">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Current Active Slide Nodes</span>
                        <div className="space-y-2">
                          {heroSlides.map((slide, sIdx) => (
                            <div 
                              key={slide.id}
                              onClick={() => {
                                // Select slide for editing!
                                setCurrentSlideIndex(sIdx);
                              }}
                              className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
                                currentSlideIndex === sIdx 
                                  ? 'bg-[#1A365D] text-white border-[#1A365D] shadow-md' 
                                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              <div className="space-y-1">
                                <p className="text-[10px] uppercase font-bold text-slate-450">Slide {sIdx + 1} - Layout: {slide.layout}</p>
                                <h4 className="font-extrabold text-xs truncate max-w-[180px]">{slide.title}</h4>
                              </div>
                              <ChevronRight className="h-4 w-4" />
                            </div>
                          ))}
                        </div>
                        <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 text-[11px] text-indigo-900 leading-normal">
                          <p><strong>Pro Tip:</strong> Setting layout to <strong>'left'</strong> renders a minimalist title block; <strong>'center'</strong> centers display assets; <strong>'right'</strong> populates industrial technical specification blocks.</p>
                        </div>
                      </div>

                      {/* Right Column: Editing Form */}
                      <div className="lg:col-span-8 bg-slate-50/50 border border-slate-200/80 p-5 rounded-2xl space-y-4 font-sans">
                        <div className="border-b border-slate-200 pb-2.5 flex justify-between items-center">
                          <h4 className="font-bold text-slate-800 text-sm">Editing Slide #{currentSlideIndex + 1} Parameters</h4>
                          <span className="text-[9px] font-mono font-bold text-slate-600 uppercase">ISI Approved Web Asset</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-[#4B5563]">
                          
                          <div className="space-y-1 md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Display Title Headline</label>
                            <input 
                              type="text"
                              value={heroSlides[currentSlideIndex]?.title || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].title = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                                logActivity('admin_action', `Updated slide ${currentSlideIndex + 1} title to: ${e.target.value}`);
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-800"
                            />
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Display Subtitle / Summary Spec Copy</label>
                            <textarea 
                              rows={2}
                              value={heroSlides[currentSlideIndex]?.subtitle || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].subtitle = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                                logActivity('admin_action', `Updated slide ${currentSlideIndex + 1} subtitle`);
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-800"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Header Badge (Visual Tag)</label>
                            <input 
                              type="text"
                              value={heroSlides[currentSlideIndex]?.badge || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].badge = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                                logActivity('admin_action', `Updated slide ${currentSlideIndex + 1} badge`);
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-800"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">CTA Button Action Text</label>
                            <input 
                              type="text"
                              value={heroSlides[currentSlideIndex]?.ctaText || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].ctaText = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-800"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Slide Layout Type</label>
                            <select
                              value={heroSlides[currentSlideIndex]?.layout || 'left'}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].layout = e.target.value as 'left' | 'center' | 'right';
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                                logActivity('admin_action', `Switched slide ${currentSlideIndex + 1} layout style to ${e.target.value}`);
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-805 text-slate-800 cursor-pointer"
                            >
                              <option value="left">Left Layout (Minimal, large hero actions)</option>
                              <option value="center">Center Layout (Spacious, bold symmetric displaying)</option>
                              <option value="right">Right Layout (Advanced Technical sidebars)</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Slide Visual Background Asset</label>
                            <select
                              value={heroSlides[currentSlideIndex]?.imageUrl || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].imageUrl = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                                logActivity('admin_action', `Updated slide ${currentSlideIndex + 1} background cover template`);
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-medium text-slate-800 cursor-pointer"
                            >
                              <option value="https://images.unsplash.com/photo-1542013936693-8848e5740a93?auto=format&fit=crop&q=80&w=1200">Preset: Deep Well Borehole installation (Industrial)</option>
                              <option value="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200">Preset: Engineering Foundry Testing Lab (Tech)</option>
                              <option value="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200">Preset: Agro Irrigation Flow (Agricultural)</option>
                              <option value="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200">Preset: Sump booster alloy installation (Precision)</option>
                            </select>
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold text-slate-700">Or Input Custom Image URL (Unsplash or CDN)</label>
                            <input 
                              type="text"
                              placeholder="e.g. https://images.unsplash.com/photo-xxxx..."
                              value={heroSlides[currentSlideIndex]?.imageUrl || ''}
                              onChange={(e) => {
                                const updated = [...heroSlides];
                                updated[currentSlideIndex].imageUrl = e.target.value;
                                setHeroSlides(updated);
                                localStorage.setItem('isp_hero_slides', JSON.stringify(updated));
                              }}
                              className="w-full bg-white border border-slate-250 p-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1A365D] font-mono text-slate-800"
                            />
                          </div>

                        </div>

                        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-start space-x-3 text-emerald-800 text-xs">
                          <Check className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-bold">Real-time Persistence Enabled</h5>
                            <p className="mt-0.5 text-emerald-700 text-[11px] leading-relaxed">Any changes made here are instantly serialized to database references. Go back to index view to see the dynamic slider refresh automatically!</p>
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* Primary Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 mt-20 pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-cyan-500 text-slate-900 p-2 rounded">
                <Waves className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg tracking-wider">STANDARD WATERTECH</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Standard Watertech India is a registered manufacturer of certified multi-stage submersible borewell motors, agricultural wells pump sets, and sewage cutter devices. Est. 1981.
            </p>
            <div className="text-xs text-cyan-400 font-mono">
              ★ Bureau of Indian Standards Bureau CM/L-8034947
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold text-slate-200 uppercase tracking-widest text-[11px]">Submersible Categories</h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li><button onClick={() => { setSelectedCategory('borewell'); setActiveTab('catalog'); }} className="hover:text-white transition-colors cursor-pointer">V4 & V6 Borewell Tubewells</button></li>
              <li><button onClick={() => { setSelectedCategory('openwell'); setActiveTab('catalog'); }} className="hover:text-white transition-colors cursor-pointer">Horizontal Openwell Submersibles</button></li>
              <li><button onClick={() => { setSelectedCategory('drainage'); setActiveTab('catalog'); }} className="hover:text-white transition-colors cursor-pointer">Silt & Sludge Sewage Dewatering</button></li>
              <li><button onClick={() => { setSelectedCategory('monoblock'); setActiveTab('catalog'); }} className="hover:text-white transition-colors cursor-pointer">Pressure Boosting Monoblocks</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs text-slate-400">
            <h4 className="font-bold text-slate-200 uppercase tracking-widest text-[11px] font-sans">Indian Logistics Hubs</h4>
            <p><strong>Ahmedabad (Gujarat Hub):</strong> Plot No 128/C GIDC Phase II, Naroda</p>
            <p><strong>Coimbatore (TN Foundry):</strong> Avinashi Industrial Estate Area</p>
            <p><strong>Kolhapur (MH Depot):</strong> MIDC Shiroli Complex</p>
          </div>

          <div className="md:col-span-2 space-y-3 text-xs text-slate-400">
            <h4 className="font-bold text-slate-200 uppercase tracking-widest text-[11px]">System Status</h4>
            <div className="space-y-2">
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-slate-800 px-3 py-1 rounded">
                ● Systems Secure
              </span>
              <p className="text-[10px]">Optimized for mobile connections in agri-zones.</p>
              <button 
                onClick={() => { setActiveTab('admin'); setAdminTab('analytics'); }} 
                className="mt-2 text-cyan-400 hover:underline inline-block text-[11px]"
              >
                🔐 Administrator Verification Portal
              </button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 space-y-2 md:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} Standard Watertech (India) Private Limited. All Rights Reserved. Matching Bureau of Indian Standards guidance specs.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of wholesale delivery</a>
            <a href="#" className="hover:text-slate-300">ISO 9001 Index</a>
          </div>
        </div>
      </footer>

      {/* ==================== LIVE CHAT WIDGET ==================== */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        {/* Chat Notification preview badge */}
        {!isChatOpen && hasNewChatNotification && (
          <div className="bg-[#1A365D] text-white p-3 rounded-lg shadow-xl mb-2 text-xs font-semibold select-none max-w-xs border border-cyan-800 flex items-center justify-between space-x-3 duration-500 animate-pulse">
            <span>🔴 Standard Live Support is active</span>
            <button onClick={(e) => { e.stopPropagation(); setHasNewChatNotification(false); }} className="hover:text-cyan-400">
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Chat window panel */}
        {isChatOpen ? (
          <div className="bg-white w-[340px] sm:w-[380px] h-[480px] rounded-2xl shadow-2xl border border-slate-350 flex flex-col justify-between overflow-hidden animate-slideUp">
            
            {/* Header */}
            <div className="bg-[#1A365D] text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="h-2 w-2 bg-emerald-400 rounded-full animate-ping"></div>
                <div>
                  <h3 className="font-extrabold text-sm font-sans tracking-wide">Jal-Doot Live Support</h3>
                  <p className="text-[10px] text-cyan-300 leading-none">Automated Hydraulic Matching</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Message Pane */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50 text-xs">
              {chatMessages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#1A365D] text-white rounded-br-none' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <p className={`text-[9px] mt-1 text-right leading-none ${msg.role === 'user' ? 'text-cyan-300' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Helper Suggestion Buttons */}
            <div className="p-2 bg-slate-100 border-t border-slate-200 flex space-x-1 overflow-x-auto whitespace-nowrap text-[10px] text-slate-600">
              <button 
                onClick={() => setChatInput('Show me agricultural 3-phase pump prices.')}
                className="bg-white px-2 py-1 rounded-full border border-slate-300 hover:border-[#1A365D]"
              >
                🌾 Farm Pump Price
              </button>
              <button 
                onClick={() => setChatInput('What is the standard dynamic warranty?')}
                className="bg-white px-2 py-1 rounded-full border border-slate-300 hover:border-[#1A365D]"
              >
                🛡️ Warranty Policy
              </button>
              <button 
                onClick={() => setChatInput('Request callback for Gujarat region.')}
                className="bg-white px-2 py-1 rounded-full border border-slate-300 hover:border-[#1A365D]"
              >
                📞 Request Callback
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
              <input 
                type="text" 
                placeholder="Type specs, e.g., 5 HP single phase..." 
                className="flex-grow bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#1A365D]"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button 
                type="submit"
                className="p-2.5 bg-[#1A365D] hover:bg-[#1E3A63] text-white rounded-xl transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

          </div>
        ) : (
          /* Float button */
          <button 
            id="chat-toggle-widget"
            onClick={() => { setIsChatOpen(true); setHasNewChatNotification(false); }}
            className="p-4 bg-[#1A365D] hover:bg-[#2563EB] text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer relative hover:scale-105 duration-200 animate-bounce"
          >
            <MessageSquare className="h-6 w-6 text-white" />
            <span className="absolute top-0 right-0 h-3.5 w-3.5 bg-rose-500 rounded-full border border-white flex items-center justify-center text-[8px] font-black">1</span>
          </button>
        )}

      </div>

      {/* ==================== FLOATING COMPLEX COMPARISON SPECS TRAY ==================== */}
      {comparePumpIds.length > 0 && activeTab === 'catalog' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-white px-5 py-4 rounded-2xl shadow-2xl flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0 sm:space-x-8 z-50 animate-slideUp font-sans w-[92%] sm:w-auto sm:max-w-4xl">
          <div className="flex items-center space-x-3.5">
            <div className="p-2 bg-indigo-600 rounded-xl text-white">
              <Sliders className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div>
              <h4 className="font-bold text-xs font-sans text-slate-105 uppercase tracking-wider">Hydraulic Specs Match Tray</h4>
              <p className="text-[10px] text-slate-400 font-sans">{comparePumpIds.length} / 3 multi-stage models selected</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {comparePumpIds.map(cid => {
              const matchedPump = pumps.find(p => p.id === cid);
              return (
                <span key={cid} className="inline-flex items-center space-x-1.5 bg-slate-850 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg text-[10px] text-cyan-300 font-mono">
                  <span>{matchedPump ? matchedPump.name : cid}</span>
                  <button 
                    onClick={() => setComparePumpIds(prev => prev.filter(id => id !== cid))}
                    className="text-slate-400 hover:text-rose-400 bg-transparent border-0 cursor-pointer p-0 font-bold ml-1 text-xs"
                    title="Remove from comparison queue"
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => {
                setComparePumpIds([]);
                setIsCompareModalOpen(false);
              }}
              className="px-3 py-1.5 bg-transparent hover:bg-slate-800 text-[10px] font-bold rounded-lg border border-slate-700 text-slate-350 transition-colors cursor-pointer"
            >
              Reset Tray
            </button>
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-[10px] uppercase rounded-lg shadow-lg transition-all cursor-pointer border-0"
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>
      )}

      {/* ==================== MULTI-PRODUCT COMPARISON OVERLAY MODAL ==================== */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-205 overflow-hidden animate-slideUp flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-[#1A365D] text-white p-5 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center space-x-2.5">
                <Sliders className="h-5 w-5 text-cyan-400" />
                <div>
                  <h3 className="font-extrabold text-base tracking-tight font-sans">Submersible Specifications Side-by-Side</h3>
                  <p className="text-[10px] text-slate-300">Evaluating multi-stage engine parameters under BEE 5-star conditions</p>
                </div>
              </div>
              <button 
                onClick={() => setIsCompareModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded hover:bg-white/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body: Specs Matrix Container */}
            <div className="p-6 overflow-y-auto space-y-6 font-sans">
              {comparePumpIds.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  No pumps in comparison registry. Go back and select up to 3 submersible pumps.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Attributes Label Column (hidden on mobile, takes 3 cols on desktop) */}
                    <div className="hidden md:block md:col-span-3 space-y-4 self-end pb-12 font-bold text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">SPEC / MODEL NAME</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Estimated Price (FOB)</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Rating Output (HP)</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Phase Mode</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Voltage Range</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Output Outlet Pipe</div>
                      <div className="h-10 flex items-center border-b border-gray-200 border-slate-100 pr-2">Head Lift Range</div>
                      <div className="h-10 flex items-center pr-2">Peak Discharge Flow</div>
                    </div>

                    {/* Columns representing selected pumps */}
                    <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {comparePumpIds.map(cid => {
                        const compPump = pumps.find(p => p.id === cid);
                        if (!compPump) return null;

                        return (
                          <div key={cid} className="bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between font-sans shadow-sm text-xs transition-colors">
                            
                            {/* Pump Header Card Block */}
                            <div className="border-b border-slate-200 pb-3 mb-3 text-center">
                              <span className="text-[9px] bg-slate-900 text-white px-2 py-0.5 rounded font-extrabold uppercase font-mono">{compPump.category}</span>
                              <h4 className="font-extrabold text-slate-900 mt-2 text-sm leading-tight h-8 flex items-center justify-center">{compPump.name}</h4>
                              <p className="text-[10px] text-slate-400 font-mono mt-1">SWP-{compPump.id.toUpperCase()}</p>
                            </div>

                            {/* Pump specs listing */}
                            <div className="space-y-2 text-slate-700 leading-relaxed font-sans mb-4">
                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Ex-Works Rate:</span>
                                <span className="font-black text-slate-900 md:text-sm">₹{compPump.price.toLocaleString('en-IN')}</span>
                              </div>

                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">HP Output:</span>
                                <span className="font-bold text-slate-800">{compPump.hp} HP / {Math.round(compPump.hp * 0.745 * 10) / 10} kW</span>
                              </div>

                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Phase Setup:</span>
                                <span className="font-semibold text-slate-900">{compPump.phase}</span>
                              </div>

                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Voltage Setup:</span>
                                <span className="font-mono text-slate-705 text-slate-700">{compPump.voltage}</span>
                              </div>

                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Discharge Aperture:</span>
                                <span className="font-medium text-slate-800">{compPump.outletSize}</span>
                              </div>

                              <div className="flex md:block justify-between border-b border-slate-100 pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Lift Height Range:</span>
                                <span className="font-bold text-emerald-600">{compPump.headRange}</span>
                              </div>

                              <div className="flex md:block justify-between pb-1 h-auto md:h-10">
                                <span className="md:hidden font-bold text-slate-400 uppercase text-[9px] tracking-wider pr-2">Water Flow Rate:</span>
                                <span className="font-mono font-bold text-indigo-600">{compPump.flowRate}</span>
                              </div>
                            </div>

                            {/* Direct Quote call-to-action button */}
                            <div className="border-t border-slate-100 pt-3 flex flex-col space-y-1.5">
                              <button
                                onClick={() => {
                                  setIsCompareModalOpen(false);
                                  handleInquireForPump(compPump);
                                }}
                                className="w-full bg-[#1A365D] text-white hover:bg-[#2B4B75] py-2.5 px-3 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer border-0"
                              >
                                Request Quote Now
                              </button>
                              <button
                                onClick={() => setComparePumpIds(prev => prev.filter(id => id !== cid))}
                                className="w-full text-[10px] text-rose-600 hover:underline hover:bg-rose-50 py-1.5 rounded-md cursor-pointer border-0 bg-transparent uppercase font-bold"
                              >
                                Remove SKU
                              </button>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-5 bg-slate-50 border-t border-slate-200 flex space-x-3 justify-end text-sm flex-shrink-0">
              <button 
                onClick={() => setIsCompareModalOpen(false)}
                className="px-4 py-2 border border-slate-350 text-slate-600 font-bold rounded-lg hover:border-slate-400 cursor-pointer"
              >
                Close Spec Modal
              </button>
              <button 
                onClick={() => {
                  setComparePumpIds([]);
                  setIsCompareModalOpen(false);
                }}
                className="px-5 py-2 hover:bg-slate-200 text-rose-600 font-bold rounded-lg hover:underline transition-colors cursor-pointer border-0 bg-transparent text-xs"
              >
                Clear Selected Compare Queue
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ==================== PRODUCT SPECS DEEP MODAL ==================== */}
      {selectedPumpForSpecs && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-slideUp">
            
            {/* Modal Header */}
            <div className="bg-[#1A365D] text-white p-5 flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 text-[9px] bg-cyan-500 text-slate-900 rounded font-bold uppercase">{selectedPumpForSpecs.category}</span>
                <h3 className="font-bold text-lg mt-1">{selectedPumpForSpecs.name} Specifications</h3>
              </div>
              <button 
                onClick={() => setSelectedPumpForSpecs(null)}
                className="text-white/80 hover:text-white p-1 rounded"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Specs Table */}
            <div className="p-6 space-y-4 text-xs text-slate-700">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center space-x-3">
                <div className="h-10 w-10 bg-[#1A365D]/10 text-[#1A365D] rounded-full flex items-center justify-center">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Bureau of Indian Standards Approved</h4>
                  <p className="text-[10px] text-slate-400 font-sans">Guaranteed hydraulic durability under wide operating temperatures.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-150 pt-2 font-sans">
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Rating (HP / kW)</span>
                  <p className="font-extrabold text-slate-900 font-sans">{selectedPumpForSpecs.hp} HP / {Math.round(selectedPumpForSpecs.hp * 0.745 * 10) / 10} kW</p>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Electrical Input</span>
                  <p className="font-extrabold text-slate-900 font-sans">{selectedPumpForSpecs.phase} (50Hz AC)</p>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Voltage Range</span>
                  <p className="font-extrabold text-slate-900 font-sans">{selectedPumpForSpecs.voltage}</p>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Discharge Size</span>
                  <p className="font-extrabold text-slate-900 font-sans">{selectedPumpForSpecs.outletSize}</p>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Head Rating</span>
                  <p className="font-extrabold text-emerald-600 font-sans">{selectedPumpForSpecs.headRange}</p>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-[#4B5563] block font-semibold mb-0.5">Peak Flow Rate</span>
                  <p className="font-extrabold text-[#1A365D] font-mono">{selectedPumpForSpecs.flowRate}</p>
                </div>
              </div>

              {/* Applications segment */}
              <div className="pt-2">
                <span className="text-[#4B5563] font-bold block mb-1">Approved Sector Utility</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPumpForSpecs.applications.map((app, index) => (
                    <span key={index} className="bg-[#1A365D]/10 text-[#1A365D] font-bold px-2 py-1 rounded font-sans">
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal CTA footer */}
            <div className="p-5 bg-slate-50 border-t border-slate-200 flex space-x-3 justify-end text-sm">
              <button 
                onClick={() => setSelectedPumpForSpecs(null)}
                className="px-4 py-2 border border-slate-350 text-slate-600 font-semibold rounded-lg hover:border-slate-400 cursor-pointer"
              >
                Close Spec Sheet
              </button>
              <button 
                onClick={() => {
                  const target = selectedPumpForSpecs;
                  setSelectedPumpForSpecs(null);
                  handleInquireForPump(target);
                }}
                className="px-5 py-2 bg-[#1A365D] text-white font-bold rounded-lg hover:bg-slate-850 transition-colors cursor-pointer"
              >
                Inquire For Standard-SWP-{selectedPumpForSpecs.id.toUpperCase()}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ==================== INVENTORY CRUD EDIT/ADD MODAL ==================== */}
      {isPumpModalOpen && editingPump && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-slideUp">
            
            <div className="bg-[#0F172A] text-white p-5 flex items-center justify-between">
              <h3 className="font-bold text-lg">{editingPump.id ? 'Modify Product Parameters' : 'Add New Pump SKU'}</h3>
              <button 
                onClick={() => { setIsPumpModalOpen(false); setEditingPump(null); }}
                className="text-white/80 hover:text-white p-1 rounded"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSavePump} className="p-6 space-y-4 text-xs font-semibold text-slate-700">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4B5563] mb-1">Product Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.name || ''}
                    onChange={(e) => setEditingPump({ ...editingPump, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Category Classification</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.category || 'borewell'}
                    onChange={(e) => setEditingPump({ ...editingPump, category: e.target.value as any })}
                  >
                    <option value="borewell">Borewell Submersible</option>
                    <option value="openwell">Openwell Submersible</option>
                    <option value="drainage">Sewerage & Dewatering</option>
                    <option value="monoblock">Domestic Lift Monoblock</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#4B5563] mb-1">HP Rating</label>
                  <input 
                    type="number" 
                    step="0.5" 
                    required 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.hp || 5}
                    onChange={(e) => setEditingPump({ ...editingPump, hp: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Phase Input</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.phase || 'Three Phase'}
                    onChange={(e) => setEditingPump({ ...editingPump, phase: e.target.value as any })}
                  >
                    <option value="Single Phase">Single Phase</option>
                    <option value="Three Phase">Three Phase</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Voltage Rating</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.voltage || '415V'}
                    onChange={(e) => setEditingPump({ ...editingPump, voltage: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#4B5563] mb-1">Head lift Range (m)</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.headRange || '30 - 120 m'}
                    onChange={(e) => setEditingPump({ ...editingPump, headRange: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Flow Rate Discharge (LPM)</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.flowRate || '100 - 500 LPM'}
                    onChange={(e) => setEditingPump({ ...editingPump, flowRate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[#4B5563] mb-1">Stock reserve</label>
                  <input 
                    type="number" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.stock || 15}
                    onChange={(e) => setEditingPump({ ...editingPump, stock: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Ex-works Price (INR)</label>
                  <input 
                    type="number" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded font-mono font-bold" 
                    value={editingPump.price || 25000}
                    onChange={(e) => setEditingPump({ ...editingPump, price: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-[#4B5563] mb-1">Outlet Size</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-300 p-2 rounded" 
                    value={editingPump.outletSize || '2.5 inch'}
                    onChange={(e) => setEditingPump({ ...editingPump, outletSize: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-2 text-xs">
                <button 
                  type="button" 
                  onClick={() => { setIsPumpModalOpen(false); setEditingPump(null); }}
                  className="px-4 py-2 border border-slate-300 rounded font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-slate-900 border border-slate-300 text-white rounded font-bold hover:bg-slate-800 cursor-pointer"
                >
                  Save Parameter Specs
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
