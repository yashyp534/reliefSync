import { useState } from 'react';
import { Send, Users, Megaphone, Search, MoreVertical, Phone, Video, Paperclip } from 'lucide-react';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Communication</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time coordination with field agents and NGOs.</p>
        </div>
      </div>

      <div className="flex-1 card overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/30">
          <div className="p-4 border-b border-slate-200 flex gap-2 bg-white">
            <button 
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'chat' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
            >
              <Users className="w-4 h-4" /> Chats
            </button>
            <button 
              onClick={() => setActiveTab('broadcast')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'broadcast' ? 'bg-slate-100 text-brand-orange' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
            >
              <Megaphone className="w-4 h-4" /> Broadcasts
            </button>
          </div>

          <div className="p-4 border-b border-slate-200 relative bg-white">
             <Search className="w-4 h-4 text-slate-400 absolute left-7 top-1/2 -translate-y-1/2" />
             <input type="text" placeholder="Search contacts..." className="input-field pl-9 py-2" />
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Contact List */}
            {[
              { name: 'Red Cross Relief Team', role: 'NGO Partner', time: '10:42 AM', unread: 2, online: true, img: 'RC' },
              { name: 'NDRF Battalion 4', role: 'Government Unit', time: '09:15 AM', unread: 0, online: true, img: 'ND' },
              { name: 'Care India HQ', role: 'NGO Partner', time: 'Yesterday', unread: 0, online: false, img: 'CI' },
              { name: 'Sector 4 Coordination', role: 'Group • 12 Members', time: 'Yesterday', unread: 0, online: false, img: 'S4' },
            ].map((contact, i) => (
              <div key={i} className={`p-4 border-b border-slate-100 cursor-pointer transition-colors hover:bg-slate-100 flex gap-3 ${i === 0 ? 'bg-blue-50/50' : ''}`}>
                <div className="relative">
                   <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                      {contact.img}
                   </div>
                   {contact.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                   )}
                </div>
                <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-start mb-0.5">
                     <h4 className="text-sm font-semibold text-slate-900 truncate">{contact.name}</h4>
                     <span className="text-[10px] text-slate-500 whitespace-nowrap ml-2 mt-0.5">{contact.time}</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <p className="text-xs text-slate-500 truncate pr-4">{contact.role}</p>
                     {contact.unread > 0 && (
                       <span className="w-4 h-4 bg-brand-blue text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                         {contact.unread}
                       </span>
                     )}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white min-w-0">
          {/* Header */}
          <div className="h-[73px] border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                  RC
               </div>
              <div>
                <h3 className="font-semibold text-slate-900 tracking-tight leading-tight">Red Cross Relief Team</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
               <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Phone className="w-4 h-4" /></button>
               <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Video className="w-5 h-5" /></button>
               <div className="w-px h-5 bg-slate-200 mx-1"></div>
               <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><MoreVertical className="w-5 h-5" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/50">
             <div className="text-center">
                 <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">Today</span>
             </div>

            {/* Incoming */}
            <div className="flex gap-3 max-w-lg">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                RC
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1 ml-1">
                   <span className="text-sm font-semibold text-slate-900">Red Cross</span>
                   <span className="text-[10px] text-slate-500">10:40 AM</span>
                </div>
                <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm">
                  <p className="text-sm text-slate-700 leading-relaxed">We have reached Sector 4. Setting up the medical camp now. Requesting additional stretchers if possible.</p>
                </div>
              </div>
            </div>

            {/* Outgoing */}
            <div className="flex gap-3 max-w-lg ml-auto flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm">
                A
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1 mr-1 justify-end">
                   <span className="text-[10px] text-slate-500">10:42 AM</span>
                   <span className="text-sm font-semibold text-slate-900">You</span>
                </div>
                <div className="bg-brand-blue text-white px-4 py-3 rounded-2xl rounded-tr-none shadow-sm">
                  <p className="text-sm leading-relaxed">Copy that. Disptaching a supply truck with 15 stretchers to your location. Estimated ETA is 30 minutes.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-200 bg-white">
            <div className="flex items-center gap-2">
              <button className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0">
                 <Paperclip className="w-5 h-5" />
              </button>
              <input 
                type="text" 
                placeholder="Message Red Cross Relief Team..." 
                className="input-field py-2.5"
              />
              <button className="bg-brand-blue hover:bg-[#152e6d] text-white p-2.5 rounded-lg transition-colors shadow-sm shrink-0 flex items-center justify-center">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;
