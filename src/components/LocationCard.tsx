import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Share2, Navigation, Copy, Check } from 'lucide-react';

export default function LocationCard() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState<string>('Detecting location...');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      },
      (err) => {
        setError('Location access denied. Please enable it for safety.');
        console.error(err);
      },
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const shareLocation = async () => {
    if (!location) return;
    const url = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Emergency: Live Location - SheShield',
          text: `I am at this location. Track me for safety:`,
          url: url,
        });
      } catch (err) {
        console.error('Sharing failed', err);
      }
    } else {
      // Fallback
      copyToClipboard(url);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel p-6 relative overflow-hidden group">
      {/* Decorative dots pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-secondary/10 text-secondary rounded-xl ring-1 ring-secondary/20">
            <MapPin size={18} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-widest">Geolocation</h4>
            <p className="text-[10px] text-white/40 font-black uppercase mt-0.5 tracking-tighter">Signal: Stabilized</p>
          </div>
        </div>
        <button 
          onClick={shareLocation}
          className="p-2.5 hover:bg-white/10 rounded-full transition-all border border-white/5 bg-white/5 text-white/60 hover:text-white"
          title="Share Location"
        >
          <Share2 size={18} />
        </button>
      </div>

      <div className="bg-black/40 rounded-2xl p-4 border border-white/5 flex items-center justify-between relative z-10 backdrop-blur-sm">
        <div className="flex items-center gap-4 overflow-hidden">
          <div className="location-dot shrink-0" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-white/20 mb-0.5">CURRENT COORDINATES</span>
            <span className="text-xs font-mono text-white/80 truncate">
              {error || address}
            </span>
          </div>
        </div>
        <button 
          onClick={() => location && copyToClipboard(`https://www.google.com/maps?q=${location.lat},${location.lng}`)}
          className="p-2 text-white/20 hover:text-white transition-colors"
        >
          {copied ? <Check size={16} className="text-safe" /> : <Copy size={16} />}
        </button>
      </div>

      <div className="mt-6 relative z-10">
        <div className="flex justify-between items-center px-1 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase">TRANSMISSION</span>
          </div>
          <span className="text-[10px] bg-safe/10 text-safe px-3 py-1 rounded-full font-black tracking-widest uppercase border border-safe/20">LIVE Signal</span>
        </div>
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-secondary shadow-[0_0_10px_#60a5fa]"
            animate={{ x: [-100, 400] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ width: '30%' }}
          />
        </div>
      </div>
    </div>
  );
}
