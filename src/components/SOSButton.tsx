import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, AlertTriangle, CheckCircle2, X } from 'lucide-react';

export default function SOSButton() {
  const [isActivating, setIsActivating] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [isTriggered, setIsTriggered] = useState(false);

  useEffect(() => {
    let timer: number;
    if (isActivating && countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (isActivating && countdown === 0) {
      triggerSOS();
    }
    return () => clearInterval(timer);
  }, [isActivating, countdown]);

  const triggerSOS = () => {
    setIsTriggered(true);
    setIsActivating(false);
    // In a real app, this would send an SMS/Notification to emergency contacts
    console.log('SOS TRIGGERED!');
    if ('vibrate' in navigator) {
      navigator.vibrate([500, 200, 500, 200, 500]);
    }
  };

  const cancelSOS = () => {
    setIsActivating(false);
    setCountdown(3);
  };

  const deactivateSOS = () => {
    setIsTriggered(false);
    setCountdown(3);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 glass-panel overflow-hidden relative">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {!isActivating && !isTriggered ? (
          <motion.button
            key="idle"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={() => setIsActivating(true)}
            className="sos-pulse w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-primary flex flex-col items-center justify-center text-white font-black text-3xl sm:text-4xl shadow-[0_0_50px_rgba(239,68,68,0.3)] active:scale-95 transition-transform hover:bg-red-500 outline-none z-10"
            id="sos-button-main"
          >
            SOS
            <span className="text-[10px] uppercase font-bold mt-1 tracking-[0.2em] opacity-60">Hold to alert</span>
          </motion.button>
        ) : isActivating ? (
          <motion.div
            key="activating"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="flex flex-col items-center z-10"
          >
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-white/10 flex items-center justify-center overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-primary opacity-20"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 3, ease: 'linear' }}
              />
              <span className="text-5xl sm:text-7xl font-black text-white relative z-10">{countdown}</span>
            </div>
            <p className="mt-6 text-white/40 font-bold uppercase tracking-widest text-[10px]">Activating protocol in {countdown}s...</p>
            <button 
              onClick={cancelSOS}
              className="mt-6 px-10 py-3 bg-white/10 text-white rounded-full font-bold uppercase tracking-widest text-[10px] border border-white/10 hover:bg-white/20 transition-colors"
            >
              Abort Alert
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="triggered"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="flex flex-col items-center text-center max-w-sm z-10"
          >
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white mb-6 animate-bounce shadow-[0_0_30px_rgba(239,68,68,0.5)]">
              <AlertTriangle size={48} />
            </div>
            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">SOS Protocol Active</h3>
            <p className="text-white/40 mb-8 font-medium text-sm">
              Your perimeter data and live signal have been dispatched. Emergency responders are prioritizing your location.
            </p>
            <div className="flex flex-col gap-4 w-full">
              <button 
                className="w-full py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                onClick={() => window.location.href = 'tel:911'}
              >
                Immediate Rescue Call (911)
              </button>
              <button 
                onClick={deactivateSOS}
                className="w-full py-3 bg-white/5 text-white/60 rounded-2xl font-bold uppercase tracking-widest text-[10px] border border-white/5 hover:bg-white/10 transition-colors"
              >
                Protocol Complete • I am safe
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 grid grid-cols-2 gap-4 w-full z-10">
        <button className="flex items-center justify-center gap-3 py-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
          <CheckCircle2 className="text-safe" size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Status: Safe</span>
        </button>
        <button className="flex items-center justify-center gap-3 py-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
          <AlertTriangle className="text-amber-400" size={18} />
          <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Caution</span>
        </button>
      </div>
    </div>
  );
}
