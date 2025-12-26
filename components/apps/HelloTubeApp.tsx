import React, { useState, useEffect } from 'react';
import { Search, Youtube, Play, Zap, ShieldAlert, Radio, ArrowLeft, Maximize2, TrendingUp, Activity, Loader2, Clock, Eye, User, Share2, Heart, X, Film, Info, PlayCircle } from 'lucide-react';

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  publishedAt: string;
  description: string;
  viewCount?: string;
  duration?: string;
}

const HelloTubeApp: React.FC = () => {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Official YouTube Data API Key
  const YT_API_KEY = 'AIzaSyCpoFeO6LdFYeU8ZoIX3HOZ7g8urpai9v4';

  const formatViewCount = (views: string) => {
    const num = parseInt(views);
    if (isNaN(num)) return 'ARCHIVE_DATA';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return views;
  };

  const parseDuration = (duration: string) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return 'HD';
    const hours = (parseInt(match[1]) || 0);
    const minutes = (parseInt(match[2]) || 0);
    const seconds = (parseInt(match[3]) || 0);
    if (hours > 0) return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const fetchVideos = async (searchQuery: string = 'Vole Mode Technology 4K') => {
    setIsLoading(true);
    setError(null);
    try {
      // Step 1: Search for videos via Google API
      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=12&type=video&q=${encodeURIComponent(searchQuery)}&key=${YT_API_KEY}`
      );

      if (!searchResponse.ok) {
        const data = await searchResponse.json();
        throw new Error(data.error?.message || 'Handshake Denied by YouTube Node');
      }

      const searchData = await searchResponse.json();
      const videoIds = searchData.items.map((item: any) => item.id.videoId).join(',');

      // Step 2: Fetch detailed metadata (statistics and contentDetails)
      const detailResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails,snippet&id=${videoIds}&key=${YT_API_KEY}`
      );

      if (!detailResponse.ok) throw new Error('Metadata Synchronization Failed');

      const detailData = await detailResponse.json();
      const mappedVideos: VideoItem[] = detailData.items.map((item: any) => ({
        id: item.id,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        channel: item.snippet.channelTitle,
        publishedAt: new Date(item.snippet.publishedAt).toLocaleDateString(),
        description: item.snippet.description,
        viewCount: formatViewCount(item.statistics.viewCount),
        duration: parseDuration(item.contentDetails.duration)
      }));

      setVideos(mappedVideos);
    } catch (err: any) {
      console.error('HelloTube Sync Error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) fetchVideos(query);
  };

  return (
    <div className="h-full bg-black text-white flex flex-col font-sans overflow-hidden selection:bg-red-600">
      {/* Vole-Luxe Header */}
      <header className="h-24 border-b-4 border-white px-10 flex items-center justify-between bg-black shrink-0 z-50 relative">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-red-600 animate-pulse"></div>
        
        <div 
          className="flex items-center gap-6 cursor-pointer group" 
          onClick={() => { setSelectedVideo(null); fetchVideos(); }}
        >
          <div className="w-14 h-14 bg-white flex items-center justify-center text-black shadow-[0_0_50px_rgba(255,255,255,0.2)] group-hover:bg-red-600 group-hover:text-white transition-all duration-700">
            <Youtube size={32} strokeWidth={3} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black uppercase tracking-[0.4em] italic leading-none group-hover:text-red-600 transition-colors">HELLO_TUBE</h1>
            <div className="flex items-center gap-2 mt-1">
               <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping shadow-[0_0_10px_red]"></div>
               <span className="text-[9px] font-black uppercase tracking-[0.2em] text-red-600">GOOGLE_V3_NODE_STABLE</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-16 relative">
          <div className="relative flex items-center group">
            <Search className="absolute left-6 text-white/20 group-focus-within:text-red-500 transition-colors" size={20} />
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="QUERY GLOBAL ARCHIVES..."
              className="w-full bg-white/5 border-2 border-white/10 rounded-none py-5 pl-16 pr-8 text-xs font-black uppercase tracking-widest outline-none focus:border-red-600 focus:bg-white focus:text-black transition-all"
            />
          </div>
        </form>

        <div className="flex items-center gap-8">
           <button onClick={() => fetchVideos('Trending 4K')} className="flex flex-col items-center gap-1 group">
             <Zap size={24} className="text-white/40 group-hover:text-red-600 group-hover:scale-125 transition-all" />
             <span className="text-[8px] font-black uppercase tracking-widest opacity-20 group-hover:opacity-100">BOOST</span>
           </button>
           <div className="h-10 w-[2px] bg-white/10"></div>
           <Radio size={22} className="text-red-600 animate-pulse" />
        </div>
      </header>

      {/* Main Grid Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar p-12 bg-[#020202] relative">
        {/* Background Grids */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '80px 80px' }}></div>
        
        {selectedVideo ? (
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-700 max-w-7xl mx-auto pb-32">
            <button 
              onClick={() => setSelectedVideo(null)} 
              className="mb-12 flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-white/40 hover:text-red-600 transition-all group"
            >
               <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> BACK_TO_FEED
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
               <div className="lg:col-span-2 space-y-12">
                  <div className="aspect-video bg-black border-[10px] border-white shadow-[0_0_100px_rgba(255,255,255,0.05)] relative group overflow-hidden">
                    <iframe 
                      src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                      className="w-full h-full border-none grayscale hover:grayscale-0 transition-all duration-1000"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="space-y-8">
                      <h2 className="text-5xl font-black uppercase tracking-tighter leading-none italic drop-shadow-2xl" dangerouslySetInnerHTML={{ __html: selectedVideo.title }} />
                      <div className="flex items-center gap-8 py-8 border-y border-white/10">
                         <div className="w-16 h-16 bg-white text-black font-black flex items-center justify-center text-3xl italic">{selectedVideo.channel[0]}</div>
                         <div className="flex-1">
                            <span className="text-2xl font-black uppercase tracking-widest block">{selectedVideo.channel}</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-red-600 mt-1 block">VERIFIED_CLOUD_NODE</span>
                         </div>
                         <div className="flex gap-4">
                            <button className="p-4 bg-white/5 hover:bg-red-600 transition-all rounded-full"><Heart size={20} /></button>
                            <button className="p-4 bg-white/5 hover:bg-white hover:text-black transition-all rounded-full"><Share2 size={20} /></button>
                         </div>
                      </div>
                      <div className="p-8 bg-white/5 border border-white/5 rounded-3xl">
                        <p className="text-lg text-white/50 leading-relaxed font-bold uppercase tracking-tight italic">
                          {selectedVideo.description || "Metadata stream encrypted."}
                        </p>
                      </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="bg-white/5 border-4 border-white p-10 space-y-10 shadow-2xl">
                      <div className="flex justify-between items-center text-[12px] font-black uppercase tracking-widest">
                         <span className="text-white/20 italic">Global_Signal</span>
                         <span className="text-white">{selectedVideo.viewCount} VIEWS</span>
                      </div>
                      <div className="flex justify-between items-center text-[12px] font-black uppercase tracking-widest">
                         <span className="text-white/20 italic">Archive_Sync</span>
                         <span className="text-white">{selectedVideo.publishedAt}</span>
                      </div>
                      <div className="h-[2px] bg-white/10"></div>
                      <button className="w-full py-6 bg-white text-black font-black uppercase text-[12px] tracking-[0.5em] hover:bg-red-600 hover:text-white transition-all shadow-xl active:scale-95">EXTRACT_DATA</button>
                      <button className="w-full py-6 border-2 border-white/20 text-white/40 font-black uppercase text-[12px] tracking-[0.5em] hover:border-white hover:text-white transition-all active:scale-95">MIRROR_NODE</button>
                  </div>
                  
                  <div className="p-10 bg-red-600/10 border border-red-600/30 rounded-3xl flex flex-col gap-6">
                    <TrendingUp size={40} className="text-red-600" />
                    <div>
                      <h4 className="text-sm font-black uppercase tracking-widest">Neural Stream Optimized</h4>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mt-2 leading-relaxed">Latency is balanced at 4.2ms. Handshake established with Google V3 endpoint.</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="max-w-[1600px] mx-auto pb-32">
            {isLoading ? (
              <div className="h-[60vh] flex flex-col items-center justify-center gap-12">
                <div className="relative">
                  <div className="w-40 h-40 border-[16px] border-white/5 border-t-red-600 animate-spin rounded-full"></div>
                  <Loader2 size={48} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white animate-pulse" />
                </div>
                <div className="text-center">
                   <h2 className="text-4xl font-black uppercase tracking-[0.8em] text-white mb-4 italic animate-pulse">SYNCING_CLOUD</h2>
                   <p className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20">Establishing Secure Link with Google Neural Archives...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-12">
                {videos.map((item, idx) => (
                  <div 
                    key={item.id || idx} 
                    onClick={() => setSelectedVideo(item)} 
                    className="group cursor-pointer bg-black border-2 border-white/10 hover:border-red-600 transition-all duration-700 relative flex flex-col hover:-translate-y-3"
                  >
                    <div className="aspect-video relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
                      <img 
                        src={item.thumbnail} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-70 group-hover:opacity-100" 
                        alt="" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-y-6 group-hover:translate-y-0">
                         <div className="w-16 h-16 bg-white flex items-center justify-center text-black shadow-2xl rounded-2xl">
                            <Play size={32} fill="black" />
                         </div>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white text-black font-black px-4 py-1.5 text-[10px] uppercase tracking-widest italic shadow-xl">
                        {item.duration}
                      </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col relative bg-gradient-to-b from-[#0a0a0a] to-black">
                      <div className="absolute top-0 right-8 -translate-y-1/2 w-10 h-10 bg-red-600 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center text-white scale-0 group-hover:scale-100 shadow-xl">
                         <Film size={18} />
                      </div>
                      <h3 className="font-black text-xl uppercase tracking-tight mb-6 line-clamp-2 leading-none group-hover:text-red-600 transition-colors italic" dangerouslySetInnerHTML={{ __html: item.title }} />
                      <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                         <div className="flex flex-col">
                            <span className="text-[11px] font-black text-white uppercase tracking-widest italic">{item.channel}</span>
                            <div className="flex items-center gap-2 mt-1">
                               <Eye size={12} className="text-red-600" />
                               <span className="text-[9px] font-black text-red-600/60 uppercase tracking-[0.1em]">{item.viewCount} SIGNALS</span>
                            </div>
                         </div>
                         <div className="text-[9px] font-black text-white/20 uppercase tracking-widest italic">{item.publishedAt}</div>
                      </div>
                    </div>
                    
                    {/* Technical Aesthetic Accents */}
                    <div className="absolute -top-[2px] -left-[2px] w-8 h-8 border-t-4 border-l-4 border-white opacity-20 group-hover:opacity-100 transition-all group-hover:scale-125"></div>
                    <div className="absolute -bottom-[2px] -right-[2px] w-8 h-8 border-b-4 border-r-4 border-white opacity-20 group-hover:opacity-100 transition-all group-hover:scale-125"></div>
                  </div>
                ))}
              </div>
            )}
            
            {error && !isLoading && (
              <div className="h-[60vh] flex flex-col items-center justify-center gap-12 text-center">
                <ShieldAlert size={120} className="text-red-600 animate-bounce" strokeWidth={1} />
                <div>
                  <h3 className="text-5xl font-black uppercase tracking-[0.4em] mb-4 italic text-red-600">LINK_FAILURE</h3>
                  <p className="text-xs font-black uppercase tracking-[0.5em] text-white/20 max-w-2xl mx-auto leading-relaxed">{error}</p>
                  <button onClick={() => fetchVideos()} className="mt-12 px-10 py-4 bg-red-600 text-white font-black uppercase text-[10px] tracking-widest shadow-xl hover:scale-105 transition-all">RE-SYNC_GATEWAY</button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Vital Bar Footer */}
      <footer className="h-14 bg-black border-t-4 border-white px-10 flex items-center justify-between shrink-0 z-50 overflow-hidden relative">
        <div className="flex items-center gap-12">
           <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic text-white/60">NODE_LATENCY: 4.2MS</span>
           </div>
           <div className="h-6 w-[2px] bg-white/10"></div>
           <div className="flex items-center gap-4 text-white/40">
              <Info size={16} className="text-red-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">INSTANCE: GOOGLE_CLOUD_V3</span>
           </div>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-3 text-white/20">
             <User size={16} />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">VOLE_PROTOCOL_ACTIVE</span>
           </div>
           <div className="h-6 w-[2px] bg-white/10"></div>
           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-600 italic animate-pulse">HELLO_OS_PRO_SYST</span>
        </div>
      </footer>
    </div>
  );
};

export default HelloTubeApp;