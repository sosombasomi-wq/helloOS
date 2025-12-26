import React, { useState, useEffect, useRef } from 'react';
import { WindowInstance, AppConfig, AppType } from '../types';
import { 
  LayoutGrid, 
  Maximize2, 
  Minimize2, 
  Search, 
  FolderOpen, 
  Terminal, 
  Activity, 
  ShoppingBag, 
  Compass, 
  CloudSun
} from 'lucide-react';

interface TaskbarProps {
  onStartClick: (e: React.MouseEvent) => void;
  windows: WindowInstance[];
  onTaskClick: (id: string) => void;
  activeId: string | null;
  onOpenApp: (app: AppConfig) => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ onStartClick, windows, onTaskClick, activeId, onOpenApp }) => {
  const [time, setTime] = useState(new Date());
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      clearInterval(timer);
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const pinnedApps: AppConfig[] = [
    { id: 'riel-browser', name: 'Browser', icon: <Compass className="text-blue-500" />, type: AppType.INTERNAL },
    { id: 'file-manager', name: 'Files', icon: <FolderOpen className="text-yellow-400" />, type: AppType.INTERNAL },
    { id: 'weather-node', name: 'Weather', icon: <CloudSun className="text-orange-500" />, type: AppType.INTERNAL },
    { id: 'store-app', name: 'Store', icon: <ShoppingBag className="text-cyan-500" />, type: AppType.INTERNAL },
    { id: 'terminal-app', name: 'Terminal', icon: <Terminal className="text-emerald-500" />, type: AppType.INTERNAL },
    { id: 'sys-monitor', name: 'Monitor', icon: <Activity className="text-red-500" />, type: AppType.INTERNAL },
  ];

  const filteredApps = searchTerm ? pinnedApps.filter(app => app.name.toLowerCase().includes(searchTerm.toLowerCase())) : [];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="w-full h-24 flex justify-center items-end pb-4 pointer-events-none">
      {/* Outer shell with the thin thread glow animation */}
      <div className="taskbar-glow w-[90%] max-w-[1200px] h-16 pointer-events-auto shadow-[0_25px_50px_rgba(0,0,0,0.6)] border border-white/5 relative z-10 transition-all duration-700">
        <div className="taskbar-inner !bg-transparent flex items-center px-4 gap-2">
          
          <button 
            onClick={onStartClick}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 transition-all group active:scale-90 border border-white/5 shrink-0 pointer-events-auto touch-manipulation"
            title="Menu Démarrer"
          >
             <LayoutGrid size={20} className="text-white group-hover:text-cyan-400 group-hover:rotate-90 transition-all duration-500" />
          </button>

          <div className="h-8 w-px bg-white/10 mx-2 hidden md:block"></div>

          <div className="hidden lg:flex items-center gap-1 h-11">
            {pinnedApps.map(app => (
              <button
                key={app.id}
                onClick={() => onOpenApp(app)}
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 hover:scale-105 active:scale-95 transition-all group shrink-0 pointer-events-auto touch-manipulation"
                title={app.name}
              >
                <div className="scale-90 group-hover:scale-100 group-hover:drop-shadow-[0_0_8px_currentColor] transition-all flex items-center justify-center">
                  {app.icon}
                </div>
              </button>
            ))}
          </div>

          <div ref={searchRef} className="relative w-10 sm:w-48 transition-all duration-500 focus-within:w-64 ml-2 pointer-events-auto touch-manipulation">
            <div className={`flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all ${isSearchFocused ? 'bg-white/10 border-cyan-400/30' : ''}`}>
              <Search size={14} className={isSearchFocused ? 'text-cyan-400' : 'text-white/40'} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-[11px] text-white placeholder:text-white/20 w-full hidden sm:block font-medium"
              />
            </div>

            {isSearchFocused && filteredApps.length > 0 && (
              <div className="absolute bottom-20 left-0 w-64 bg-black/95 backdrop-blur-3xl border border-white/10 rounded-3xl p-3 shadow-2xl animate-in slide-in-from-bottom-3 pointer-events-auto">
                <h4 className="text-[7px] font-black uppercase tracking-[0.3em] text-white/30 px-3 mb-2">Apps</h4>
                <div className="space-y-1">
                  {filteredApps.map(app => (
                    <button 
                      key={app.id} 
                      onClick={() => { onOpenApp(app); setSearchTerm(''); setIsSearchFocused(false); }}
                      className="w-full flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-white/10 transition-all group text-left touch-manipulation"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-105 transition-all"> {app.icon} </div>
                      <span className="text-[11px] font-bold text-white/70 group-hover:text-white">{app.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 flex justify-center items-center px-4 gap-2.5 overflow-x-auto no-scrollbar pointer-events-auto">
            {windows.map(win => (
              <button
                key={win.id}
                onClick={() => onTaskClick(win.id)}
                className={`relative h-11 min-w-[44px] px-2.5 flex items-center justify-center rounded-xl transition-all duration-300 shrink-0 touch-manipulation ${activeId === win.id ? 'bg-white/10 scale-105' : 'hover:bg-white/5 scale-95 opacity-70 hover:opacity-100'}`}
              >
                <div className="scale-100 flex items-center justify-center drop-shadow-[0_0_5px_rgba(255,255,255,0.1)]">{win.icon}</div>
                {activeId === win.id && (
                  <div className="absolute -bottom-1 w-6 h-[1.5px] bg-cyan-400 rounded-full shadow-[0_0_8px_cyan]"></div>
                )}
                {activeId === win.id && (
                  <span className="ml-2 text-[8px] font-black uppercase tracking-widest text-white hidden xl:block animate-in fade-in slide-in-from-left-2">{win.title}</span>
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-white pl-4 border-l border-white/10 shrink-0">
            <button onClick={toggleFullscreen} className="hover:text-cyan-400 transition-all pointer-events-auto touch-manipulation hidden sm:block">
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <div className="text-right flex flex-col items-end min-w-[60px]">
               <span className="text-xs font-black text-white leading-none mb-0.5 tabular-nums">
                 {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
               </span>
               <div className="flex items-center gap-1">
                 <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></div>
                 <span className="text-[6px] font-black uppercase tracking-[0.2em] text-cyan-400/60">LIVE</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;