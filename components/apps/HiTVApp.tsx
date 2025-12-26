
import React, { useState } from 'react';
import { MonitorPlay, ExternalLink, ShieldAlert } from 'lucide-react';

const HiTVApp: React.FC = () => {
  const [error, setError] = useState(false);
  const targetUrl = 'https://home.hitv.vip/ar-ae/';

  return (
    <div className="h-full bg-black flex flex-col overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-10 bg-black/80 backdrop-blur-md border-b border-white/5 z-20 flex items-center justify-between px-6 pointer-events-none">
        <div className="flex items-center gap-3">
          <MonitorPlay size={14} className="text-orange-500" />
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/70">HiTV Neural Stream</span>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => window.open(targetUrl, '_blank')}
            className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-orange-400 hover:text-white transition-colors"
          >
            <ExternalLink size={10} />
            Breakout
          </button>
        </div>
      </div>

      <div className="flex-1 relative pt-10">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-[#050505]">
            <ShieldAlert size={48} className="text-orange-500 mb-6" />
            <h2 className="text-xl font-black uppercase tracking-widest mb-2 text-white">Handshake Refused</h2>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest max-w-xs leading-relaxed">
              HiTV security protocols may prevent direct embedding. Use Breakout mode.
            </p>
          </div>
        ) : (
          <iframe 
            src={targetUrl}
            className="w-full h-full border-none bg-white"
            title="HiTV"
            onError={() => setError(true)}
          />
        )}
      </div>
    </div>
  );
};

export default HiTVApp;
