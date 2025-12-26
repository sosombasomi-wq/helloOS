import React, { useState } from 'react';
import { AppConfig, AppType, SystemSettings } from '../types';
import { 
  Search, Power, Settings, Shield, 
  Lightbulb, Palette, CloudSun, 
  BookOpen, FolderOpen, Terminal, Activity, 
  ShoppingBag, Compass, Calculator, Mic, 
  PlayCircle, Monitor, Camera, Rocket, 
  Code, Image as ImageIcon, Book, Edit3, Baby,
  Youtube,
  Tv
} from 'lucide-react';

interface StartMenuProps {
  settings: SystemSettings;
  onOpenApp: (app: AppConfig) => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onShutdown: () => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ settings, onOpenApp, onOpenSettings, onOpenProfile, onShutdown }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const apps: AppConfig[] = [
    { id: 'afkar-app', name: 'Afkar Hub', icon: <Lightbulb className="text-yellow-400" />, type: AppType.INTERNAL },
    { id: 'neural-paint', name: 'Neural Paint', icon: <Palette className="text-pink-400" />, type: AppType.INTERNAL },
    { id: 'weather-node', name: 'Weather', icon: <CloudSun className="text-orange-400" />, type: AppType.INTERNAL },
    { id: 'hellopedia-app', name: 'Hellopédia', icon: <BookOpen className="text-indigo-400" />, type: AppType.INTERNAL },
    { id: 'file-manager', name: 'Explorateur', icon: <FolderOpen className="text-yellow-500" />, type: AppType.INTERNAL },
    { id: 'terminal-app', name: 'Terminal', icon: <Terminal className="text-emerald-400" />, type: AppType.INTERNAL },
    { id: 'sys-monitor', name: 'Moniteur', icon: <Activity className="text-red-400" />, type: AppType.INTERNAL },
    { id: 'store-app', name: 'Neural Store', icon: <ShoppingBag className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'riel-browser', name: 'Riel Browser', icon: <Compass className="text-blue-400" />, type: AppType.INTERNAL },
    { id: 'calc-app', name: 'Calculatrice', icon: <Calculator className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'vocal-core', name: 'Vocal Core', icon: <Mic className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'hello-tube', name: 'HelloTube', icon: <Youtube className="text-red-500" />, type: AppType.INTERNAL },
    { id: 'youtube-app', name: 'VoleTube', icon: <Tv className="text-white" />, type: AppType.INTERNAL },
    { id: 'vid-core', name: 'RielTube', icon: <PlayCircle className="text-red-500" />, type: AppType.INTERNAL },
    { id: 'helloflix-app', name: 'Helloflix', icon: <Monitor className="text-red-500" />, type: AppType.INTERNAL },
    { id: 'neural-camera', name: 'Neural Camera', icon: <Camera className="text-rose-400" />, type: AppType.INTERNAL },
    { id: 'nova-app', name: 'Nova VII', icon: <Rocket className="text-cyan-400" />, type: AppType.INTERNAL },
    { id: 'kod-editor', name: 'Kod Editor', icon: <Code className="text-emerald-400" />, type: AppType.INTERNAL },
    { id: 'photo-gallery', name: 'Photo Hub', icon: <ImageIcon className="text-orange-400" />, type: AppType.INTERNAL },
    { id: 'one-note', name: 'OneNote Pro', icon: <Book className="text-indigo-400" />, type: AppType.INTERNAL },
    { id: 'note-pad', name: 'NotePad', icon: <Edit3 className="text-yellow-400" />, type: AppType.INTERNAL },
    { id: 'note-kids', name: 'NoteKids', icon: <Baby className="text-pink-400" />, type: AppType.INTERNAL },
  ];

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div 
      className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[520px] max-w-[95vw] h-[600px] bg-black/70 backdrop-blur-[60px] rounded-[2.5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] z-[140000] p-6 flex flex-col animate-in slide-in-from-bottom-8 duration-500"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative mb-6">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={16} />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher..." 
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-14 pr-6 text-sm text-white placeholder:text-white/20 focus:outline-none focus:bg-white/10 transition-all"
        />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar mb-4">
        <div className="grid grid-cols-4 gap-2">
          {filteredApps.map(app => (
            <button 
              key={app.id} 
              onClick={() => onOpenApp(app)}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white/5 transition-all group"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 transition-all">
                <div className="scale-110">
                   {app.icon}
                </div>
              </div>
              <span className="text-[10px] text-white/50 font-bold uppercase tracking-tight text-center truncate w-full group-hover:text-white">{app.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
        <button onClick={onOpenProfile} className="flex items-center gap-3 p-2 pr-4 hover:bg-white/5 rounded-2xl transition-all group">
          <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
             <img src={settings.profileImageUrl} alt="User" className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <span className="text-white text-xs font-black uppercase tracking-widest block leading-none mb-1">{settings.userName}</span>
            <div className="flex items-center gap-1">
               <Shield size={10} className="text-cyan-400" />
               <span className="text-[8px] text-cyan-400/80 font-black uppercase tracking-widest">Sécurisé</span>
            </div>
          </div>
        </button>
        <div className="flex gap-2">
          <button onClick={onOpenSettings} className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all text-white/40 hover:text-white"><Settings size={18} /></button>
          <button onClick={onShutdown} className="w-10 h-10 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all flex items-center justify-center border border-red-500/20"><Power size={18} /></button>
        </div>
      </div>
    </div>
  );
};

export default StartMenu;