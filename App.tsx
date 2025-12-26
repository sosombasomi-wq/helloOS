import React, { useState, useEffect, useRef } from 'react';
import StartupScreen from './components/StartupScreen';
import Desktop from './components/Desktop';
import { SystemSettings } from './types';

const App: React.FC = () => {
  const [bootStatus, setBootStatus] = useState<'booting' | 'locked' | 'ready' | 'shutdown'>('booting');
  const [isSystemError, setIsSystemError] = useState(false);
  const [settings, setSettings] = useState<SystemSettings>({
    themeUrl: 'https://4kwallpapers.com/images/walls/thumbs_3t/8710.jpg',
    profileImageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=200',
    brightness: 100,
    volume: 50,
    language: 'FR',
    userName: 'Utilisateur Hello',
    autoIdle: true,
  });
  
  const clickSound = useRef<HTMLAudioElement | null>(null);
  const successSound = useRef<HTMLAudioElement | null>(null);
  const errorSound = useRef<HTMLAudioElement | null>(null);
  const idleTimer = useRef<number | null>(null);

  // تحميل البيانات عند البدء
  useEffect(() => {
    const saved = localStorage.getItem('hello-os-pro-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
    
    clickSound.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3124.mp3');
    successSound.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-futuristic-computer-system-reboot-2336.mp3');
    errorSound.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-computer-vibe-619.mp3');
  }, []);

  // حفظ البيانات تلقائياً عند أي تغيير
  useEffect(() => {
    localStorage.setItem('hello-os-pro-settings', JSON.stringify(settings));
    
    if (clickSound.current) clickSound.current.volume = settings.volume / 300;
    if (successSound.current) successSound.current.volume = settings.volume / 100;
    if (errorSound.current) errorSound.current.volume = settings.volume / 100;
  }, [settings]);

  const triggerErrorFeedback = () => {
    if (errorSound.current) {
      errorSound.current.currentTime = 0;
      errorSound.current.play().catch(() => {});
    }
    if ("vibrate" in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
    setIsSystemError(true);
    setTimeout(() => setIsSystemError(false), 500);
  };

  const playClick = () => {
    if (clickSound.current) {
      clickSound.current.currentTime = 0;
      clickSound.current.play().catch(() => {});
    }
  };

  const playSuccess = () => {
    if (successSound.current) {
      successSound.current.currentTime = 0;
      successSound.current.play().catch(() => {});
    }
  };

  const resetIdleTimer = () => {
    if (idleTimer.current) window.clearTimeout(idleTimer.current);
    if (settings.autoIdle && bootStatus === 'ready') {
      idleTimer.current = window.setTimeout(() => {
        setBootStatus('locked');
      }, 30000); // 30 seconds for better experience
    }
  };

  useEffect(() => {
    const handleAudioInteraction = () => {
      playClick();
      resetIdleTimer();
    };

    const handleSilentInteraction = () => {
      resetIdleTimer();
    };

    window.addEventListener('mousedown', handleAudioInteraction);
    window.addEventListener('touchstart', handleAudioInteraction);
    window.addEventListener('keydown', handleAudioInteraction);
    window.addEventListener('mousemove', handleSilentInteraction);

    return () => {
      window.removeEventListener('mousedown', handleAudioInteraction);
      window.removeEventListener('touchstart', handleAudioInteraction);
      window.removeEventListener('keydown', handleAudioInteraction);
      window.removeEventListener('mousemove', handleSilentInteraction);
    };
  }, [bootStatus, settings.autoIdle]);

  const handleStartupFinish = () => {
    setBootStatus('locked');
  };

  const handleUnlock = () => {
    setBootStatus('ready');
    playSuccess();
  };

  if (bootStatus === 'shutdown') {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center cursor-pointer" onClick={() => setBootStatus('booting')}>
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center border border-white/10 animate-pulse mb-4">
           <span className="material-symbols-rounded text-white text-4xl">power_settings_new</span>
        </div>
        <span className="text-gray-500 text-[10px] uppercase font-black tracking-[0.5em]">Cliquez pour démarrer Hello OS</span>
      </div>
    );
  }

  if (bootStatus === 'locked') {
    return (
      <div 
        className={`fixed inset-0 bg-[#020202] flex flex-col items-center justify-center p-12 transition-all duration-1000 cursor-pointer overflow-hidden group ${isSystemError ? 'shake' : ''}`}
        onClick={handleUnlock}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)]"></div>
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-white/10 rounded-full animate-velocity"
              style={{
                width: Math.random() * 2 + 'px',
                height: Math.random() * 200 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: '-20%',
                animationDuration: Math.random() * 1 + 0.5 + 's',
                animationDelay: Math.random() * 2 + 's',
                opacity: Math.random() * 0.5
              }}
            />
          ))}
        </div>

        <div className="relative text-center z-10 animate-in fade-in zoom-in-95 duration-1000">
           <div className="mb-6 flex justify-center">
              <div className="w-32 h-32 rounded-full border-2 border-white/20 p-1 bg-black overflow-hidden group-hover:scale-110 transition-transform duration-700">
                 <img src={settings.profileImageUrl} alt="User" className="w-full h-full object-cover rounded-full" />
              </div>
           </div>
           <div className="text-[12vw] font-black tracking-tighter text-white drop-shadow-[0_0_80px_rgba(255,255,255,0.3)] tabular-nums leading-none mb-4">
             {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
           </div>
           <div className="inline-flex items-center gap-4 bg-white text-black px-10 py-3 rounded-full font-black text-xl uppercase tracking-[0.6em] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all duration-500">
             VOLE MODE
           </div>
           <div className="mt-8 text-white/40 text-[10px] font-black uppercase tracking-[1em] animate-pulse">
             {settings.userName}
           </div>
        </div>

        <div className="absolute bottom-12 left-0 right-0 text-center animate-bounce">
           <span className="material-symbols-rounded text-white/30 text-4xl">keyboard_double_arrow_up</span>
           <div className="text-white/20 text-[8px] font-black uppercase tracking-[0.5em] mt-2">Cliquez pour déverrouiller</div>
        </div>

        <style>{`
          @keyframes velocity {
            0% { transform: translateY(-100%) scaleY(1); opacity: 0; }
            50% { opacity: 0.5; }
            100% { transform: translateY(120vh) scaleY(2); opacity: 0; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className={`h-screen w-screen overflow-hidden ${settings.language === 'AR' ? 'rtl ottoman-script' : ''} ${isSystemError ? 'shake' : ''}`} style={{ filter: `brightness(${settings.brightness}%)` }}>
      {bootStatus === 'booting' ? (
        <StartupScreen onFinish={handleStartupFinish} />
      ) : (
        <Desktop 
          settings={settings} 
          setSettings={setSettings} 
          onShutdown={() => setBootStatus('shutdown')} 
          onLock={() => setBootStatus('locked')}
        />
      )}
    </div>
  );
};

export default App;