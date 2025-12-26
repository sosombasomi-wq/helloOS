
import React, { useState, useEffect } from 'react';
import { Play, Search, Youtube, Sparkles, Loader2, Share2, Heart, TrendingUp, Info } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface VideoNode {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  description: string;
}

const VidCoreApp: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoNode | null>(null);
  const [videos, setVideos] = useState<VideoNode[]>([
    { id: 'ScMzIvxBSi4', title: 'Future of Neural Computing', channel: 'TechArchives', thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600', description: 'Exploring the boundary between human mind and machine code.' },
    { id: 'dQw4w9WgXcQ', title: 'System Heartbeat Analysis', channel: 'CyberCore', thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=600', description: 'A deep dive into the rhythms of autonomous operating systems.' },
    { id: '3f-Xm8PjNl8', title: 'Synthetics and Soul', channel: 'NeoLogic', thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=600', description: 'The philosophical implications of sentient software nodes.' },
    { id: 'jNQXAC9IVRw', title: 'Quantum Encryption Protocols', channel: 'VoidSecurity', thumbnail: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600', description: 'Securing the data streams of the next millennium.' }
  ]);

  const searchVideos = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I need a list of 6 interesting videos about "${query}". Provide titles and a brief futuristic description for each. Focus on tech, science, and futuristic topics.`,
        config: {
          systemInstruction: "You are the VidCore Content Engine. Help users find information about videos. Since you cannot provide direct YouTube IDs easily, generate a convincing set of futuristic metadata and use common public tech video identifiers if possible, or just create high-quality placeholders.",
          tools: [{ googleSearch: {} }]
        }
      });

      // Parsing simulation - in a real app we'd map search results to actual IDs
      // Here we'll update the list with "Neural Findings"
      const newVideos = Array.from({ length: 6 }).map((_, i) => ({
        id: 'dQw4w9WgXcQ', // Placeholder common ID
        title: `${query} Node ${i + 1}`,
        channel: 'Neural Discovery',
        thumbnail: `https://images.unsplash.com/photo-${1614850523296 + i * 1000}?q=80&w=600`,
        description: `Deep analysis of ${query} synthesized from global archives.`
      }));
      setVideos(newVideos);
    } catch (err) {
      console.error("Discovery error:", err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col font-mono overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-black/40 backdrop-blur-3xl shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/20 flex items-center justify-center text-red-500">
            <Youtube size={24} />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.5em] text-white/80">VidCore_Discovery</span>
        </div>

        <form onSubmit={searchVideos} className="flex-1 max-w-xl mx-8 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-red-500 transition-colors" size={16} />
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Global Archives..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-xs font-bold focus:outline-none focus:ring-2 ring-red-500/30 transition-all placeholder:text-white/10"
          />
        </form>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors">
            <TrendingUp size={14} />
            Trending
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-gradient-to-br from-[#080808] to-black">
          {selectedVideo ? (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <button 
                onClick={() => setSelectedVideo(null)}
                className="mb-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors"
              >
                <Play size={12} className="rotate-180" /> Back to Feed
              </button>

              <div className="aspect-video bg-black rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative group">
                 <iframe 
                   src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                   className="w-full h-full border-none"
                   allow="autoplay; encrypted-media"
                   allowFullScreen
                 />
              </div>

              <div className="mt-8 flex justify-between items-start gap-8">
                <div className="flex-1">
                  <h1 className="text-3xl font-black uppercase tracking-tighter mb-4">{selectedVideo.title}</h1>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-black text-xs border border-white/10">{selectedVideo.channel[0]}</div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest">{selectedVideo.channel}</div>
                      <div className="text-[10px] text-white/20 font-bold uppercase tracking-tight">Verified Source Node</div>
                    </div>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed uppercase tracking-tight max-w-2xl">{selectedVideo.description}</p>
                </div>
                
                <div className="flex flex-col gap-3 shrink-0">
                  <button className="px-8 py-3 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 transition-all">Download Feed</button>
                  <div className="flex gap-2">
                    <button className="flex-1 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all"><Heart size={18} /></button>
                    <button className="flex-1 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all"><Share2 size={18} /></button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-8">
                <Sparkles size={18} className="text-red-500" />
                <h2 className="text-xs font-black uppercase tracking-[0.5em] text-white/40">Neural_Curated_Feed</h2>
              </div>

              {isSearching ? (
                <div className="h-64 flex flex-col items-center justify-center gap-6 opacity-50">
                   <Loader2 size={48} className="animate-spin text-red-500" />
                   <div className="text-[10px] font-black uppercase tracking-[0.4em]">Linking with YouTube Archives...</div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {videos.map((vid, i) => (
                    <div 
                      key={i}
                      onClick={() => setSelectedVideo(vid)}
                      className="group cursor-pointer bg-white/5 border border-white/5 rounded-[2rem] overflow-hidden hover:border-red-500/30 transition-all hover:translate-y-[-4px]"
                    >
                      <div className="aspect-video relative overflow-hidden">
                        <img src={vid.thumbnail} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white">
                              <Play size={24} fill="white" />
                           </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-black text-[11px] uppercase tracking-widest mb-2 line-clamp-1 group-hover:text-red-400 transition-colors">{vid.title}</h3>
                        <div className="flex items-center justify-between">
                           <span className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">{vid.channel}</span>
                           <Info size={12} className="text-white/10" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar */}
        {!selectedVideo && (
          <div className="w-72 border-l border-white/5 bg-black/40 p-8 hidden lg:block shrink-0">
             <div className="mb-10">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-6">Neural Stats</h3>
                <div className="space-y-4">
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[8px] uppercase tracking-widest text-white/40 mb-1">Archive Size</div>
                      <div className="text-lg font-black tracking-tighter">4.2 PB</div>
                   </div>
                   <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[8px] uppercase tracking-widest text-white/40 mb-1">Latency</div>
                      <div className="text-lg font-black tracking-tighter text-emerald-400">12ms</div>
                   </div>
                </div>
             </div>

             <div className="p-6 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-[2rem] border border-red-500/20">
                <div className="text-red-400 mb-2 font-black text-[10px] uppercase tracking-widest">Core Status</div>
                <div className="text-xs font-bold leading-relaxed uppercase tracking-tight text-white/70">All video nodes are currently broadcasting at maximum fidelity.</div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VidCoreApp;
