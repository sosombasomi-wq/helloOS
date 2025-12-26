import React, { useState, useEffect, useCallback } from 'react';
import { AppConfig, AppType } from '../types';
import { 
  Sparkles, Mic, Globe, Zap, Rocket, ShoppingBag, 
  Terminal, Activity, Calculator, Camera, 
  Clapperboard, PlayCircle, LogOut, Tv,
  Grid3X3,
  Search,
  Settings
} from 'lucide-react';

interface TvModeProps {
  onExit: () => void;
  onOpenApp: (app: AppConfig) => void;
  isIntegrated?: boolean;
}

const TvMode: React.FC<TvModeProps> = ({ onExit, onOpenApp, isIntegrated = false }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isKeyboardMode, setIsKeyboardMode] = useState(false);
  const cols = 4;

  const tvApps: AppConfig[] = [
    { id: 'riel-browser', name: 'Web Node', icon: <Globe className="text-blue-400" />, type: AppType.INTERNAL },
    { id: 'neural-paint', name: 'Neural Paint', icon: <Sparkles className="text-pink-400" />, type: AppType.INTERNAL },
    { id: 'weather-node', name: 'Weather', icon: <Zap className="text-orange-400" />, type: AppType.INTERNAL },
    { id: 'helloflix-app', name: 'Helloflix', icon: <Clapperboard className="text-red-500" />, type: AppType.INTERNAL },
    { id: 'nova-app', name: 'Nova VII', icon: <Rocket className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'store-app', name: 'Neural Store', icon: <ShoppingBag className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'terminal-app', name: 'Terminal', icon: <Terminal className="text-emerald-400" />, type: AppType.INTERNAL },
    { id: 'sys-monitor', name: 'Monitor', icon: <Activity className="text-red-400" />, type: AppType.INTERNAL },
    { id: 'calc-app', name: 'Calculator', icon: <Calculator className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'neural-camera', name: 'Camera', icon: <Camera className="text-pink-400" />, type: AppType.INTERNAL },
    { id: 'voice-ai', name: 'Voice Sync', icon: <Mic className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'settings', name: 'Config', icon: <Settings className="text-white/40" />, type: AppType.INTERNAL },
  ];

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    setIsKeyboardMode(true);
    switch (e.key) {
      case 'ArrowRight':
        setSelectedIndex(prev => (prev + 1) % tvApps.length);
        break;
      case 'ArrowLeft':
        setSelectedIndex(prev => (prev - 1 + tvApps.length) % tvApps.length);
        break;
      case 'ArrowDown':
        if (selectedIndex + cols < tvApps.length) setSelectedIndex(prev => prev + cols);
        break;
      case 'ArrowUp':
        if (selectedIndex - cols >= 0) setSelectedIndex(prev => prev - cols);
        break;
      case 'Enter':
        onOpenApp(tvApps[selectedIndex]);
        break;
      case 'Escape':
        onExit();
        break;
    }
  }, [selectedIndex, onOpenApp, onExit, tvApps]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div 
      className={`fixed inset-0 z-[500000] flex flex-col overflow-hidden select-none animate-in fade-in duration-700 ${isIntegrated ? 'bg-black/60 backdrop-blur-3xl' : 'bg-black'}`}
      onMouseMove={() => setIsKeyboardMode(false)}
      onTouchStart={() => setIsKeyboardMode(false)}
    >
      {/* 1. Center-Focused Grid Layout */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 lg:p-24 overflow-y-auto no-scrollbar">
        <div className="mb-16 text-center">
            <h1 className="text-5xl font-black uppercase tracking-[0.5em] text-white mb-4">Neural Shell</h1>
            <p className="text-[10px] font-black uppercase tracking-[1em] text-white/20">Universal Hybrid Core v8.0</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl w-full">
          {tvApps.map((app, index) => (
            <button
              key={app.id}
              onClick={() => onOpenApp(app)}
              onMouseEnter={() => !isKeyboardMode && setSelectedIndex(index)}
              className={`group relative aspect-[4/3] rounded-[3.5rem] transition-all duration-500 flex flex-col items-center justify-center gap-6 border-2 outline-none overflow-hidden ${
                selectedIndex === index 
                ? 'bg-white/10 border-white/40 scale-105 shadow-[0_40px_100px_rgba(0,0,0,0.8)]' 
                : 'bg-white/5 border-white/5 hover:border-white/20'
              }`}
            >
              {/* 3. High-Contrast Focus Ring (Laptop Mode) */}
              {isKeyboardMode && selectedIndex === index && (
                <div className="absolute inset-0 border-[4px] border-cyan-400 shadow-[0_0_60px_rgba(6,182,212,0.4)] rounded-[3.5rem] z-50 pointer-events-none"></div>
              )}

              <div className={`transition-all duration-500 ${selectedIndex === index ? 'scale-125' : 'scale-100'}`}>
                {/* Fixed TS error by adding generic type any to icon cast */}
                {React.cloneElement(app.icon as React.ReactElement<any>, { size: 72 })}
              </div>
              
              <div className="flex flex-col items-center">
                <span className={`text-[12px] font-black uppercase tracking-[0.6em] transition-all duration-500 ${selectedIndex === index ? 'text-white translate-y-0 opacity-100' : 'text-white/30 translate-y-2 opacity-60'}`}>
                  {app.name}
                </span>
                
                {/* 5. Direct Path Number Hint */}
                {index < 9 && (
                    <div className="absolute top-8 left-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20 border border-white/5">
                        {index + 1}
                    </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Shortcuts Help HUD */}
      <div className="h-24 flex justify-center items-center gap-12 text-white/10 text-[9px] font-black uppercase tracking-widest border-t border-white/5 bg-black/40">
         <div className="flex items-center gap-3"><div className="px-3 py-1 bg-white/5 rounded border border-white/5">1-9</div> <span>Direct Access</span></div>
         <div className="flex items-center gap-3"><div className="px-3 py-1 bg-white/5 rounded border border-white/5">ARROWS</div> <span>Navigate</span></div>
         <div className="flex items-center gap-3"><div className="px-3 py-1 bg-white/5 rounded border border-white/5">ENTER</div> <span>Open</span></div>
         {!isIntegrated && <button onClick={onExit} className="text-white hover:text-red-500 transition-colors">Exit Core</button>}
      </div>
    </div>
  );
};

export default TvMode;