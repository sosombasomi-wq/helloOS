import React, { useState, useEffect, useRef } from 'react';

interface StartupScreenProps {
  onFinish: () => void;
}

const StartupScreen: React.FC<StartupScreenProps> = ({ onFinish }) => {
  const [stage, setStage] = useState<'black' | 'logo' | 'exit'>('black');
  const chimeRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload chime
    chimeRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-futuristic-computer-system-reboot-2336.mp3');
    chimeRef.current.volume = 0.5;

    // Stage 1: Absolute black void for 1.5 seconds
    const timer1 = setTimeout(() => {
      setStage('logo');
      chimeRef.current?.play().catch(() => console.log('Autoplay blocked'));
    }, 1500);

    // Stage 2: Logo and loading bar
    const timer2 = setTimeout(() => {
      setStage('exit');
      setTimeout(onFinish, 1000); 
    }, 5500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[999999] flex flex-col items-center justify-center transition-all duration-1000 bg-black ${stage === 'exit' ? 'opacity-0 scale-125 blur-3xl' : 'opacity-100'}`}>
      
      {stage === 'logo' && (
        <div className="relative flex flex-col items-center animate-in zoom-in-95 fade-in duration-1000">
          <svg width="500" height="200" viewBox="0 0 500 200">
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="handwriting-text text-9xl font-black tracking-tighter">
              Hello OS
            </text>
          </svg>
          
          <div className="mt-16 flex flex-col items-center gap-8 opacity-0 animate-in fade-in slide-in-from-top-4 delay-1000 duration-1000 fill-mode-forwards">
            <div className="w-80 h-[2px] bg-white/5 rounded-full overflow-hidden relative border border-white/5">
              <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent animate-[loading_2.5s_linear_infinite]"></div>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-[1em] text-white/40 mb-2">Establishing Link</span>
              <div className="flex gap-1">
                 {[...Array(3)].map((_, i) => (
                   <div key={i} className="w-1 h-1 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default StartupScreen;