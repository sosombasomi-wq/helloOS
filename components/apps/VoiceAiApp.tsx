
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Loader2, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Power,
  Info,
  Waves
} from 'lucide-react';

// Audio Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const VoiceAiApp: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking' | 'thinking'>('idle');
  const [volume, setVolume] = useState(0);
  
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const cleanup = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch(e) {}
    });
    sourcesRef.current.clear();
    
    setIsActive(false);
    setIsConnecting(false);
    setStatus('idle');
    setVolume(0);
  }, []);

  const createBlob = (data: Float32Array) => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      int16[i] = data[i] * 32768;
    }
    return {
      data: encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const startSession = async () => {
    if (isActive || isConnecting) return;
    setIsConnecting(true);
    setStatus('connecting');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: 'You are the HelloOS Neural Core. You are highly intelligent, technical but polite. Keep answers concise. You are speaking through a futuristic OS interface.',
        },
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            setStatus('listening');
            
            const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              let sum = 0;
              for(let i=0; i<inputData.length; i++) sum += inputData[i] * inputData[i];
              setVolume(Math.sqrt(sum / inputData.length) * 100);

              const pcmBlob = createBlob(inputData);
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              setStatus('speaking');
              const ctx = outputAudioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              
              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setStatus('listening');
              };

              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => { try { s.stop(); } catch(e) {} });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setStatus('listening');
            }
          },
          onerror: (e) => {
            console.error("Neural Link Error:", e);
            cleanup();
          },
          onclose: () => cleanup()
        }
      });

      sessionRef.current = await sessionPromise;

    } catch (err) {
      console.error("Link Initialization Failed:", err);
      cleanup();
    }
  };

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return (
    <div className="h-full bg-[#020202] text-white flex flex-col font-sans overflow-hidden relative">
      {/* Background Neural Web Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15),transparent_70%)] animate-pulse"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      {/* Header Readout */}
      <div className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-black/40 backdrop-blur-3xl shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-[0.5em] leading-none mb-1">VOICE_SYNC</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-cyan-400 opacity-60">Real-time Synaptic Link v2.5</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
             <span className="text-[8px] font-black uppercase tracking-widest text-white/30 mb-1">Link Integrity</span>
             <div className="flex items-center gap-2">
                <ShieldCheck size={12} className="text-emerald-400" />
                <span className="text-[10px] font-black text-emerald-400">SECURE</span>
             </div>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div className="flex flex-col items-end">
             <span className="text-[8px] font-black uppercase tracking-widest text-white/30 mb-1">Latency</span>
             <span className="text-[10px] font-black tabular-nums">{isActive ? '34ms' : '-- ms'}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative flex flex-col items-center justify-center">
        {/* Core Visualization */}
        <div className="relative w-[450px] h-[450px] flex items-center justify-center">
          {/* Pulsing Aura */}
          <div 
            className={`absolute inset-0 rounded-full transition-all duration-1000 blur-[100px] ${
              status === 'listening' ? 'bg-cyan-500/20 scale-110' : 
              status === 'speaking' ? 'bg-purple-500/30 scale-125' : 
              status === 'thinking' ? 'bg-white/10 scale-100' :
              'bg-white/5 scale-90'
            }`}
          ></div>
          
          {/* Outer Rings */}
          <div className={`absolute inset-0 rounded-full border-2 border-white/5 animate-[spin_30s_linear_infinite] ${isActive ? 'opacity-100' : 'opacity-20'}`}></div>
          <div className={`absolute inset-8 rounded-full border border-cyan-400/10 animate-[spin_20s_linear_infinite_reverse] ${isActive ? 'opacity-100' : 'opacity-20'}`}></div>
          <div className={`absolute inset-16 rounded-full border border-white/5 animate-[spin_45s_linear_infinite] ${isActive ? 'opacity-100' : 'opacity-20'}`}></div>
          
          {/* Dynamic Wave Ring */}
          <div 
            className="absolute rounded-full border-[1px] border-white/20 transition-all duration-75"
            style={{ 
              inset: `${30 - (volume / 4)}%`,
              opacity: isActive ? (volume / 50) + 0.1 : 0.05,
              borderColor: status === 'speaking' ? 'rgba(168,85,247,0.4)' : 'rgba(6,182,212,0.4)'
            }}
          ></div>

          {/* Central Neural Orb */}
          <div 
            className={`relative w-56 h-56 rounded-full flex flex-col items-center justify-center transition-all duration-500 shadow-2xl border ${
              status === 'speaking' ? 'bg-purple-600 border-purple-400 scale-110' : 
              status === 'listening' ? 'bg-cyan-600 border-cyan-400 scale-100' : 
              status === 'connecting' ? 'bg-white/10 border-white/20' :
              'bg-white/5 border-white/10 grayscale'
            }`}
            style={{ 
              boxShadow: isActive ? `0 0 ${40 + volume}px ${status === 'speaking' ? 'rgba(168,85,247,0.5)' : 'rgba(6,182,212,0.5)'}` : 'none',
              transform: `scale(${1 + (volume / 300)})`
            }}
          >
            {isConnecting ? (
              <Loader2 size={56} className="animate-spin text-white/50" />
            ) : status === 'speaking' ? (
              <div className="flex items-end gap-1.5 h-12">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1.5 bg-white rounded-full animate-bounce" style={{ height: `${20 + Math.random() * 30}px`, animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            ) : (
              <Mic size={56} className={`text-white transition-all duration-300 ${status === 'listening' ? 'scale-110 opacity-100' : 'scale-90 opacity-30'}`} />
            )}
          </div>
        </div>

        {/* Technical Status Readout */}
        <div className="mt-20 text-center space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-cyan-400 animate-pulse' : 'bg-white/20'}`}></div>
            <h2 className="text-3xl font-black uppercase tracking-[0.6em] text-white">
              {status === 'idle' ? 'LINK_READY' : 
               status === 'connecting' ? 'SYNCING_NODES' : 
               status === 'listening' ? 'AWAITING_CMD' : 
               status === 'speaking' ? 'TRANSMITTING' : 'THINKING'}
            </h2>
          </div>
          <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.4em] max-w-sm mx-auto leading-relaxed">
            {status === 'idle' ? 'Initialize the synaptic link to start neural audio conversation.' : 
             'Encryption active. Modality: AUDIO. Hardware: System_Mic_Core.'}
          </p>
        </div>

        {/* Global Action Bar */}
        <div className="absolute bottom-16 flex items-center gap-8">
          <button 
            onClick={isActive ? cleanup : startSession}
            disabled={isConnecting}
            className={`group px-14 py-6 rounded-[2.5rem] font-black uppercase text-[12px] tracking-[0.4em] flex items-center gap-5 transition-all active:scale-95 shadow-2xl border ${
              isActive 
              ? 'bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white' 
              : 'bg-white text-black hover:bg-cyan-400'
            }`}
          >
            <Power size={20} className={isConnecting ? 'animate-spin' : ''} />
            {isActive ? 'Terminate Node' : 'Initialize Sync'}
          </button>
        </div>
      </div>

      {/* OS Vital Footer */}
      <div className="h-14 border-t border-white/5 flex items-center justify-center gap-12 px-10 opacity-30">
        <div className="flex items-center gap-3">
          <Zap size={14} className="text-cyan-400" />
          <span className="text-[9px] font-black uppercase tracking-widest">Protocol: Gemini Flash 2.5</span>
        </div>
        <div className="flex items-center gap-3">
          <Waves size={14} className="text-cyan-400" />
          <span className="text-[9px] font-black uppercase tracking-widest">Encoding: PCM 16bit</span>
        </div>
        <div className="flex items-center gap-3">
          <Info size={14} className="text-cyan-400" />
          <span className="text-[9px] font-black uppercase tracking-widest">Neural Link v8.0.2</span>
        </div>
      </div>

      <style>{`
        @keyframes spin { 
          from { transform: rotate(0deg); } 
          to { transform: rotate(360deg); } 
        }
      `}</style>
    </div>
  );
};

export default VoiceAiApp;
