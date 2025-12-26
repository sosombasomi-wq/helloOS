
import React, { useState, useEffect, useCallback } from 'react';
import { Play, Search, Youtube, Sparkles, Loader2, Share2, Heart, TrendingUp, Info, Zap } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface VideoNode {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  description: string;
}

const RielTubeApp: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoNode | null>(null);
  const [videos, setVideos] = useState<VideoNode[]>([
    { id: 'ScMzIvxBSi4', title: 'Future of Neural Computing', channel: 'TechArchives', thumbnail: 'https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg', description: 'Exploring the boundary between human mind and machine code.' },
    { id: 'dQw4w9WgXcQ', title: 'System Heartbeat Analysis', channel: 'CyberCore', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', description: 'A deep dive into the rhythms of autonomous operating systems.' },
    { id: '3f-Xm8PjNl8', title: 'Synthetics and Soul', channel: 'NeoLogic', thumbnail: 'https://img.youtube.com/vi/3f-Xm8PjNl8/maxresdefault.jpg', description: 'The philosophical implications of sentient software nodes.' },
  ]);

  const searchVideos = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Find me 6 interesting YouTube video ideas about ${query}. Just give me the titles and a summary.`,
        config: {
          systemInstruction: "You are RielTube AI. Help users explore video content.",
          tools: [{ googleSearch: {} }]
        }
      });
      // Simulation of mapping found results
      const results = Array.from({ length: 6 }).map((_, i) => ({
        id: 'dQw4w9WgXcQ',
        title: `${query} Node ${i + 1}`,
        channel: 'Neural Discovery',
        thumbnail: `https://images.unsplash.com/photo-${1614850523296 + i * 100}?q=80&w=600`,
        description: `Deep analysis of ${query} synthesized from global archives.`
      }));
      setVideos(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col font-sans overflow-hidden">
      <div className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-black/40 backdrop-blur-3xl shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-600/20 flex items-center justify-center text-red-500">
            <Youtube size={24} />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.5em] text-white/80">RielTube_Stream</span>
        </div>

        <form onSubmit={searchVideos} className="flex-1 max-w-xl mx-8 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-red-500 transition-colors" size={16} />
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Global Video Archives..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-xs font-bold focus:outline-none focus:ring-2 ring-red-500/30 transition-all placeholder:text-white/10"
          />
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-gradient-to-br from-[#080808] to-black">
        {selectedVideo ? (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <button onClick={() => setSelectedVideo(null)} className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
              <Play size={12} className="rotate-180" /> Back to Feed
            </button>
            <div className="aspect-video bg-black rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              <iframe src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`} className="w-full h-full border-none" allow="autoplay; encrypted-media" allowFullScreen />
            </div>
            <div className="mt-8">
              <h1 className="text-2xl font-black uppercase tracking-tighter mb-2">{selectedVideo.title}</h1>
              <p className="text-sm text-white/40">{selectedVideo.description}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isSearching ? (
              <div className="col-span-full h-64 flex flex-col items-center justify-center gap-4">
                <Loader2 size={32} className="animate-spin text-red-500" />
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Syncing Feed...</span>
              </div>
            ) : (
              videos.map((vid, i) => (
                <div key={i} onClick={() => setSelectedVideo(vid)} className="group cursor-pointer bg-white/5 border border-white/5 rounded-3xl overflow-hidden hover:border-red-500/30 transition-all">
                  <div className="aspect-video relative overflow-hidden">
                    <img src={vid.thumbnail} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Play size={40} fill="white" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-black text-[11px] uppercase tracking-widest line-clamp-1 group-hover:text-red-400">{vid.title}</h3>
                    <span className="text-[9px] font-bold text-white/30 uppercase">{vid.channel}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RielTubeApp;
