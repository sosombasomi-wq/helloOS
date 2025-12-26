
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { Send, Bot, User, Loader2, Sparkles, Image as ImageIcon, Mic2, Video, Key, Volume2, Mic, X, ExternalLink, BrainCircuit } from 'lucide-react';

// Audio decoding helpers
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

type Mode = 'text' | 'image' | 'speech' | 'video';

interface MessageSource {
  title: string;
  uri: string;
}

interface Message {
  role: 'user' | 'bot';
  text: string;
  image?: string;
  audioData?: string;
  video?: string;
  sources?: MessageSource[];
}

interface AiAppProps {
  initialImage?: string | null;
  onClearInitialImage?: () => void;
}

const AiApp: React.FC<AiAppProps> = ({ initialImage, onClearInitialImage }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hello! I am HelloOS AI. I can chat with live Google Search grounding, generate images, synthesize speech, or create cinematic videos. How can I assist your neural network today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Generating Neural Field...');
  const [mode, setMode] = useState<Mode>('text');
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Handle incoming image analysis request
  useEffect(() => {
    if (initialImage) {
      handleAnalyzeInitialImage(initialImage);
      if (onClearInitialImage) onClearInitialImage();
    }
  }, [initialImage]);

  const handleAnalyzeInitialImage = async (imgData: string) => {
    const userText = "Analyze this captured image and tell me what you see.";
    setMessages(prev => [...prev, { role: 'user', text: userText, image: imgData }]);
    setIsLoading(true);
    setLoadingMessage('Processing optical data...');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Extract base64 part
      const base64Data = imgData.split(',')[1];
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: 'image/png' } },
            { text: userText }
          ]
        },
        config: {
          systemInstruction: "You are HelloOS AI Vision Core. Provide a professional, detailed, and futuristic analysis of the visual data provided."
        }
      });

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: response.text || "Analysis link failure." 
      }]);
    } catch (error: any) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: `Vision Processing Error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setIsListening(false);
      };
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          setInput(prev => prev + (prev ? ' ' : '') + finalTranscript);
        }
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.warn("Recognition already active or failed to start");
      }
    }
  };

  const ensureAudioContext = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const playSpeech = async (base64Audio: string) => {
    try {
      const ctx = await ensureAudioContext();
      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
    } catch (e) {
      console.error("Audio playback error:", e);
    }
  };

  const checkApiKeyForVideo = async () => {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        return true; 
      }
    }
    return true;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (isListening) recognitionRef.current?.stop();

    await ensureAudioContext();

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      if (mode === 'image') {
        setLoadingMessage('Synthesizing visual data...');
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: { parts: [{ text: userText }] },
          config: { imageConfig: { aspectRatio: "1:1" } }
        });

        let imageUrl = '';
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          }
        }
        setMessages(prev => [...prev, { role: 'bot', text: `Neural visualization complete: "${userText}"`, image: imageUrl }]);
      } else if (mode === 'speech') {
        setLoadingMessage('Processing vocal patterns...');
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-preview-tts',
          contents: [{ parts: [{ text: `Say clearly: ${userText}` }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          playSpeech(base64Audio);
          setMessages(prev => [...prev, { role: 'bot', text: `Vocal output generated for: "${userText}"`, audioData: base64Audio }]);
        }
      } else if (mode === 'video') {
        await checkApiKeyForVideo();
        setLoadingMessage('Initializing cinematic render...');
        const freshAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
        let operation = await freshAi.models.generateVideos({
          model: 'veo-3.1-fast-generate-preview',
          prompt: userText,
          config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
        });

        while (!operation.done) {
          await new Promise(resolve => setTimeout(resolve, 8000));
          operation = await freshAi.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (downloadLink) {
          const videoResp = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
          const videoBlob = await videoResp.blob();
          const videoUrl = URL.createObjectURL(videoBlob);
          setMessages(prev => [...prev, { role: 'bot', text: `Cinematic export successful: "${userText}"`, video: videoUrl }]);
        }
      } else {
        setLoadingMessage('Syncing with web archives...');
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: userText,
          config: { 
            systemInstruction: "You are HelloOS AI, a futuristic assistant. Use Google Search to provide current and factual data. Keep responses cool, technical, and accurate.",
            tools: [{ googleSearch: {} }]
          }
        });

        // Extract grounding chunks for source links
        const sources: MessageSource[] = [];
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks) {
          groundingChunks.forEach((chunk: any) => {
            if (chunk.web && chunk.web.uri && chunk.web.title) {
              // Avoid duplicates
              if (!sources.find(s => s.uri === chunk.web.uri)) {
                sources.push({ title: chunk.web.title, uri: chunk.web.uri });
              }
            }
          });
        }

        setMessages(prev => [...prev, { 
          role: 'bot', 
          text: response.text || "Neural link timed out.",
          sources: sources.length > 0 ? sources : undefined
        }]);
      }
    } catch (error: any) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: `Critical Error: ${error.message || "Link Failure."}` }]);
    } finally {
      setIsLoading(false);
      setLoadingMessage('Generating Neural Field...');
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] text-white">
      {/* Header / Mode Toggle */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/40 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
            <Bot size={18} />
          </div>
          <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Neural Link v8.0</span>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl gap-1">
          {['text', 'image', 'speech', 'video'].map((m) => (
            <button 
              key={m}
              onClick={() => setMode(m as Mode)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all flex items-center gap-1.5 ${mode === m ? 'bg-white/20 text-white shadow-lg shadow-white/5' : 'text-white/40 hover:text-white'}`}
            >
              {m === 'text' && <Bot size={12} />}
              {m === 'image' && <ImageIcon size={12} />}
              {m === 'speech' && <Mic2 size={12} />}
              {m === 'video' && <Video size={12} />}
              <span className="hidden xs:inline">{m}</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 no-scrollbar pb-24">
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col gap-2 max-w-[85%] ${m.role === 'user' ? 'self-end items-end' : 'self-start items-start'}`}>
            <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${m.role === 'bot' ? 'text-purple-400' : 'text-cyan-400'}`}>
               {m.role === 'bot' ? 'System_AI' : 'Admin_User'}
            </div>
            <div className={`p-4 rounded-3xl text-sm leading-relaxed ${m.role === 'bot' ? 'bg-white/5 border border-white/10' : 'bg-cyan-500 text-black font-bold'}`}>
              <div className="whitespace-pre-wrap">{m.text}</div>
              
              {m.sources && m.sources.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/30">Verified Sources:</span>
                  <div className="flex flex-wrap gap-2">
                    {m.sources.map((src, idx) => (
                      <a 
                        key={idx} 
                        href={src.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1.5 rounded-full text-[10px] transition-all text-cyan-400"
                      >
                        <ExternalLink size={10} />
                        {src.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {m.image && (
                <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
                  <img src={m.image} alt="Generated" className="w-full h-auto" />
                  <div className="absolute inset-0 bg-purple-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity pointer-events-none">
                    <BrainCircuit size={48} className="text-white/40" />
                  </div>
                </div>
              )}
              {m.video && (
                <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black aspect-video">
                  <video src={m.video} controls className="w-full h-full" />
                </div>
              )}
              {m.audioData && (
                <button 
                  onClick={() => playSpeech(m.audioData!)}
                  className="mt-3 flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl text-orange-400 transition-all border border-white/5"
                >
                  <Volume2 size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Replay Signal</span>
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex flex-col gap-3 p-4 bg-white/5 border border-white/5 rounded-3xl self-start items-start animate-pulse">
            <div className="flex gap-3 items-center text-purple-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <Loader2 size={14} className="animate-spin" />
              {loadingMessage}
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-black/60 border-t border-white/5 backdrop-blur-2xl absolute bottom-0 left-0 right-0 z-20">
        {/* Futuristic Listening Animation */}
        {isListening && (
           <div className="absolute -top-12 left-0 right-0 flex justify-center items-center h-12 gap-1 px-10">
              {[...Array(20)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-cyan-400/60 rounded-full animate-wave"
                  style={{ 
                    height: `${10 + Math.random() * 30}px`,
                    animationDelay: `${i * 0.05}s`
                  }}
                />
              ))}
           </div>
        )}

        <div className="flex gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Listening to neural input..." : (mode === 'text' ? "Command system (Web Grounded)..." : "Command system...")}
              className={`w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-24 text-sm focus:outline-none focus:ring-2 ring-cyan-500/50 transition-all placeholder:text-white/20 ${isListening ? 'ring-red-500/30' : ''}`}
            />
            <div className="absolute right-3 flex items-center gap-2">
              {input && (
                <button 
                  onClick={() => setInput('')}
                  className="p-2 rounded-xl text-white/20 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              )}
              <button 
                onClick={toggleListening}
                className={`p-2 rounded-xl transition-all ${isListening ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                title="Voice Command"
              >
                {isListening ? <Mic size={20} className="animate-pulse" /> : <Mic2 size={20} />}
              </button>
            </div>
          </div>
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="p-4 rounded-2xl bg-cyan-500 text-black transition-all active:scale-95 shadow-lg flex items-center justify-center min-w-[56px] disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(2.5); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AiApp;
