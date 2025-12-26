
import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShieldAlert, Library, Globe, Search } from 'lucide-react';

const HellopediaApp: React.FC = () => {
  const [error, setError] = useState(false);
  const targetUrl = 'https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Accueil_principal';

  return (
    <div className="h-full bg-white flex flex-col overflow-hidden relative font-sans">
      {/* Futuristic Knowledge Header */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-white/90 backdrop-blur-2xl border-b border-black/5 z-20 flex items-center justify-between px-6 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
            <Library size={16} className="text-indigo-600" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/80">Hellopédia_Archives</span>
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-indigo-500/60">Universal Data Node</span>
          </div>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full border border-black/5">
            <Globe size={10} className="text-indigo-400" />
            <span className="text-[8px] font-black uppercase tracking-widest text-black/40">Verified Knowledge Base</span>
          </div>
          <button 
            onClick={() => window.open(targetUrl, '_blank')}
            className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-indigo-600 hover:text-black transition-colors"
          >
            <ExternalLink size={12} />
            Breakout
          </button>
        </div>
      </div>

      <div className="flex-1 relative pt-12">
        {error ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-gray-50">
            <ShieldAlert size={48} className="text-indigo-500 mb-6" />
            <h2 className="text-xl font-black uppercase tracking-widest mb-2 text-black">Archive Access Denied</h2>
            <p className="text-black/40 text-[10px] font-bold uppercase tracking-widest max-w-xs leading-relaxed">
              Wikipedia's security protocols might prevent direct embedding in this node. Use the external link to access the archives.
            </p>
            <button 
              onClick={() => window.open(targetUrl, '_blank')}
              className="mt-8 px-10 py-4 bg-indigo-600 text-white font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 transition-all shadow-lg"
            >
              Open Universal Library
            </button>
          </div>
        ) : (
          <iframe 
            src={targetUrl}
            className="w-full h-full border-none bg-white"
            title="Hellopedia"
            onError={() => setError(true)}
          />
        )}
      </div>
    </div>
  );
};

export default HellopediaApp;
