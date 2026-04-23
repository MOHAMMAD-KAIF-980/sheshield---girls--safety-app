import { useState } from 'react';
import { BookOpen, Map, PhoneCall, HeartHandshake, X, ChevronRight, Info, Shield, ExternalLink, Siren } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SafetyResources() {
  const [activeResource, setActiveResource] = useState<string | null>(null);

  const resources = [
    {
      id: 'guides',
      title: 'Emergency Guides',
      desc: 'Step-by-step actions for critical situations',
      icon: <BookOpen size={20} />,
      color: 'bg-primary/10 text-primary'
    },
    {
      id: 'map',
      title: 'Safe Map',
      desc: 'Find nearby police stations & verified safe zones',
      icon: <Map size={20} />,
      color: 'bg-safe/10 text-safe'
    },
    {
      id: 'counseling',
      title: 'Counseling',
      desc: 'Connection to support groups & counselors',
      icon: <HeartHandshake size={20} />,
      color: 'bg-purple-500/10 text-purple-400'
    },
    {
      id: 'hotlines',
      title: 'Hotlines',
      desc: 'Quick access to all national helplines',
      icon: <PhoneCall size={20} />,
      color: 'bg-secondary/10 text-secondary'
    }
  ];

  const renderResourceContent = () => {
    switch (activeResource) {
      case 'guides':
        return (
          <div className="space-y-6">
            {[
              { title: 'Suspicious Behavior/Stalking', logs: ['Change your route immediately.', 'Move to a high-density public area.', 'Alert a nearby shopkeeper or security.', 'Activate "Safe Walk" feature in SheShield.'] },
              { title: 'Verbal Harassment', logs: ['Maintain a confident posture.', 'Do not initiate target-engagement.', 'Document audio if safe to do so.', 'Notify transit authorities immediately.'] },
              { title: 'Physical Threat', logs: ['Trigger SOS Protocol immediately.', 'Target eyes, throat, or groin for evasion.', 'Shout "FIRE" instead of "HELP" to attract more attention.', 'Locate nearest Safe Node on map.'] }
            ].map((section, idx) => (
              <div key={idx} className="bg-white/5 rounded-2xl p-5 border border-white/5">
                <h6 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4 flex items-center gap-2">
                  <Shield size={12} />
                  {section.title}
                </h6>
                <ul className="space-y-3">
                  {section.logs.map((log, lIdx) => (
                    <li key={lIdx} className="flex gap-3 items-start">
                      <div className="w-1 h-1 rounded-full bg-white/20 mt-1.5 shrink-0" />
                      <span className="text-[11px] font-bold text-white/60 tracking-wider uppercase leading-snug">{log}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      case 'map':
        return (
          <div className="space-y-6">
            <div className="h-48 bg-zinc-900 rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:20px_20px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 rounded-full border-2 border-primary/20 animate-ping" />
                 <div className="absolute w-32 h-32 rounded-full border-2 border-blue-500/10 animate-[ping_4s_linear_infinite]" />
              </div>
              <div className="relative z-10 text-center">
                <Map size={32} className="text-primary mb-2 mx-auto" />
                <span className="text-[9px] font-black tracking-[0.4em] text-white/40 uppercase">Scanning Verified Nodes...</span>
              </div>
            </div>
            <div className="space-y-3">
              <h6 className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Verified Nodes Nearby</h6>
              {[
                { name: 'District Police HQ', dist: '0.4 KM', type: 'Primary' },
                { name: 'Aurora Transit Metro', dist: '1.2 KM', type: 'Safe Zone' },
                { name: 'Guardian Community Hub', dist: '2.1 KM', type: 'Support' }
              ].map((node, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div>
                    <h5 className="text-[11px] font-black text-white italic uppercase tracking-widest">{node.name}</h5>
                    <span className="text-[9px] text-white/20 font-bold uppercase tracking-widest leading-loose">{node.dist} • {node.type}</span>
                  </div>
                  <ChevronRight size={14} className="text-white/20" />
                </div>
              ))}
            </div>
          </div>
        );
      case 'counseling':
        return (
          <div className="space-y-6">
            <div className="p-6 bg-purple-500/10 rounded-3xl border border-purple-500/20 text-center">
              <HeartHandshake size={32} className="text-purple-400 mx-auto mb-4" />
              <h5 className="text-lg font-black text-white uppercase italic tracking-tighter">You Are Not Alone</h5>
              <p className="text-[10px] text-purple-400/60 font-bold uppercase tracking-widest mt-2 leading-relaxed">Secure, anonymous connection to certified SheShield counselors available 24/7.</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[
                { name: 'Trauma Support Unit', detail: 'Immediate crisis intervention', action: 'Connect Now' },
                { name: 'Legal Advocacy', detail: 'Rights & legal guidance', action: 'Request File' }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                  <div>
                    <h5 className="text-[11px] font-black text-white uppercase tracking-widest">{item.name}</h5>
                    <p className="text-[9px] text-white/30 font-bold uppercase tracking-widest mt-1 italic">{item.detail}</p>
                  </div>
                  <button className="px-4 py-2 bg-purple-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-purple-500/20">
                    {item.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'hotlines':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "Police Emergency", num: "100", color: "text-primary" },
                { name: "Women's Helpline", num: "1091", color: "text-secondary" },
                { name: "Child Helpline", num: "1098", color: "text-safe" },
                { name: "Cyber Crime", num: "1930", color: "text-amber-400" },
                { name: "Domestic Abuse", num: "181", color: "text-rose-400" },
                { name: "Medical SOS", num: "102", color: "text-white" }
              ].map((call, idx) => (
                <button 
                  key={idx}
                  onClick={() => window.location.href = `tel:${call.num}`}
                  className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group"
                >
                  <div className="text-left">
                    <h6 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{call.name}</h6>
                    <span className={`text-xl font-black italic tracking-tighter ${call.color}`}>{call.num}</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                    <PhoneCall size={16} className={call.color} />
                  </div>
                </button>
              ))}
            </div>
            <div className="p-6 bg-zinc-900 rounded-[32px] border border-white/5 mt-4">
              <div className="flex gap-4 items-start">
                 <Siren size={20} className="text-primary mt-1 shrink-0" />
                 <div>
                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-2 italic">Priority Override</h5>
                    <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest leading-loose">SheShield hotlines bypass system volume settings to ensure absolute tactical alert delivery.</p>
                 </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pb-12">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4 ml-1">Archive {`&`} Support</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        {resources.map((item, i) => (
          <div 
            key={i}
            onClick={() => setActiveResource(item.id)}
            className="flex items-center gap-4 p-4 glass-panel border-white/5 shadow-sm hover:bg-white/5 transition-all cursor-pointer group"
          >
            <div className={`p-3 rounded-2xl ${item.color} group-hover:scale-110 transition-transform`}>
              {item.icon}
            </div>
            <div className="flex-1">
              <h5 className="font-black text-white text-[11px] uppercase tracking-widest">{item.title}</h5>
              <p className="text-[10px] text-white/30 truncate mt-1 tracking-tight font-medium">{item.desc}</p>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:text-white transition-colors">
              <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 9L5 5L1 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-8 bg-zinc-900 rounded-[32px] border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <h4 className="font-black text-white uppercase tracking-widest text-xs mb-3 relative z-10">Tactical Tip</h4>
        <p className="text-xs text-white/40 leading-relaxed font-medium relative z-10 uppercase tracking-widest italic">
          Double-activation of your device power interface can trigger emergency protocols. Verify your system settings to enable background SOS monitoring.
        </p>
      </div>

      {/* Resource Modal */}
      <AnimatePresence>
        {activeResource && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12 bg-black/80 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Background Decor */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/2 blur-[80px] -z-10" />

              {/* Modal Header */}
              <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between sticky top-0 bg-zinc-900/80 backdrop-blur-md z-20">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${resources.find(r => r.id === activeResource)?.color}`}>
                    {resources.find(r => r.id === activeResource)?.icon}
                  </div>
                  <div>
                    <h5 className="font-black text-white uppercase italic tracking-tighter text-xl">
                      {resources.find(r => r.id === activeResource)?.title}
                    </h5>
                    <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Protocol Version v4.0.2</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveResource(null)}
                  className="p-2 text-white/20 hover:text-white hover:bg-white/5 rounded-full transition-all"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-8 py-8 scroll-smooth z-10">
                {renderResourceContent()}
              </div>

              {/* Modal Footer */}
              <div className="px-8 py-6 border-t border-white/5 bg-black/20 text-center">
                 <button 
                  onClick={() => setActiveResource(null)}
                  className="text-[10px] font-black text-white/20 hover:text-white uppercase tracking-[0.4em] italic transition-all"
                 >
                   Return to Central Command
                 </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
