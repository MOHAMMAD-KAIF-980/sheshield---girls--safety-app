import { useState } from 'react';
import { PhoneCall, Volume2, EyeOff, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SafetyTools() {
  const [isFakeCallActive, setIsFakeCallActive] = useState(false);
  const [isSirenActive, setIsSirenActive] = useState(false);

  const triggerFakeCall = () => {
    setIsFakeCallActive(true);
    // In a real app, this would use a notification or a timer to trigger a UI change
    setTimeout(() => {
      // Simulate incoming call
    }, 5000);
  };

  const toggleSiren = () => {
    setIsSirenActive(!isSirenActive);
    // Simple audio feedback simulation
    if (!isSirenActive) {
      console.log('Siren Started - High Frequency Audio');
    }
  };

  return (
    <div className="">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4 ml-1">Quick Actions</h4>
      
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={triggerFakeCall}
          className="flex flex-col items-center bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/10 transition-all active:scale-95 group"
        >
          <div className="w-12 h-12 bg-blue-400/10 rounded-2xl flex items-center justify-center text-blue-400 mb-3 group-hover:scale-110 transition-transform">
            <PhoneCall size={22} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white">Fake Call</span>
          <span className="text-[9px] text-white/40 mt-1 uppercase tracking-widest font-bold">Delay 5s</span>
        </button>

        <button 
          onClick={toggleSiren}
          className={`flex flex-col items-center p-6 rounded-3xl border transition-all active:scale-95 group ${isSirenActive ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/5 text-white'}`}
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${isSirenActive ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
            <Volume2 size={22} className={isSirenActive ? 'animate-bounce' : ''} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest">Panic Siren</span>
          <span className={`text-[9px] mt-1 uppercase tracking-widest font-bold ${isSirenActive ? 'text-white/80' : 'text-white/40'}`}>
            {isSirenActive ? 'DEACTIVATE' : 'Loud Audio'}
          </span>
        </button>

        <button className="flex flex-col items-center bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/10 transition-all active:scale-95 group">
          <div className="w-12 h-12 bg-amber-400/10 rounded-2xl flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
            <EyeOff size={22} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white">Stealth Mode</span>
          <span className="text-[9px] text-white/40 mt-1 uppercase tracking-widest font-bold">Obfuscate</span>
        </button>

        <button className="flex flex-col items-center bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/10 transition-all active:scale-95 group">
          <div className="w-12 h-12 bg-emerald-400/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-3 group-hover:scale-110 transition-transform">
            <ShieldCheck size={22} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white">Safe Walk</span>
          <span className="text-[9px] text-white/40 mt-1 uppercase tracking-widest font-bold">Active Track</span>
        </button>
      </div>

      <AnimatePresence>
        {isFakeCallActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0B] flex flex-col items-center justify-between py-24 px-10 text-white"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-5xl font-black mb-6">
                D
              </div>
              <h2 className="text-4xl font-black tracking-tight uppercase">Emergency Contact</h2>
              <p className="text-white/40 mt-4 uppercase tracking-[0.3em] font-bold text-xs">Incoming Secure Call</p>
            </div>

            <div className="flex justify-between w-full max-w-xs mb-10">
              <div className="flex flex-col items-center">
                <button 
                  onClick={() => setIsFakeCallActive(false)}
                  className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white shadow-[0_0_30px_rgba(239,68,68,0.3)]"
                >
                  <PhoneCall size={32} className="rotate-[135deg]" />
                </button>
                <span className="mt-4 text-[10px] font-black uppercase tracking-widest text-white/40">Decline</span>
              </div>
              <div className="flex flex-col items-center">
                <button className="w-20 h-20 rounded-full bg-safe flex items-center justify-center text-white shadow-[0_0_30px_rgba(74,222,128,0.3)]">
                  <PhoneCall size={32} />
                </button>
                <span className="mt-4 text-[10px] font-black uppercase tracking-widest text-white/40">Accept</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
