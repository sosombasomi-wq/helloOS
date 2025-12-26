import React, { useState } from 'react';
import { Youtube, ExternalLink, ShieldCheck, Zap, RotateCcw, Maximize2 } from 'lucide-react';

const YoutubeApp: React.FC = () => {
  const [error, setError] = useState(false);
  const targetUrl = 'https://yewtu.be/feed/trending';

  return (
    <div className="h-full bg-black flex flex-col overflow-hidden relative font-sans text-white">
      {/* Vole-Style Header */}
      <div className="h-14 border-b-2 border-white px-6 flex items-center justify-between bg-black shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 bg-white flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <Youtube size={22} strokeWidth={3} />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white">VOLE_TUBE</span>
            <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_5px_red]"></div>
               <span className="text-[7px] font-black uppercase tracking-widest text-red-600">Archival Stream: Active</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full">
            <ShieldCheck size={10} className="text-emerald-400" />
            <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Secure_Sync</span>
          </div>
          
          <button 
            onClick={() => window.open(targetUrl, '_blank')}
            className="flex items-center gap-2 px-5 py-2 bg-white text-black font-black uppercase text-[9px] tracking-widest hover:bg-red-600 hover:text-white transition-all group"
          >
            <ExternalLink size={12} className="group-hover:scale-110 transition-transform" />
            Breakout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative bg-[#050505]">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 bg-white flex items-center justify-center text-black mb-8 animate-pulse shadow-[0_0_50px_rgba(255,255,255,0.2)]">
               <Zap size={40} />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-widest mb-4">Neural Handshake Refused</h2>
            <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] max-w-sm mb-10 leading-relaxed">
              The external stream <b>[yewtu.be]</b> refused direct synaptic embedding. Access the dedicated archive node via Breakout.
            </p>
            <button 
              onClick={() => window.open(targetUrl, '_blank')}
              className="px-10 py-4 bg-white text-black font-black uppercase text-[10px] tracking-[0.4em] hover:bg-red-600 hover:text-white transition-all shadow-xl"
            >
              Launch External Node
            </button>
          </div>
        ) : (
          <>
            <iframe 
              src={targetUrl}
              className="w-full h-full border-none grayscale hover:grayscale-0 transition-all duration-1000"
              title="VoleTube Stream"
              onError={() => setError(true)}
            />
            {/* Vole Decoration */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10 pointer-events-none"></div>
          </>
        )}
      </div>

      {/* Vitals Footer */}
      <div className="h-8 bg-black border-t border-white/5 px-6 flex items-center justify-between opacity-40 pointer-events-none shrink-0">
        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest">
          <Maximize2 size={10} />
          <span>Fidelity: 4K_ENHANCED</span>
        </div>
        <div className="text-[8px] font-black uppercase tracking-widest">
          Sync_ID: VOLE_YOUTUBE_ENGINE
        </div>
      </div>
    </div>
  );
};

export default YoutubeApp;