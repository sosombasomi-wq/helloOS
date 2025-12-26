
import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Trash2, Volume2, Activity, Save } from 'lucide-react';

interface Recording {
  id: string;
  url: string;
  name: string;
  date: string;
  duration: string;
}

const VoiceMemoApp: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // Sound Refs
  const startSoundRef = useRef<HTMLAudioElement | null>(null);
  const stopSoundRef = useRef<HTMLAudioElement | null>(null);
  const deleteSoundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize sounds
  useEffect(() => {
    startSoundRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3');
    stopSoundRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-interface-hint-notification-911.mp3');
    deleteSoundRef.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-paper-trash-can-hit-2394.mp3');
    
    [startSoundRef, stopSoundRef, deleteSoundRef].forEach(ref => {
      if (ref.current) ref.current.volume = 0.4;
    });
  }, []);

  const playFeedback = (type: 'start' | 'stop' | 'delete') => {
    let sound = null;
    if (type === 'start') sound = startSoundRef.current;
    if (type === 'stop') sound = stopSoundRef.current;
    if (type === 'delete') sound = deleteSoundRef.current;

    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  };

  // Setup Visualizer
  useEffect(() => {
    if (isRecording && canvasRef.current) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        const source = audioContext.createMediaStreamSource(stream);
        source.connect(analyser);

        const draw = () => {
          if (!canvasRef.current) return;
          const ctx = canvasRef.current.getContext('2d');
          if (!ctx) return;

          analyser.getByteFrequencyData(dataArray);
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

          const barWidth = (canvasRef.current.width / bufferLength) * 2.5;
          let barHeight;
          let x = 0;

          for (let i = 0; i < bufferLength; i++) {
            barHeight = (dataArray[i] / 255) * canvasRef.current.height;
            const r = 34 + (i * 2);
            const g = 211;
            const b = 238;
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fillRect(x, canvasRef.current.height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
          }
          
          const average = dataArray.reduce((a, b) => a + b) / bufferLength;
          setAudioLevel(average);
          animationRef.current = requestAnimationFrame(draw);
        };
        draw();
      });

      return () => {
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        audioContext.close();
      };
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      startTimeRef.current = Date.now();

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
        const minutes = Math.floor(durationSeconds / 60);
        const seconds = durationSeconds % 60;
        
        const newRecording: Recording = {
          id: Math.random().toString(36).substr(2, 9),
          url: audioUrl,
          name: `Memo-${recordings.length + 1}`,
          date: new Date().toLocaleTimeString(),
          duration: `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
        };
        setRecordings(prev => [newRecording, ...prev]);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      playFeedback('start');
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone access is required for this app.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      playFeedback('stop');
    }
  };

  const deleteRecording = (id: string) => {
    setRecordings(prev => prev.filter(r => r.id !== id));
    playFeedback('delete');
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white overflow-hidden">
      {/* Visualizer Area */}
      <div className="relative h-64 bg-gradient-to-b from-cyan-950/20 to-black flex items-center justify-center p-8 overflow-hidden">
        <canvas 
          ref={canvasRef} 
          width={800} 
          height={150} 
          className={`w-full max-w-2xl transition-opacity duration-500 ${isRecording ? 'opacity-100' : 'opacity-20'}`}
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <button 
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl border-4 ${isRecording ? 'bg-red-500 border-red-400 animate-pulse scale-110' : 'bg-cyan-500 border-cyan-400 hover:scale-105'}`}
          >
            {isRecording ? <Square fill="white" size={32} /> : <Mic size={32} className="text-black" />}
          </button>
        </div>
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
          {isRecording ? `Recording... (${Math.round(audioLevel)}%)` : 'Ready to Capture'}
        </div>
      </div>

      {/* Recording List */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-6 bg-black/40 backdrop-blur-xl border-t border-white/5">
        <div className="flex items-center gap-3 mb-6">
          <Activity size={18} className="text-cyan-400" />
          <h2 className="text-xs font-black uppercase tracking-widest text-white/60">Vocal Library</h2>
        </div>

        {recordings.length === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center opacity-20">
            <Volume2 size={48} className="mb-4" />
            <p className="text-[10px] font-black uppercase tracking-widest">No audio nodes found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recordings.map(rec => (
              <div key={rec.id} className="group bg-white/5 border border-white/10 p-5 rounded-3xl flex items-center justify-between hover:bg-white/10 transition-all">
                <div className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Play size={20} className="cursor-pointer hover:scale-110 transition-transform" onClick={() => {
                      const audio = new Audio(rec.url);
                      audio.play();
                    }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{rec.name}</h3>
                    <p className="text-[10px] text-white/30 font-black uppercase tracking-tighter">{rec.date} • {rec.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <Save size={16} />
                  </button>
                  <button 
                    onClick={() => deleteRecording(rec.id)}
                    className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceMemoApp;
