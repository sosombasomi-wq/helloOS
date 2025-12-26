
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Film, 
  Sparkles, 
  Send, 
  Loader2, 
  Download, 
  Play, 
  Monitor, 
  Smartphone, 
  ShieldCheck, 
  Info,
  Clapperboard,
  Waves,
  Zap
} from 'lucide-react';

type AspectRatio = '16:9' | '9:16';
type Resolution = '720p' | '1080p';

interface GenerationLog {
  time: string;
  msg: string;
}

const AiVideoApp: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState<Resolution>('720p');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [logs, setLogs] = useState<GenerationLog[]>([]);
  const [loadingStep, setLoadingStep] = useState(0);
  
  const loadingMessages = [
    "Initializing Neural Cinematic Engine...",
    "Analyzing Temporal Prompt Vectors...",
    "Synthesizing Virtual Photons...",
    "Rendering Frame Sequences in Parallel...",
    "Finalizing Optical Flow and Coherence...",
    "Exporting Cinematic Node to System..."
  ];

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, { time: new Date().toLocaleTimeString([], { hour12: false }), msg }].slice(-5));
  };

  const checkApiKey = async () => {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        addLog("System: API Key required for Veo Cinematic Render.");
        await (window as any).aistudio.openSelectKey();
      }
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setVideoUrl(null);
    setLogs([]);
    setLoadingStep(0);
    addLog("Generation Command Received.");
    
    try {
      await checkApiKey();
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      addLog(`Requesting ${resolution} ${aspectRatio} render...`);
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: resolution,
          aspectRatio: aspectRatio
        }
      });

      // Loading message interval
      const msgInterval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingMessages.length);
      }, 5000);

      while (!operation.done) {
        addLog(`Neural Link Active... Status: Processing`);
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      clearInterval(msgInterval);

      if (operation.response?.generatedVideos?.[0]?.video?.uri) {
        const downloadLink = operation.response.generatedVideos[0].video.uri;
        addLog("Data Stream Received. Finalizing...");
        
        // Fetch the video with the API key
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        
        setVideoUrl(url);
        addLog("Cinematic node integrated successfully.");
      } else {
        throw new Error("Neural stream failed to materialize.");
      }

    } catch (error: any) {
      addLog(`CRITICAL ERROR: ${error.message}`);
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadVideo = () => {
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `HelloOS_Cinematic_${Date.now()}.mp4`;
    a.click();
  };

  return (
    <div className="h-full bg-[#030303] text-white flex flex-col font-sans overflow-hidden">
      {/* Cinematic Header */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-3xl shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center text-white shadow-lg">
            <Film size={22} />
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-[0.4em] leading-none">VEO CINEMATICS</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-indigo-400 opacity-60 mt-1">Advanced Video Synthesis</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
            <ShieldCheck size={12} className="text-emerald-400" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Neural Link Secured</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Control Panel */}
        <div className="w-80 border-r border-white/5 bg-black/20 p-8 flex flex-col gap-8 shrink-0 overflow-y-auto no-scrollbar">
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Zap size={14} />
              <h3 className="text-[10px] font-black uppercase tracking-widest">Neural Prompt</h3>
            </div>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your cinematic vision..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs font-medium focus:outline-none focus:ring-2 ring-indigo-500/30 transition-all h-32 resize-none placeholder:text-white/10"
            />
          </section>

          <section className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <Monitor size={14} />
                <h3 className="text-[10px] font-black uppercase tracking-widest">Output Settings</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Aspect Ratio</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setAspectRatio('16:9')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${aspectRatio === '16:9' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white/5 border-white/5 text-white/30 hover:bg-white/10'}`}
                  >
                    <Monitor size={14} />
                    <span className="text-[9px] font-black">16:9</span>
                  </button>
                  <button 
                    onClick={() => setAspectRatio('9:16')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${aspectRatio === '9:16' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white/5 border-white/5 text-white/30 hover:bg-white/10'}`}
                  >
                    <Smartphone size={14} />
                    <span className="text-[9px] font-black">9:16</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Resolution</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setResolution('720p')}
                    className={`py-3 rounded-xl border transition-all ${resolution === '720p' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white/5 border-white/5 text-white/30 hover:bg-white/10'}`}
                  >
                    <span className="text-[9px] font-black">720P</span>
                  </button>
                  <button 
                    onClick={() => setResolution('1080p')}
                    className={`py-3 rounded-xl border transition-all ${resolution === '1080p' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white/5 border-white/5 text-white/30 hover:bg-white/10'}`}
                  >
                    <span className="text-[9px] font-black">1080P</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="mt-auto w-full py-5 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-indigo-400 transition-all disabled:opacity-30 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {isGenerating ? "Synthesizing..." : "Initialize Render"}
          </button>

          <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <Clapperboard size={12} className="text-indigo-400" />
              <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Operation Logs</span>
            </div>
            <div className="space-y-2">
              {logs.length === 0 && <div className="text-[8px] text-white/10 italic">Awaiting commands...</div>}
              {logs.map((log, i) => (
                <div key={i} className="text-[8px] flex gap-2 font-mono">
                  <span className="text-white/20">[{log.time}]</span>
                  <span className="text-white/60 truncate">{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 relative bg-black flex flex-col items-center justify-center p-12">
          {/* Grid Background Effect */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          {videoUrl ? (
            <div className="w-full max-w-4xl animate-in zoom-in-95 duration-700 relative group">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className={`w-full rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/10 ${aspectRatio === '9:16' ? 'max-h-[70vh] w-auto mx-auto aspect-[9/16]' : 'aspect-video'}`}
              />
              <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={downloadVideo}
                  className="px-8 py-3 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-110 transition-all flex items-center gap-2"
                >
                  <Download size={14} /> Export Node
                </button>
              </div>
            </div>
          ) : isGenerating ? (
            <div className="flex flex-col items-center gap-10">
              <div className="relative">
                <Waves size={80} className="text-indigo-500/20 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 size={32} className="text-indigo-400 animate-spin" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-black uppercase tracking-[0.5em] animate-pulse">{loadingMessages[loadingStep]}</h2>
                <p className="text-white/20 text-[10px] font-black uppercase tracking-widest">Veo Cinematic Pipeline Level 4 Active</p>
              </div>
              <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 animate-[loading_10s_ease-in-out_infinite]"></div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 opacity-20">
              <Play size={100} strokeWidth={0.5} />
              <div className="text-center">
                <p className="text-lg font-black uppercase tracking-[0.6em]">System Standby</p>
                <p className="text-[10px] font-black uppercase tracking-widest mt-2">Awaiting Neural Prompt for Cinematic Export</p>
              </div>
            </div>
          )}

          <div className="absolute bottom-10 right-10 flex items-center gap-3 opacity-20 hover:opacity-100 transition-opacity">
            <Info size={14} className="text-indigo-400" />
            <span className="text-[8px] font-black uppercase tracking-widest">Rendering via Veo 3.1 Neural Cloud</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0%; transform: translateX(-100%); }
          50% { width: 100%; transform: translateX(0); }
          100% { width: 0%; transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default AiVideoApp;
