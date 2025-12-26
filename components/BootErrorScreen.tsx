
import React, { useEffect, useState } from 'react';
import { AlertTriangle, Command, Tv, Search, Maximize2, Zap, Wifi, BatteryMedium, Bluetooth, X } from 'lucide-react';

interface BootErrorScreenProps {
  onProceed: () => void;
}

const BootErrorScreen: React.FC<BootErrorScreenProps> = ({ onProceed }) => {
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    // Trigger error feedback on mount
    const errorSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-computer-vibe-619.mp3');
    errorSound.volume = 0.4;
    errorSound.play().catch(() => {});
    
    if ("vibrate" in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
    
    setIsShaking(true);
    const timer = setTimeout(() => setIsShaking(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 bg-black text-white flex flex-col items-center justify-between font-sans overflow-hidden ${isShaking ? 'shake' : ''}`}>
      {/* Background Neural Particles Simulation (Visual Only) */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-px h-px bg-white shadow-[0_0_100px_100px_rgba(255,255,255,0.05)]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-px h-px bg-white shadow-[0_0_100px_100px_rgba(255,255,255,0.05)]"></div>
      </div>

      {/* Top Bar */}
      <div className="w-full h-10 px-6 flex items-center justify-between bg-black/50 backdrop-blur-md z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap size={14} className="text-red-500 fill-red-500" />
            <span className="text-[10px] font-black tracking-tighter uppercase">HelloOS_V8</span>
          </div>
          <div className="h-3 w-px bg-white/20"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Neural Link Stable</span>
        </div>
        <div className="flex items-center gap-6 text-white/40">
           <Bluetooth size={14} />
           <Wifi size={14} />
           <BatteryMedium size={14} />
           <div className="text-[10px] font-black tracking-widest text-white/80">
             {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
           </div>
           <X size={14} className="ml-2" />
        </div>
      </div>

      {/* Main Error Card (The Image Content) */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full px-10">
        <div className="w-full max-w-4xl aspect-video border-[3px] border-blue-400/50 bg-black flex flex-col items-center justify-center gap-8 relative overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.1)]">
          {/* Internal Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none"></div>
          
          <AlertTriangle size={100} className="text-orange-500 mb-4" strokeWidth={1.5} />
          
          <h1 className="text-5xl font-black uppercase tracking-[0.2em] text-white mb-2 text-center">Connection Refused</h1>
          
          <button 
            onClick={onProceed}
            className="px-14 py-5 bg-white text-black rounded-full font-black uppercase text-[12px] tracking-[0.4em] hover:scale-105 active:scale-95 transition-all shadow-2xl mt-4"
          >
            Open Externally
          </button>
        </div>
      </div>

      {/* Bottom Dock (Taskbar) */}
      <div className="w-full h-24 flex justify-center items-center pb-6 z-20">
        <div className="h-16 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-3xl flex items-center px-4 gap-4 shadow-2xl min-w-[600px]">
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
            <Command size={22} className="text-white/80 group-hover:text-white" />
          </button>
          
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-all group border border-blue-500/30">
            <Tv size={22} className="text-white/80 group-hover:text-blue-400" />
          </button>

          <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl h-11 flex items-center px-4 gap-3">
            <Search size={16} className="text-white/20" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Search Neural...</span>
          </div>

          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-500/20 hover:bg-red-500/30 transition-all border border-red-500/30">
            <div className="w-6 h-4 border-2 border-red-500 rounded-sm"></div>
          </button>

          <div className="h-8 w-px bg-white/10 mx-2"></div>

          <div className="flex items-center gap-6 pr-4">
             <Maximize2 size={16} className="text-white/30" />
             <div className="text-right">
                <div className="text-[12px] font-black leading-none">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                </div>
                <div className="text-[8px] font-black text-cyan-400 tracking-tighter uppercase mt-0.5">Core_OK</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootErrorScreen;
