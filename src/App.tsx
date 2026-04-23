import { useState } from 'react';
import SOSButton from './components/SOSButton';
import LocationCard from './components/LocationCard';
import EmergencyContacts from './components/EmergencyContacts';
import SafetyTools from './components/SafetyTools';
import SafetyResources from './components/SafetyResources';
import SafetyIntro from './components/SafetyIntro';
import { Menu, Bell, Shield, Home, Map, Users, Settings } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-primary/30 selection:text-primary relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-600/5 blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[150px] pointer-events-none z-0" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/5 px-4 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center ring-4 ring-primary/20">
              <Shield size={22} />
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase italic flex items-center gap-2">
              She<span className="text-primary not-italic hidden sm:inline">Shield</span>
            </h1>
          </div>

          <nav className="flex items-center gap-4 sm:gap-8">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`text-[10px] font-black tracking-[0.2em] transition-all px-2 py-1 rounded-sm ${activeTab === 'dashboard' ? 'text-white bg-white/5' : 'text-white/40 hover:text-white'}`}
            >
              DASHBOARD
            </button>
            <button 
              onClick={() => setActiveTab('resources')}
              className={`text-[10px] font-black tracking-[0.2em] transition-all px-2 py-1 rounded-sm ${activeTab === 'resources' ? 'text-white bg-white/5' : 'text-white/40 hover:text-white'}`}
            >
              RESOURCES
            </button>
            <button 
              onClick={() => setActiveTab('community')}
              className={`text-[10px] font-black tracking-[0.2em] transition-all px-2 py-1 rounded-sm ${activeTab === 'community' ? 'text-white bg-white/5' : 'text-white/40 hover:text-white'}`}
            >
              COMMUNITY
            </button>
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 glass-panel border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] font-black tracking-widest text-green-400 uppercase">Secure Line Active</span>
            </div>
            <button className="p-2 text-white/20 hover:text-white transition-colors">
              <Bell size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="relative z-10 pt-28 pb-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
        
        {/* Welcome Section */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                {activeTab === 'dashboard' && <>Tactical <br/><span className="text-primary not-italic">Protection</span></>}
                {activeTab === 'resources' && <>Secure <br/><span className="text-secondary not-italic">Archives</span></>}
                {activeTab === 'community' && <>Global <br/><span className="text-safe not-italic">Collective</span></>}
              </h2>
              <p className="mt-4 text-white/30 font-bold text-[10px] uppercase tracking-[0.4em]">
                {activeTab === 'dashboard' && 'Security Interface • Operational'}
                {activeTab === 'resources' && 'Knowledge Base • Verified Logs'}
                {activeTab === 'community' && 'Network Activity • Live Pulse'}
              </p>
            </div>
            {activeTab === 'dashboard' && (
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black tracking-widest uppercase hover:bg-white/10 transition-colors">
                  Check Signal
                </button>
                <button className="px-6 py-3 bg-primary rounded-2xl text-[10px] font-black tracking-widest uppercase shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:scale-105 transition-transform">
                  Secure Site
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Tab Content */}
        <div className="transition-all duration-500">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Awareness & Data */}
              <div className="lg:col-span-8 space-y-8 order-2 lg:order-1">
                <SafetyIntro />
                
                {/* Core Pillars Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="glass-panel p-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary mb-3">
                       <Shield size={24} />
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Encrypted</h4>
                  </div>
                  <div className="glass-panel p-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-secondary mb-3">
                       <Map size={24} />
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Live Sync</h4>
                  </div>
                  <div className="glass-panel p-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-safe mb-3">
                       <Users size={24} />
                    </div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Verified</h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <LocationCard />
                  <div className="space-y-8">
                    <SafetyTools />
                    <EmergencyContacts />
                  </div>
                </div>
              </div>

              {/* Right Column: SOS Quick Access */}
              <div className="lg:col-span-4 space-y-8 sticky top-24 order-1 lg:order-2">
                <div className="p-1 glass-panel">
                  <SOSButton />
                </div>
                <div className="hidden lg:block">
                  <SafetyResources />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="max-w-4xl mx-auto">
              <SafetyResources />
            </div>
          )}

          {activeTab === 'community' && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
               <div className="glass-panel p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/2 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 italic">Global <span className="text-primary not-italic">Pulse</span></h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-red-500 animate-ping" />
                          Central Park • 2m ago
                        </p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">Lighting intensity increased at Sector 4 following user reports.</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-blue-500 animate-ping" />
                          Highway 12 • 15m ago
                        </p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">Active escort protocol initiated for 3 nodes in transit.</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-safe animate-ping" />
                          West End • 1h ago
                        </p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">Node verified safe zones updated with real-time feedback.</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4">Downtown • 3h ago</p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">Security patrol routes expanded to include new residential zone B.</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4">North Gate • 5h ago</p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">High-speed data uplink established for real-time video sync.</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-4">South Marina • 8h ago</p>
                        <p className="text-[11px] font-black tracking-widest leading-loose uppercase italic text-white/80">Automated drone surveillance active for maritime border security.</p>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass-panel p-10 border-primary/20">
                    <h4 className="text-xl font-black uppercase italic mb-4">Network <span className="text-primary not-italic font-black">Stats</span></h4>
                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Global Active Nodes</span>
                        <span className="text-2xl font-black text-white italic">14,282</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[85%] shadow-[0_0_10px_#ef4444]" />
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Verified Safe Zones</span>
                        <span className="text-2xl font-black text-white italic">642</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary w-[62%] shadow-[0_0_10px_#60a5fa]" />
                      </div>
                    </div>
                  </div>
                  <div className="glass-panel p-10 border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent relative group">
                    <h4 className="text-xl font-black uppercase italic mb-4">Join the <span className="text-secondary not-italic font-black">Vanguard</span></h4>
                    <p className="text-[11px] text-white/40 font-bold uppercase tracking-widest italic leading-loose mb-6">Contribute to the global safety network. Verify zones, report hazards, and earn guardian status.</p>
                    <button 
                      onClick={() => alert('Vanguard Application Received. Initializing background verification protocol...')}
                      className="w-full py-4 bg-secondary text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-500 transition-colors shadow-[0_0_20px_rgba(96,165,250,0.3)] active:scale-95"
                    >
                      Apply for Verification
                    </button>
                  </div>
               </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile SOS Trigger (Floating) */}
      <div className="lg:hidden fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => document.getElementById('sos-button-main')?.click()}
          className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] active:scale-90 transition-all border-4 border-black"
        >
          <Shield size={32} />
        </button>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 lg:px-12 bg-black/40 backdrop-blur-md relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-black tracking-widest uppercase italic">She<span className="text-primary not-italic">Shield</span></h3>
            <p className="text-[10px] text-white/20 mt-2 tracking-widest font-bold uppercase">© 2026 NEXUS PROTOCOL. GLOBAL DEFENSE UNIT.</p>
          </div>
          <div className="flex gap-12 text-left">
            <div>
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">SYSTEM</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[10px] font-bold text-white/20 hover:text-white transition-colors uppercase tracking-widest">Mainframe</a></li>
                <li><a href="#" className="text-[10px] font-bold text-white/20 hover:text-white transition-colors uppercase tracking-widest">Live Audit</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">PROTOCOL</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[10px] font-bold text-white/20 hover:text-white transition-colors uppercase tracking-widest">Encrypted SOS</a></li>
                <li><a href="#" className="text-[10px] font-bold text-white/20 hover:text-white transition-colors uppercase tracking-widest">Privacy Port</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
