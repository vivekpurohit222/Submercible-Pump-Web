import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, ChevronDown, Send, Bot, User, Check, Wrench, Sparkles } from 'lucide-react';
import { SubmersiblePump, Lead, Message } from '../types';
import { getPumps, logActivity, getLeads, saveLeads } from '../data';

interface ChatWidgetProps {
  onNewInquiryFromChat: () => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ onNewInquiryFromChat }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "Namaste! I am Sujal, Bharat Kirloskar's digital support engineer. I can instantly assist with technical dimensions, recommend the absolute standard HP based on your borewell depth, or generate custom commercial quotations. How may I assist you today?",
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [catalog, setCatalog] = useState<SubmersiblePump[]>([]);
  
  // Lead collection flow inside live chat
  const [leadFlowStep, setLeadFlowStep] = useState<'none' | 'name' | 'phone' | 'state' | 'submitting'>('none');
  const [tempLeadData, setTempLeadData] = useState<{ name: string; phone: string; state: string; pumpId: string; pumpName: string }>({
    name: '',
    phone: '',
    state: 'Gujarat',
    pumpId: '',
    pumpName: ''
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCatalog(getPumps());
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const toggleChat = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      logActivity('chat_started', 'Visitor initiated conversation with live chat assistant.');
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText('');

    // Append User Message
    const userMsg: Message = {
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);

    // Handle flow if we are in lead capture pipeline
    if (leadFlowStep !== 'none') {
      processLeadFlow(userText);
      return;
    }

    // Process general intent
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let responseText = '';

      if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('namaste')) {
        responseText = "Hello! Tell me about your water lifting requirement. Are you drilling a new borewell, clearing a municipal dewatering drainage sump, or distributing water across high agricultural fields?";
      } else if (lower.includes('borewell') || lower.includes('deep well') || lower.includes('depth') || lower.includes('feet')) {
        // Suggest borewell match
        const matchingPumps = catalog.filter(p => p.category === 'borewell');
        responseText = "For deep borewells, we feature our premium KP4 Stainless Steel Multistage series (available in 3 HP, 5 HP, or and 7.5 HP designs). They safely operate with leaded bronze bushes to prevent mud erosion. Would you like me to map the exact HP based on your well's depth? (Type 'calculate depth' or specify the feet).";
      } else if (lower.includes('drainage') || lower.includes('sewage') || lower.includes('slurry') || lower.includes('dirty')) {
        responseText = "For municipal drainage or slurry dewatering, our specialized non-clog cutter and dewatering submersibles are optimal. They run with standard cooling jackets so the motor survives dry runs. I can recommend our 'Kirloskar Slurry Force' model. Would you like to request a bulk quote?";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('msrp') || lower.includes('quote') || lower.includes('buy')) {
        // Attempt to trigger lead flow
        responseText = "I can immediately register a commercial quotation and draft custom technical blueprints for your site. Let's start! What is your full name?";
        setLeadFlowStep('name');
        setMessages(prev => [...prev, {
          role: 'model',
          content: responseText,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
        }]);
        return;
      } else if (lower.includes('contact') || lower.includes('call') || lower.includes('phone') || lower.includes('sales')) {
        responseText = "Our sales engineers can be reached directly at toll-free: 1800-419-5435. You can also specify your details here to receive stamped technical quotations on your email. Shall we begin registering your quote?";
      } else {
        // General fallback search in catalog
        const matches = catalog.filter(p => 
          lower.includes(p.name.toLowerCase()) || 
          lower.includes(p.category) ||
          p.applications.some(app => lower.includes(app.toLowerCase()))
        );

        if (matches.length > 0) {
          const match = matches[0];
          responseText = `I found a matching model inside our index: ${match.name} (${match.hp} HP). It features: Head capacity of ${match.headRange}, designed for ${match.applications.join(', ')}. Standard MSRP: ₹${match.price.toLocaleString('en-IN')}. Would you like me to register a B2B quote for this specific pump?`;
          setTempLeadData(prev => ({ ...prev, pumpId: match.id, pumpName: `${match.name} (${match.hp} HP)` }));
        } else {
          responseText = "Understood. Our submersible line comprises single-phase domestic monoblocks up to 15 HP high-discharge industrial castings. Tell me more about your required outlet size or power phase, and I will recommend the absolute standard model.";
        }
      }

      setMessages(prev => [...prev, {
        role: 'model',
        content: responseText,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      }]);

    }, 700);
  };

  // Chat-based quote lead flow processor
  const processLeadFlow = (input: string) => {
    setTimeout(() => {
      let responseText = '';
      const step = leadFlowStep;

      if (step === 'name') {
        setTempLeadData(prev => ({ ...prev, name: input }));
        setLeadFlowStep('phone');
        responseText = `Dhanyawad Ramesh, thank you ${input}. What is your 10-digit mobile phone number so our local dealer/foundry sales office can contact you?`;
      } else if (step === 'phone') {
        setTempLeadData(prev => ({ ...prev, phone: input }));
        setLeadFlowStep('state');
        responseText = "Excellent. Which Indian State or region is this pump going to be installed? (e.g., Gujarat, Punjab, Maharashtra...)";
      } else if (step === 'state') {
        const finalizedData = { ...tempLeadData, state: input };
        setTempLeadData(finalizedData);
        setLeadFlowStep('submitting');
        
        // Finalize custom lead registry
        const assignedPump = catalog.find(p => p.id === finalizedData.pumpId) || catalog[0];
        
        const newLead: Lead = {
          id: 'chat-lead-' + Date.now(),
          date: new Date().toISOString(),
          name: finalizedData.name,
          email: `${finalizedData.name.toLowerCase().replace(/[^a-z0-9]+/g, '')}@chat.bharatkirloskar.in`,
          phone: finalizedData.phone,
          company: 'Live Chat Lead',
          location: finalizedData.state,
          pumpId: assignedPump.id,
          pumpName: `${assignedPump.name} (${assignedPump.hp} HP)`,
          message: `Inquiry submitted via Live Chat with Sujal Assistant. Buyer water lifting description: "Sujal chat consultation complete. Requires verified pricing draft."`,
          status: 'New',
          value: assignedPump.price
        };

        const currentLeads = getLeads();
        saveLeads([newLead, ...currentLeads]);
        logActivity('inquiry_submitted', `Instant quotation registered in Chat for: ${finalizedData.name} (${finalizedData.state})`);
        
        // Trigger parent sync
        onNewInquiryFromChat();

        responseText = `✨ Congratulations ${finalizedData.name}! ✨ Your technical inquiry has been indexed. I have matched you to custom model: ${assignedPump.name} (Dealer Price: ₹${assignedPump.price.toLocaleString('en-IN')}). Our Sales Representative from our local ${finalizedData.state} warehouse will call you within 2 hours. Have a great day!`;
        setLeadFlowStep('none');
      }

      setMessages(prev => [...prev, {
        role: 'model',
        content: responseText,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      }]);

    }, 600);
  };

  const handleQuickOption = (option: string) => {
    // Inject user message
    const userMsg: Message = {
      role: 'user',
      content: option,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      let responseText = '';
      if (option === 'Calculate Well Depth') {
        responseText = "Excellent. To calculate, please enter your estimated borewell depth in feet or meters (e.g. '180 feet' or '300 ft').";
      } else if (option === 'Request Catalog Pricing') {
        responseText = "I can immediately register a commercial quotation and draft custom technical blueprints for your site. Let's start! What is your full name?";
        setLeadFlowStep('name');
      } else if (option === 'Check Low Voltage Performance') {
        responseText = "Understood. Our submersibles are wound with dual insulated high-grade copper wires (+10% / -15% voltage tolerance to withstand severe agricultural grid drops down to 320V. Single-phase models run safely inside 180V-240V grids. Can I recommend a standard model for your area?";
      }

      setMessages(prev => [...prev, {
        role: 'model',
        content: responseText,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-['Plus_Jakarta_Sans'] text-xs font-semibold select-none">
      
      {/* 1. Floating Support Launcher Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          id="chat-widget-launcher"
          className="bg-amber-600 hover:bg-amber-700 text-white rounded-full p-3.5 shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-[#c2410c]/30"
        >
          <div className="relative">
            <MessageSquare className="w-5.5 h-5.5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border border-white animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border border-white" />
          </div>
          <span className="text-xs font-bold leading-none pr-1 uppercase tracking-wider font-['Space_Grotesk']">
            Sujal (Online)
          </span>
        </button>
      )}

      {/* 2. Interactive Chat Window Dialog */}
      {isOpen && (
        <div 
          id="chat-widget-window"
          className="bg-[#111112] w-[350px] sm:w-[380px] h-[520px] rounded-2xl flex flex-col justify-between overflow-hidden shadow-2xl border border-gray-850 animate-in fade-in slide-in-from-bottom-6 duration-300"
        >
          {/* Top Header bar */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-base">
                🤖
              </div>
              <div>
                <strong className="block text-xs font-extrabold font-['Space_Grotesk'] tracking-tight">Sujal • Technical Assistant</strong>
                <span className="text-[9px] text-amber-100 font-mono flex items-center gap-1 leading-none uppercase mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block animate-pulse" /> Live Regional Queue
                </span>
              </div>
            </div>

            <button 
              onClick={toggleChat}
              className="text-white hover:text-amber-100 p-1.5 rounded hover:bg-white/10 transition-colors"
              title="Minimize chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages display stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin bg-[#09090a]">
            {messages.map((msg, i) => {
              const isBot = msg.role === 'model';
              return (
                <div key={i} className={`flex gap-2 ${isBot ? 'justify-start' : 'justify-end'}`}>
                  {isBot && (
                    <div className="w-6 h-6 rounded-full bg-amber-950/80 border border-amber-900 text-[11px] text-amber-500 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div className={`max-w-[80%] rounded-xl p-3 leading-relaxed text-[11.5px] ${
                    isBot 
                      ? 'bg-[#18181b] text-gray-300 border border-gray-850' 
                      : 'bg-amber-600 text-white rounded-br-none shadow'
                  }`}>
                    <p className="whitespace-pre-line">{msg.content}</p>
                    <span className="text-[8px] text-gray-500 font-mono block text-right mt-1.5">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Core Lead Flow Status Indicator or Quick option prompts */}
          <div className="px-4 py-2 bg-[#18181c]/50 border-t border-gray-850/60 text-[10px]">
            {leadFlowStep !== 'none' ? (
              <div className="text-amber-450 animate-pulse font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3 h-3" /> Registration Step: [Assigning {leadFlowStep.toUpperCase()}]
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 py-0.5">
                <button
                  type="button"
                  onClick={() => handleQuickOption('Calculate Well Depth')}
                  className="bg-[#18181b] border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 px-2 py-1 rounded text-[10px] cursor-pointer"
                >
                  ⚡ Calculate Depth HP
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickOption('Request Catalog Pricing')}
                  className="bg-[#18181b] border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 px-2 py-1 rounded text-[10px] cursor-pointer"
                >
                  📥 Request Quote
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickOption('Check Low Voltage Performance')}
                  className="bg-[#18181b] border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 px-2 py-1 rounded text-[10px] cursor-pointer"
                >
                  🔌 Fluctuation Guard
                </button>
              </div>
            )}
          </div>

          {/* Typing Message form footer */}
          <form onSubmit={handleSendMessage} className="p-3 bg-[#111112] border-t border-gray-850 flex gap-2">
            <input
              type="text"
              placeholder={leadFlowStep !== 'none' ? "Type answer here..." : "Ask technical questions..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-[#1c1c1e] text-xs font-semibold text-white border border-gray-800 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
            />
            <button
              type="submit"
              className="bg-amber-600 hover:bg-amber-700 text-white rounded p-2 text-xs font-bold font-['Space_Grotesk'] flex items-center justify-center cursor-pointer active:scale-95 transition-all shrink-0"
              title="Submit message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
