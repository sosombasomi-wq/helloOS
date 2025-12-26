import React, { useState, useEffect } from 'react';
import { SystemSettings } from '../../types';
import { Image, Sun, Volume2, Wifi, Bluetooth, Settings2, ShieldCheck, Activity, Languages, UserCircle, LogOut, Lock, MonitorOff, Power } from 'lucide-react';

interface SettingsAppProps {
  settings: SystemSettings;
  setSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
  onLock: () => void;
  onShutdown: () => void;
}

const SettingsApp: React.FC<SettingsAppProps> = ({ settings, setSettings, onLock, onShutdown }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  const handleBluetoothPair = async () => {
    try {
      setIsScanning(true);
      // @ts-ignore
      const device = await navigator.bluetooth.requestDevice({ acceptAllDevices: true });
      alert(`Node Linked: ${device.name || 'External Core'}`);
    } catch (e) {
      console.warn("Signal blocked.");
    } finally {
      setIsScanning(false);
    }
  };

  const UIStrings = {
    EN: { 
      title: "Configuration", 
      lang: "Language", 
      appearance: "Appearance", 
      theme: "Wallpaper URL", 
      security: "System Security",
      autoIdle: "Auto Idle Mode",
      autoIdleDesc: "Hibernates after 15s of inactivity"
    },
    AR: { 
      title: "الإعدادات", 
      lang: "اللغة", 
      appearance: "المظهر", 
      theme: "رابط الخلفية", 
      security: "أمان النظام",
      autoIdle: "خمول تلقائي",
      autoIdleDesc: "تنشيط شاشة التوقف بعد 15 ثانية"
    },
    FR: { 
      title: "Configuration", 
      lang: "Langue", 
      appearance: "Apparence", 
      theme: "Lien Fond d'écran", 
      security: "Sécurité",
      autoIdle: "Veille Automatique",
      autoIdleDesc: "Hibernation après 15s d'inactivité"
    }
  };

  const S = UIStrings[settings.language];

  return (
    <div className="p-8 text-white h-full bg-[#0a0a0a] flex flex-col gap-10 overflow-y-auto no-scrollbar pb-20">
      <div className="flex items-center justify-between border-b border-white/5 pb-8">
        <div>
           <h1 className="text-3xl font-black uppercase tracking-tighter">{S.title}</h1>
           <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] mt-1">HelloOS Node 07-X</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={onLock}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all group"
          >
            <Lock size={18} className="group-hover:text-cyan-400" />
          </button>
          <button 
            onClick={onShutdown}
            className="w-10 h-10 rounded-full bg-red-500/10 hover:bg-red-500 flex items-center justify-center transition-all group"
          >
            <LogOut size={18} className="text-red-500 group-hover:text-white" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Localization */}
        <section className="bg-white/5 p-8 rounded-[32px] border border-white/10 flex flex-col gap-6">
          <div className="flex items-center gap-4 text-cyan-400">
            <Languages size={24} />
            <h2 className="font-bold text-lg uppercase tracking-widest">{S.lang}</h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['EN', 'AR', 'FR'] as const).map(l => (
              <button 
                key={l}
                onClick={() => setSettings({ ...settings, language: l })}
                className={`py-3 rounded-2xl text-xs font-black uppercase transition-all ${settings.language === l ? 'bg-cyan-500 text-black' : 'bg-white/5 hover:bg-white/10 text-white/40'}`}
              >
                {l}
              </button>
            ))}
          </div>
        </section>

        {/* User Node */}
        <section className="bg-white/5 p-8 rounded-[32px] border border-white/10 flex flex-col gap-6">
          <div className="flex items-center gap-4 text-purple-400">
            <UserCircle size={24} />
            <h2 className="font-bold text-lg uppercase tracking-widest">User Node</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full border border-white/10 overflow-hidden shrink-0 bg-black">
              <img src={settings.profileImageUrl} alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Node Identifier</label>
                <input 
                  type="text" 
                  value={settings.userName}
                  onChange={(e) => setSettings({ ...settings, userName: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-2 ring-purple-500/50"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Avatar Link</label>
                <input 
                  type="text" 
                  value={settings.profileImageUrl}
                  onChange={(e) => setSettings({ ...settings, profileImageUrl: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-2 ring-purple-500/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Appearance & System */}
        <section className="bg-white/5 p-8 rounded-[32px] border border-white/10 flex flex-col gap-8">
          <div className="flex items-center gap-4 text-orange-400">
            <Image size={24} />
            <h2 className="font-bold text-lg uppercase tracking-widest">{S.appearance}</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-3">{S.theme}</label>
              <input 
                type="text" 
                value={settings.themeUrl}
                onChange={(e) => setSettings({ ...settings, themeUrl: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-1 ring-orange-500/50"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Luminance</label>
                <span className="text-xs font-bold text-orange-400">{settings.brightness}%</span>
              </div>
              <input 
                type="range" 
                min="20" max="100" 
                value={settings.brightness}
                onChange={(e) => setSettings({ ...settings, brightness: parseInt(e.target.value) })}
                className="w-full accent-orange-400"
              />
            </div>

            {/* Auto Idle Toggle */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl transition-all ${settings.autoIdle ? 'bg-cyan-500/10 text-cyan-400' : 'bg-white/5 text-white/20'}`}>
                  <MonitorOff size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm">{S.autoIdle}</p>
                  <p className="text-[9px] text-white/30 uppercase font-bold tracking-tight">{S.autoIdleDesc}</p>
                </div>
              </div>
              <button 
                onClick={() => setSettings({ ...settings, autoIdle: !settings.autoIdle })}
                className={`w-14 h-7 rounded-full transition-all relative ${settings.autoIdle ? 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-white/10'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${settings.autoIdle ? 'left-8' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        {/* Connectivity */}
        <section className="bg-white/5 p-8 rounded-[32px] border border-white/10 flex flex-col gap-6">
          <div className="flex items-center gap-4 text-emerald-400">
            <Wifi size={24} />
            <h2 className="font-bold text-lg uppercase tracking-widest">Connectivity</h2>
          </div>
          <div className="space-y-4">
            <div className="bg-black/40 p-5 rounded-3xl flex items-center justify-between border border-white/5">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${isOnline ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                  <Wifi size={20} />
                </div>
                <div>
                   <p className="font-bold text-sm">Internet Node</p>
                   <p className="text-[10px] text-white/30 uppercase font-black">{isOnline ? 'Broadcasting' : 'Offline'}</p>
                </div>
              </div>
              <div className={`h-2 w-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-red-500 shadow-[0_0_10px_red]'}`}></div>
            </div>

            <button 
              onClick={handleBluetoothPair}
              disabled={isScanning}
              className="w-full bg-black/40 p-5 rounded-3xl flex items-center justify-between border border-white/5 hover:bg-white/5 transition-all disabled:opacity-50"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500">
                  <Bluetooth size={20} className={isScanning ? 'animate-spin' : ''} />
                </div>
                <div className="text-left">
                   <p className="font-bold text-sm">Hardware Link</p>
                   <p className="text-[10px] text-white/30 uppercase font-black">Scan Nodes</p>
                </div>
              </div>
              <span className="material-symbols-rounded text-white/20">chevron_right</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsApp;