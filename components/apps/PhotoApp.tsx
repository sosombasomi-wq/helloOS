import React from 'react';
import { Image as ImageIcon, Heart, Share2, ZoomIn, Download } from 'lucide-react';

const PhotoApp: React.FC = () => {
  const photos = [
    { url: 'https://sosombasomi-wq.github.io/NOVA7/Theme1.jpg', title: 'Sunset Waves' },
    { url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000', title: 'Neon Flux' },
    { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000', title: 'Cyber Earth' },
    { url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000', title: 'Retro Machine' },
    { url: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=1000', title: 'Code Night' },
    { url: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?q=80&w=1000', title: 'Silicon Flow' },
  ];

  const [selected, setSelected] = React.useState(photos[0]);

  return (
    <div className="h-full flex bg-[#0a0a0a] text-white">
      <div className="w-64 border-r border-white/10 p-6 overflow-y-auto no-scrollbar">
        <h2 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
          <ImageIcon size={14} /> System Media
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {photos.map((p, i) => (
            <button 
              key={i} 
              onClick={() => setSelected(p)}
              className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${selected.url === p.url ? 'border-cyan-500 scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              <img src={p.url} className="w-full h-full object-cover" alt="" />
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-12 bg-black/40 relative">
        <div className="absolute top-8 left-8">
           <h3 className="text-lg font-black uppercase tracking-widest">{selected.title}</h3>
           <p className="text-[10px] text-white/30 uppercase font-bold">4K Resolution • RAW Format</p>
        </div>
        
        <div className="absolute top-8 right-8 flex gap-3">
           <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
             <Heart size={18} />
           </button>
           <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
             <Share2 size={18} />
           </button>
           <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
             <Download size={18} />
           </button>
        </div>

        <div className="relative group max-w-full max-h-full">
          <img 
            src={selected.url} 
            className="rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/10 max-w-full max-h-[70vh] object-contain transition-transform duration-700" 
            alt={selected.title} 
          />
          <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm rounded-3xl">
            <ZoomIn size={48} className="text-white/50" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoApp;