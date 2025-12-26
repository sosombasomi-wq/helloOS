
import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, Download, Image as ImageIcon, Sparkles, X, Aperture, Scan, Focus, Timer, BrainCircuit } from 'lucide-react';

interface CameraAppProps {
  onAnalyzeImage?: (imageData: string) => void;
}

const FILTERS = [
  { id: 'none', name: 'Original', filter: 'none' },
  { id: 'neural', name: 'Neural', filter: 'contrast(1.2) brightness(1.1) saturate(1.5) hue-rotate(-10deg) sepia(0.2)' },
  { id: 'mono', name: 'Mono', filter: 'grayscale(1) contrast(1.2)' },
  { id: 'cyber', name: 'Cyber', filter: 'hue-rotate(180deg) saturate(2)' },
  { id: 'thermal', name: 'Thermal', filter: 'invert(1) hue-rotate(180deg) saturate(3)' },
  { id: 'vintage', name: 'Vintage', filter: 'sepia(0.8) contrast(0.9) brightness(1.1)' },
];

const CameraApp: React.FC<CameraAppProps> = ({ onAnalyzeImage }) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [activeFilter, setActiveFilter] = useState(FILTERS[0]);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [isFlashActive, setIsFlashActive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      setError("Camera Access Denied. Please check your system permissions.");
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.filter = activeFilter.filter;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageData = canvas.toDataURL('image/png');
      setCapturedImages(prev => [imageData, ...prev]);
      
      // Flash Effect
      setIsFlashActive(true);
      setTimeout(() => setIsFlashActive(false), 150);

      // Sound Effect (Subtle)
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-camera-shutter-click-1133.mp3');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
  };

  const startTimer = () => {
    if (countdown !== null) return;
    
    setCountdown(3);
    const tickSound = new Audio('https://www.soundjay.com/buttons/button-16.mp3');
    tickSound.volume = 0.2;
    tickSound.play().catch(() => {});

    timerIntervalRef.current = window.setInterval(() => {
      setCountdown(prev => {
        if (prev === 1) {
          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
          takePhoto();
          return null;
        }
        tickSound.currentTime = 0;
        tickSound.play().catch(() => {});
        return prev ? prev - 1 : null;
      });
    }, 1000);
  };

  const downloadImage = (dataUrl: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `HelloOS_Shot_${Date.now()}.png`;
    link.click();
  };

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#050505] text-white p-8">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20 text-red-500">
          <X size={40} />
        </div>
        <h2 className="text-xl font-black uppercase tracking-widest mb-2">Sensor Link Failed</h2>
        <p className="text-white/40 text-xs font-bold uppercase tracking-widest text-center max-w-xs leading-relaxed">{error}</p>
        <button 
          onClick={startCamera}
          className="mt-8 px-8 py-3 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all"
        >
          Retry Calibration
        </button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-black overflow-hidden relative group">
      {/* HUD Layer */}
      <div className="absolute inset-0 pointer-events-none z-10 border-[40px] border-transparent transition-all duration-700">
         <div className="absolute top-8 left-8 flex items-center gap-3">
            <Scan size={20} className="text-cyan-400 opacity-50 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Neural Sensor 01</span>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-cyan-400/60">Live Feed Active</span>
            </div>
         </div>
         <div className="absolute top-8 right-8 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">REC</span>
         </div>

         {/* Focus Box */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none opacity-20">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400"></div>
         </div>
      </div>

      {/* Viewfinder */}
      <div className="flex-1 relative bg-zinc-900 flex items-center justify-center overflow-hidden">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover transition-all duration-500"
          style={{ filter: activeFilter.filter }}
        />
        
        {/* Flash Effect Overlay */}
        <div className={`absolute inset-0 bg-white transition-opacity duration-150 z-50 pointer-events-none ${isFlashActive ? 'opacity-100' : 'opacity-0'}`}></div>

        {/* Countdown Overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center z-40 bg-black/20 pointer-events-none">
            <span className="text-white text-[12rem] font-black animate-ping drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              {countdown}
            </span>
          </div>
        )}

        {/* Hidden Canvas for capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Control Strip */}
      <div className="h-32 bg-black/80 backdrop-blur-3xl border-t border-white/5 flex items-center justify-between px-10 shrink-0 relative z-20">
        <div className="w-32 flex justify-start items-center gap-3">
           <button 
             onClick={() => setCapturedImages([])}
             className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 relative overflow-hidden group"
           >
              {capturedImages.length > 0 ? (
                <img src={capturedImages[0]} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Latest" />
              ) : (
                <ImageIcon size={20} className="text-white/20" />
              )}
           </button>
           {capturedImages.length > 0 && onAnalyzeImage && (
             <button 
               onClick={() => onAnalyzeImage(capturedImages[0])}
               className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30 hover:bg-purple-500 hover:text-white transition-all shadow-lg"
               title="Analyze with Neural Hub"
             >
               <BrainCircuit size={18} />
             </button>
           )}
        </div>

        <div className="flex items-center gap-10">
           <div className="flex gap-2">
             {FILTERS.map(f => (
               <button 
                 key={f.id}
                 onClick={() => setActiveFilter(f)}
                 className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border transition-all ${activeFilter.id === f.id ? 'bg-white text-black border-white' : 'bg-transparent text-white/30 border-white/10 hover:text-white'}`}
               >
                 {f.name}
               </button>
             ))}
           </div>

           <div className="flex items-center gap-4">
              <button 
                onClick={startTimer}
                disabled={countdown !== null}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${countdown !== null ? 'bg-orange-500 text-white animate-pulse' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
                title="3s Timer"
              >
                <Timer size={18} />
              </button>

              <button 
                onClick={takePhoto}
                disabled={countdown !== null}
                className={`w-20 h-20 rounded-full bg-white flex items-center justify-center group active:scale-90 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] border-8 border-black ring-2 ring-white/20 ${countdown !== null ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Aperture size={32} className="text-black group-hover:rotate-90 transition-transform duration-500" />
              </button>

              <button 
                onClick={startCamera}
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-white/40 hover:text-white"
                title="Flip Sensor"
              >
                <RefreshCw size={18} />
              </button>
           </div>
        </div>

        <div className="w-20 flex justify-end">
          {capturedImages.length > 0 && (
            <button 
              onClick={() => downloadImage(capturedImages[0])}
              className="w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-lg"
              title="Save Last Frame"
            >
              <Download size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Mini Gallery (Overlay) */}
      <div className="absolute right-6 top-32 flex flex-col gap-4 z-20">
         {capturedImages.slice(1, 4).map((img, i) => (
           <div key={i} className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 shadow-xl group/thumb opacity-60 hover:opacity-100 transition-all translate-x-12 group-hover:translate-x-0 cursor-pointer" style={{ transitionDelay: `${i * 100}ms` }}>
             <img src={img} className="w-full h-full object-cover" alt="" onClick={() => downloadImage(img)} />
             {onAnalyzeImage && (
               <button 
                 onClick={(e) => { e.stopPropagation(); onAnalyzeImage(img); }}
                 className="absolute inset-0 bg-purple-600/60 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity"
               >
                 <BrainCircuit size={14} className="text-white" />
               </button>
             )}
           </div>
         ))}
      </div>
    </div>
  );
};

export default CameraApp;
