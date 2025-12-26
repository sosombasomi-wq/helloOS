
import React, { useState } from 'react';
import { Clapperboard, ExternalLink, RotateCcw, ShieldCheck, Zap, Maximize2 } from 'lucide-react';

const HelloflixApp: React.FC = () => {
  const [error, setError] = useState(false);
  const targetUrl = 'https://moviebox.ph/';

  return (
    <div className="h-full bg-black flex flex-col overflow-hidden relative font-sans text-white">
      {/* Top Navigation Bar */}
      <div className="h-12 border-b border-red-500/20 px-6 flex items-center justify-between bg-black/60 backdrop-blur-3xl shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-600/20 flex items-center justify-center text-red-500 shadow-[0_0_15px_rgba(220,38,38,0.2)]">
            <Clapperboard size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Helloflix_Cinema</span>
            <div className="flex items-center gap-1.5">
               <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse"></div>
               <span className="text-[7px] font-black uppercase tracking-widest text-red-500/60">Cinematic Node: Stable</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <ShieldCheck size={10} className="text-emerald-400" />
            <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Neural_Secured</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => window.location.reload()}
              className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors"
              title="Reload Node"
            >
              <RotateCcw size={14} />
            </button>
            <button 
              onClick={() => window.open(targetUrl, '_blank')}
              className="flex items-center gap-2 px-4 py-1.5 bg-red-600/10 hover:bg-red-600 border border-red-500/20 rounded-xl text-[9px] font-black uppercase tracking-widest text-red-500 hover:text-white transition-all group"
            >
              <ExternalLink size={12} className="group-hover:scale-110 transition-transform" />
              Breakout
            </button>
          </div>
        </div>
      </div>

      {/* Main Webview Content */}
      <div className="flex-1 relative bg-black">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center border border-red-500/20 mb-8 animate-pulse">
               <Zap size={40} className="text-red-500" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-widest mb-4">Sync_Gateway Refused</h2>
            <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] max-w-sm mb-10 leading-relaxed">
              The external cinematic node <b>[moviebox.ph]</b> refused direct synaptic embedding. Use Breakout mode for full access.
            </p>
            <button 
              onClick={() => window.open(targetUrl, '_blank')}
              className="px-10 py-4 bg-red-600 text-white rounded-full font-black uppercase text-[10px] tracking-[0.4em] shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-105 transition-all"
            >
              Launch External Gateway
            </button>
          </div>
        ) : (
          <>
            <iframe 
              src={targetUrl}
              className="w-full h-full border-none bg-black"
              title="Helloflix Stream"
              onError={() => setError(true)}
            />
            {/* Subtle Overlay for protection */}
            <div className="absolute inset-0 pointer-events-none border-t border-white/5"></div>
          </>
        )}
      </div>

      {/* Footer Info */}
      <div className="h-8 bg-black border-t border-white/5 px-6 flex items-center justify-between opacity-30 pointer-events-none shrink-0">
        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest">
          <Maximize2 size={10} />
          <span>Fidelity: 4K_READY</span>
        </div>
        <div className="text-[8px] font-black uppercase tracking-widest">
          Node_ID: 0xFX_MOVIE_CORE
        </div>
      </div>
    </div>
  );
};

export default HelloflixApp;
