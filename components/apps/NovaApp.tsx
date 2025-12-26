
import React, { useState } from 'react';
import { Rocket, Globe, ExternalLink, RefreshCcw, ShieldAlert } from 'lucide-react';

const NovaApp: React.FC = () => {
  const [error, setError] = useState(false);
  const targetUrl = 'https://sosombasomi-wq.github.io/NOVA7/';

  return (
    <div className="h-full bg-black flex flex-col overflow-hidden relative">
      {/* HUD Header overlay */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-black/60 backdrop-blur-md border-b border-cyan-500/20 z-20 flex items-center justify-between px-6 pointer-events-none">
        <div className="flex items-center gap-3">
          <Rocket size={16} className="text-cyan-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/70">Nova VII Interface</span>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => window.open(targetUrl, '_blank')}
            className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-cyan-400 hover:text-white transition-colors"
          >
            <ExternalLink size={12} />
            Breakout
          </button>
        </div>
      </div>

      <div className="flex-1 relative pt-12">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-[#050505]">
            <ShieldAlert size={48} className="text-orange-500 mb-6" />
            <h2 className="text-xl font-black uppercase tracking-widest mb-2 text-white">Neural Handshake Denied</h2>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest max-w-xs leading-relaxed">
              The Nova VII node refused direct embedding. This is a common security protocol for external archives.
            </p>
            <button 
              onClick={() => window.open(targetUrl, '_blank')}
              className="mt-8 px-10 py-4 bg-cyan-500 text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              Open External Core
            </button>
          </div>
        ) : (
          <iframe 
            src={targetUrl}
            className="w-full h-full border-none"
            title="Nova VII"
            onError={() => setError(true)}
          />
        )}
      </div>

      {/* Futuristic frame details */}
      <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 z-30"></div>
    </div>
  );
};

export default NovaApp;
