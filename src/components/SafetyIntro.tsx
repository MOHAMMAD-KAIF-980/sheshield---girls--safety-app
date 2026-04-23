import { motion } from 'motion/react';
import { ShieldCheck, Zap, Eye, Smartphone } from 'lucide-react';

export default function SafetyIntro() {
  const rules = [
    { icon: <Zap size={14} />, text: 'Trust your intuition. If a situation feels wrong, act immediately.' },
    { icon: <Eye size={14} />, text: 'Maintain situational awareness. Avoid distractions in unfamiliar areas.' },
    { icon: <Smartphone size={14} />, text: 'Keep your device accessible and battery charged above 30%.' },
    { icon: <ShieldCheck size={14} />, text: 'Share your live route with a trusted guardian before starting a journey.' }
  ];

  return (
    <div className="glass-panel mb-8 overflow-hidden relative group">
      <div className="absolute inset-0 opacity-20 bg-gradient-to-t from-[#0A0A0B] to-transparent z-10" />
      
      <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden bg-zinc-900 flex items-center justify-center">
        <motion.img 
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1200" 
          alt="Safety Guardian" 
          className="w-full h-full object-cover brightness-100 contrast-100 group-hover:scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          onLoad={(e) => (e.currentTarget.style.opacity = '1')}
          style={{ opacity: 0, transition: 'opacity 0.5s ease-in-out' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-primary/20 mix-blend-color opacity-30" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 z-20">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4 mb-3 sm:mb-4">
               <div className="h-[1px] w-8 sm:w-12 bg-primary" />
               <span className="text-[8px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.5em] text-primary uppercase">Elite Protection Protocol</span>
            </div>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[0.85] mb-4 sm:mb-6">
              Total <br/><span className="text-primary italic">Vigilance</span>
            </h3>
          </motion.div>
        </div>
      </div>

      <div className="p-6 md:p-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rules.map((rule, index) => (
            <motion.div 
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
              className="flex gap-4 items-start"
            >
              <div className="mt-1 p-2 bg-white/5 border border-white/10 rounded-lg text-primary shrink-0 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                {rule.icon}
              </div>
              <p className="text-[11px] text-white/50 font-black uppercase tracking-[0.1em] italic font-sans leading-loose">
                {rule.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative corner tag */}
      <div className="absolute top-4 right-4 z-20">
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/20 backdrop-blur-md rounded-full border border-primary/30">
          <div className="w-1 h-1 rounded-full bg-primary animate-ping" />
          <span className="text-[8px] font-black tracking-widest text-primary uppercase">Alpha Access</span>
        </div>
      </div>
    </div>
  );
}
