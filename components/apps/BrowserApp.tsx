
import React, { useState, useRef, useEffect } from 'react';
import { Search, Globe, ChevronLeft, ChevronRight, RotateCw, Shield, Zap, Sparkles, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface SearchResult {
  title: string;
  uri: string;
}

const BrowserApp: React.FC = () => {
  const [urlInput, setUrlInput] = useState('');
  const [currentUrl, setCurrentUrl] = useState('about:neural-home');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResponse, setSearchResponse] = useState<{text: string, sources: SearchResult[]} | null>(null);
  const [history, setHistory] = useState<string[]>(['about:neural-home']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const performNeuralSearch = async (query: string) => {
    setIsSearching(true);
    setCurrentUrl('about:searching');
    setSearchResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: query,
        config: {
          systemInstruction: "You are the HelloOS Neural Search engine. Provide a concise, structured answer based on live web data. Format the output with clear sections and facts.",
          tools: [{ googleSearch: {} }],
        },
      });

      const sources: SearchResult[] = [];
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (groundingChunks) {
        groundingChunks.forEach((chunk: any) => {
          if (chunk.web && chunk.web.uri && chunk.web.title) {
            if (!sources.find(s => s.uri === chunk.web.uri)) {
              sources.push({ title: chunk.web.title, uri: chunk.web.uri });
            }
          }
        });
      }

      setSearchResponse({
        text: response.text || "No data retrieved from neural archives.",
        sources: sources
      });
    } catch (error) {
      console.error("Neural Search Error:", error);
      setSearchResponse({
        text: "Neural Link Interrupted. The requested information could not be synthesized.",
        sources: []
      });
    } finally {
      setIsSearching(false);
    }
  };

  const navigateTo = (input: string) => {
    if (!input.trim()) return;

    const isUrl = input.includes('.') && !input.includes(' ');
    
    if (isUrl) {
      const formatted = input.startsWith('http') ? input : `https://${input}`;
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(formatted);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setCurrentUrl(formatted);
      setSearchResponse(null);
    } else {
      // It's a search query
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(`search:${input}`);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      performNeuralSearch(input);
    }
    setUrlInput('');
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      handleHistoryNavigation(prev);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      handleHistoryNavigation(next);
    }
  };

  const handleHistoryNavigation = (target: string) => {
    if (target.startsWith('search:')) {
      performNeuralSearch(target.replace('search:', ''));
    } else {
      setCurrentUrl(target);
      setSearchResponse(null);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white">
      {/* Browser Toolbar */}
      <div className="h-14 border-b border-white/5 flex items-center px-4 gap-4 bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="flex items-center gap-1">
          <button onClick={goBack} disabled={historyIndex === 0} className="p-2 hover:bg-white/5 rounded-lg disabled:opacity-20 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <button onClick={goForward} disabled={historyIndex === history.length - 1} className="p-2 hover:bg-white/5 rounded-lg disabled:opacity-20 transition-colors">
            <ChevronRight size={18} />
          </button>
          <button onClick={() => handleHistoryNavigation(history[historyIndex])} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <RotateCw size={16} className={isSearching ? 'animate-spin text-cyan-400' : ''} />
          </button>
        </div>

        <div className="flex-1 relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Shield size={14} className="text-emerald-400 opacity-50" />
          </div>
          <input 
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && navigateTo(urlInput)}
            placeholder={currentUrl === 'about:neural-home' ? "Search the Neural Web or enter URL..." : currentUrl}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs font-bold tracking-tight focus:outline-none focus:ring-2 ring-cyan-500/30 transition-all placeholder:text-white/20"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Zap size={14} className="text-cyan-400 animate-pulse" />
          </div>
        </div>

        <button className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl hover:bg-white/10 transition-all border border-white/5 group">
          <Globe size={16} className="group-hover:text-cyan-400 transition-colors" />
          <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">Riel_Link</span>
        </button>
      </div>

      {/* Browser Content */}
      <div className="flex-1 bg-black relative overflow-hidden">
        {currentUrl === 'about:neural-home' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#0a0a0a] to-black">
            <div className="relative mb-12 group">
              <div className="absolute inset-0 bg-cyan-500/20 blur-[80px] rounded-full group-hover:bg-purple-500/20 transition-all duration-1000"></div>
              <div className="relative flex flex-col items-center">
                 <Sparkles size={64} className="text-cyan-400 mb-6 animate-pulse" />
                 <h1 className="text-5xl font-black uppercase tracking-tighter text-white drop-shadow-2xl">Neural Search</h1>
                 <p className="text-[10px] font-black uppercase tracking-[0.8em] text-white/30 mt-4">Direct Data Synthesis</p>
              </div>
            </div>

            <div className="w-full max-w-2xl relative">
              <input 
                autoFocus
                type="text"
                placeholder="Query the infinite..."
                className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 px-16 text-lg font-bold shadow-2xl focus:outline-none focus:ring-4 ring-cyan-500/10 transition-all"
                onKeyDown={(e) => e.key === 'Enter' && navigateTo((e.target as HTMLInputElement).value)}
              />
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={24} />
            </div>

            <div className="mt-12 flex gap-8">
               {['Recent Events', 'Quantum Physics', 'Neural Art', 'HelloOS Manual'].map(tag => (
                 <button key={tag} onClick={() => navigateTo(tag)} className="text-[9px] font-black uppercase tracking-widest text-white/20 hover:text-cyan-400 transition-colors">{tag}</button>
               ))}
            </div>
          </div>
        ) : searchResponse || isSearching ? (
          <div className="h-full flex flex-col p-8 lg:p-16 overflow-y-auto no-scrollbar bg-gradient-to-b from-[#050505] to-black">
            <div className="max-w-4xl mx-auto w-full">
              {isSearching ? (
                <div className="flex flex-col items-center justify-center py-20 gap-6">
                  <div className="relative">
                    <Loader2 size={64} className="text-cyan-400 animate-spin" />
                    <Sparkles size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white animate-pulse" />
                  </div>
                  <div className="text-center">
                    <h2 className="text-xl font-black uppercase tracking-widest mb-2">Synthesizing Neural Data</h2>
                    <p className="text-white/30 text-xs font-black uppercase tracking-[0.4em]">Linking with Web Archives...</p>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/5">
                    <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h2 className="text-sm font-black uppercase tracking-widest text-white/40">Neural Response</h2>
                      <div className="text-xs font-bold text-cyan-400">Verified Web Grounding Active</div>
                    </div>
                  </div>

                  <div className="prose prose-invert max-w-none">
                    <div className="text-lg leading-relaxed text-white/90 whitespace-pre-wrap font-medium">
                      {searchResponse?.text}
                    </div>
                  </div>

                  {searchResponse?.sources && searchResponse.sources.length > 0 && (
                    <div className="mt-12">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-6 flex items-center gap-2">
                        <Globe size={12} /> Verified Neural Nodes
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {searchResponse.sources.map((src, i) => (
                          <a 
                            key={i} 
                            href={src.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
                          >
                            <div className="flex flex-col gap-1 overflow-hidden">
                              <span className="text-xs font-bold truncate group-hover:text-cyan-400 transition-colors">{src.title}</span>
                              <span className="text-[9px] text-white/20 truncate font-mono uppercase tracking-tight">{src.uri}</span>
                            </div>
                            <ExternalLink size={14} className="text-white/20 group-hover:text-cyan-400 ml-4 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col relative">
             <iframe 
                src={currentUrl} 
                className="flex-1 border-none bg-white"
                title="Browser Content"
                onError={() => setCurrentUrl('about:error')}
              />
              <div className="absolute inset-0 pointer-events-none border-t border-white/5"></div>
              
              {/* Fallback Overlay for potential frame blocking */}
              <div className="absolute bottom-6 right-6 pointer-events-auto">
                 <button 
                  onClick={() => window.open(currentUrl, '_blank')}
                  className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl hover:scale-105 transition-all"
                 >
                   <ExternalLink size={14} />
                   Open in Dedicated Hub
                 </button>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowserApp;
