import React, { useState, useCallback, useEffect } from 'react';
import { WindowInstance, AppConfig, AppType, SystemSettings } from '../types';
import Window from './Window';
import Taskbar from './Taskbar';
import StartMenu from './StartMenu';
import SettingsApp from './apps/SettingsApp';
import NoteApp from './apps/NoteApp';
import ProfileApp from './apps/ProfileApp';
import KodApp from './apps/KodApp';
import PhotoApp from './apps/PhotoApp';
import VoiceMemoApp from './apps/VoiceMemoApp';
import BrowserApp from './apps/BrowserApp';
import CameraApp from './apps/CameraApp';
import NovaApp from './apps/NovaApp';
import RielTubeApp from './apps/RielTubeApp';
import HelloflixApp from './apps/HelloflixApp';
import StoreApp from './apps/StoreApp';
import CalculatorApp from './apps/CalculatorApp';
import FileManagerApp from './apps/FileManagerApp';
import TerminalApp from './apps/TerminalApp';
import SysMonitorApp from './apps/SysMonitorApp';
import HellopediaApp from './apps/HellopediaApp';
import AfkarApp from './apps/AfkarApp';
import NeuralPaintApp from './apps/NeuralPaintApp';
import WeatherApp from './apps/WeatherApp';
import YoutubeApp from './apps/YoutubeApp';
import HelloTubeApp from './apps/HelloTubeApp';

interface DesktopProps {
  settings: SystemSettings;
  setSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
  onShutdown: () => void;
  onLock: () => void;
}

const Desktop: React.FC<DesktopProps> = ({ settings, setSettings, onShutdown, onLock }) => {
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [topZ, setTopZ] = useState(100);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openWindow = useCallback((app: AppConfig) => {
    setIsStartMenuOpen(false);
    const existing = windows.find(w => w.id === app.id);
    if (existing) {
      setWindows(prev => prev.map(w => w.id === app.id ? { ...w, isMinimized: false, zIndex: topZ + 1 } : w));
      setActiveWindowId(app.id);
      setTopZ(prev => prev + 1);
      return;
    }

    const newWindow: WindowInstance = {
      id: app.id, 
      title: app.name, 
      icon: app.icon, 
      url: app.url,
      isMaximized: false,
      isMinimized: false, 
      zIndex: topZ + 1,
      x: 100 + (windows.length * 30), 
      y: 50 + (windows.length * 30),
      width: 900,
      height: 600,
    };
    setWindows(prev => [...prev, newWindow]);
    setActiveWindowId(app.id);
    setTopZ(prev => prev + 1);
  }, [windows, topZ]);

  const renderAppContent = (id: string) => {
    switch (id) {
      case 'riel-browser': return <BrowserApp />;
      case 'settings': return <SettingsApp settings={settings} setSettings={setSettings} onLock={onLock} onShutdown={onShutdown} />;
      case 'neural-camera': return <CameraApp />;
      case 'nova-app': return <NovaApp />;
      case 'helloflix-app': return <HelloflixApp />;
      case 'vid-core': return <RielTubeApp />;
      case 'hellopedia-app': return <HellopediaApp />;
      case 'afkar-app': return <AfkarApp />;
      case 'neural-paint': return <NeuralPaintApp />;
      case 'weather-node': return <WeatherApp />;
      case 'store-app': return <StoreApp onOpenApp={openWindow} />;
      case 'calc-app': return <CalculatorApp />;
      case 'file-manager': return <FileManagerApp />;
      case 'terminal-app': return <TerminalApp />;
      case 'sys-monitor': return <SysMonitorApp />;
      case 'vocal-core': return <VoiceMemoApp />;
      case 'note-pad': return <NoteApp variant="pad" />;
      case 'one-note': return <NoteApp variant="one" />;
      case 'note-kids': return <NoteApp variant="kids" />;
      case 'profile': return <ProfileApp settings={settings} setSettings={setSettings} />;
      case 'kod-editor': return <KodApp />;
      case 'photo-gallery': return <PhotoApp />;
      case 'youtube-app': return <YoutubeApp />;
      case 'hello-tube': return <HelloTubeApp />;
      default: return null;
    }
  };

  return (
    <div 
      className="relative w-full h-full bg-cover bg-center transition-all duration-1000 select-none overflow-hidden flex flex-col"
      style={{ backgroundImage: `url(${settings.themeUrl})` }}
      onClick={() => setIsStartMenuOpen(false)}
    >
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="flex flex-col items-center animate-in fade-in zoom-in duration-1000">
          <div className="text-[26vw] font-black text-white/10 tracking-tighter tabular-nums leading-none drop-shadow-[0_20px_100px_rgba(0,0,0,0.5)]">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
          </div>
          <div className="text-[3vw] font-black text-white/40 tracking-[1.5em] uppercase -mt-4 ml-8">
            Hi {settings.userName.split(' ')[0]}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 z-20">
        {windows.map(win => (
          <Window 
            key={win.id}
            win={win} active={activeWindowId === win.id}
            onClose={() => setWindows(prev => prev.filter(w => w.id !== win.id))}
            onMinimize={() => setWindows(prev => prev.map(w => w.id === win.id ? { ...w, isMinimized: true } : w))}
            onMaximize={() => setWindows(prev => prev.map(w => w.id === win.id ? { ...w, isMaximized: !w.isMaximized } : w))}
            onFocus={() => { setActiveWindowId(win.id); setWindows(prev => prev.map(w => w.id === win.id ? { ...w, zIndex: topZ + 1 } : w)); setTopZ(prev => prev + 1); }}
            onUpdate={(upd) => setWindows(prev => prev.map(w => w.id === win.id ? { ...w, ...upd } : w))}
          >
            {renderAppContent(win.id)}
          </Window>
        ))}
      </div>

      {isStartMenuOpen && (
        <StartMenu 
          settings={settings}
          onOpenApp={openWindow} 
          onOpenSettings={() => openWindow({ id: 'settings', name: 'Paramètres', icon: <FileManagerApp />, type: AppType.INTERNAL })}
          onOpenProfile={() => openWindow({ id: 'profile', name: 'Profil', icon: <ProfileApp settings={settings} setSettings={setSettings} />, type: AppType.INTERNAL })}
          onShutdown={onShutdown}
        />
      )}

      <div className="fixed bottom-0 left-0 right-0 z-[250000]">
        <Taskbar 
          onStartClick={(e) => { e.stopPropagation(); setIsStartMenuOpen(!isStartMenuOpen); }} 
          windows={windows} 
          activeId={activeWindowId} 
          onTaskClick={(id) => {
            const win = windows.find(w => id === w.id);
            if (win?.isMinimized) {
               setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false, zIndex: topZ + 1 } : w));
               setTopZ(prev => prev + 1);
            }
            setActiveWindowId(id);
          }}
          onOpenApp={openWindow}
        />
      </div>
    </div>
  );
};

export default Desktop;