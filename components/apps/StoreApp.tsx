
import React from 'react';
import { ShoppingBag, Download, Star, ShieldCheck, Zap, Globe, Clapperboard, Rocket, Mic } from 'lucide-react';

interface StoreAppProps {
  onOpenApp: (app: any) => void;
}

const StoreApp: React.FC<StoreAppProps> = ({ onOpenApp }) => {
  const marketplaceApps = [
    { 
      id: 'helloflix-app', 
      name: 'Helloflix', 
      desc: 'A massive archive of cinematic nodes.', 
      icon: <Clapperboard className="text-red-500" />, 
      cat: 'Movies',
      rating: '4.9'
    },
    { 
      id: 'nova-app', 
      name: 'Nova VII', 
      desc: 'The legendary external neural hub.', 
      icon: <Rocket className="text-cyan-400" />, 
      cat: 'System',
      rating: '5.0'
    },
    { 
      id: 'riel-browser', 
      name: 'Riel Browser', 
      desc: 'Advanced neural web navigation.', 
      icon: <Globe className="text-blue-400" />, 
      cat: 'Web',
      rating: '4.8'
    }
  ];

  return (
    <div className="h-full bg-[#080808] text-white flex flex-col overflow-hidden font-sans">
      <div className="h-20 border-b border-white/5 px-10 flex items-center justify-between bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-lg">
            <ShoppingBag size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black italic tracking-tighter leading-none">NEURAL STORE</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-cyan-400/60 mt-1">Global Module Repository</span>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="text-[9px] font-black uppercase tracking-widest">Verified Nodes</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <Zap size={20} className="text-yellow-400 animate-pulse" />
              <h2 className="text-xs font-black uppercase tracking-[0.5em] text-white/40">Featured Web Modules</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {marketplaceApps.map((app, i) => (
                <div 
                  key={i}
                  className="group bg-white/5 border border-white/5 rounded-[2.5rem] p-8 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    {app.icon}
                  </div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-black flex items-center justify-center text-3xl shadow-xl border border-white/5">
                      {app.icon}
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star size={12} fill="currentColor" />
                        <span className="text-[10px] font-black">{app.rating}</span>
                      </div>
                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20 mt-1">{app.cat}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-widest mb-2">{app.name}</h3>
                  <p className="text-xs text-white/40 leading-relaxed font-medium uppercase tracking-tight mb-8">{app.desc}</p>
                  
                  <button 
                    onClick={() => onOpenApp({ 
                      id: app.id, 
                      name: app.name, 
                      icon: <span className="material-symbols-rounded">{app.id === 'helloflix-app' ? 'movie' : (app.id === 'nova-app' ? 'rocket_launch' : 'explore')}</span> 
                    })}
                    className="w-full py-4 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-2xl hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={14} />
                    Deploy Module
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-10 bg-white/5 rounded-[3rem] border border-white/5 flex flex-col items-center text-center gap-6">
            <Globe size={48} className="text-white/10" />
            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-2">Infinite Archives</h3>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold max-w-sm">Every web node is a potential app. Use Riel Browser to explore and bookmark global data streams.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreApp;
