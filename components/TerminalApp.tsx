
import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Shield, Zap, Cpu, Globe } from 'lucide-react';

const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<string[]>([
    'HelloOS Neural Terminal [Version 8.0.255]',
    '(c) 2025 Hello Systems. All nodes established.',
    '',
    'Type "help" to list available commands.',
    ''
  ]);
  const [input, setInput] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Audio refs
  const successSound = useRef<HTMLAudioElement | null>(null);
  const errorSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    successSound.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-software-interface-back-2575.mp3');
    errorSound.current = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-computer-vibe-619.mp3');
    if (successSound.current) successSound.current.volume = 0.3;
    if (errorSound.current) errorSound.current.volume = 0.3;
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const triggerErrorFeedback = () => {
    if (errorSound.current) {
      errorSound.current.currentTime = 0;
      errorSound.current.play().catch(() => {});
    }
    if ("vibrate" in navigator) {
      navigator.vibrate(100);
    }
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const triggerSuccessFeedback = () => {
    if (successSound.current) {
      successSound.current.currentTime = 0;
      successSound.current.play().catch(() => {});
    }
  };

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    const newHistory = [...history, `admin@hello-os:~$ ${cmd}`];
    let isError = false;

    switch (cleanCmd) {
      case 'help':
        newHistory.push(
          'Available commands:',
          '  help     - Show this manual',
          '  ls       - List directory contents',
          '  neofetch - Display system information',
          '  clear    - Clear the terminal buffer',
          '  date     - Display system timestamp',
          '  whoami   - Display current node identity',
          '  ping     - Test neural link latency',
          '  exit     - Close terminal node'
        );
        break;
      case 'ls':
        newHistory.push('kernel.sys  neural.map  user_profile.node  security_log.enc');
        break;
      case 'neofetch':
        newHistory.push(
          '        .          OS: HelloOS Pro v8.0',
          '       / \\         Kernel: Synaptic x86_64',
          '      | o |        Uptime: 4 days, 12 hours',
          '      | _ |        Shell: NeuralShell 2.1',
          '     /     \\       Resolution: Quantum_Fidelity',
          '    | Hello |      CPU: Neuro-Core v9 (128) @ 4.2GHz',
          '     \\_____/       Memory: 32 GB / 64 GB'
        );
        break;
      case 'clear':
        setHistory([]);
        triggerSuccessFeedback();
        return;
      case 'date':
        newHistory.push(new Date().toString());
        break;
      case 'whoami':
        newHistory.push('admin@neural-node-07');
        break;
      case 'ping':
        newHistory.push('64 bytes from global_dns: icmp_seq=1 ttl=255 time=12.4 ms');
        break;
      case '':
        break;
      default:
        isError = true;
        newHistory.push(`Command not found: ${cleanCmd}. Type "help" for a list of valid commands.`);
    }

    setHistory(newHistory);
    if (isError) {
      triggerErrorFeedback();
    } else if (cleanCmd !== '') {
      triggerSuccessFeedback();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;
    handleCommand(input);
    setInput('');
  };

  return (
    <div className={`h-full bg-black text-cyan-400 font-mono flex flex-col relative overflow-hidden ${isShaking ? 'shake' : ''}`}>
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-5 z-20" style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }}></div>
      
      {/* HUD Header */}
      <div className="h-10 bg-white/5 border-b border-white/10 flex items-center justify-between px-6 shrink-0 relative z-10">
        <div className="flex items-center gap-3">
          <Terminal size={14} className="opacity-50" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">NeuralShell_Terminal</span>
        </div>
        <div className="flex items-center gap-4 text-[9px] font-black text-white/30 uppercase tracking-widest">
          <div className="flex items-center gap-1.5"><Shield size={10} className="text-emerald-500" /> Encrypted</div>
          <div className="flex items-center gap-1.5"><Zap size={10} className="text-yellow-500" /> Active</div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 no-scrollbar relative z-10 selection:bg-cyan-500 selection:text-black">
        <div className="space-y-1">
          {history.map((line, i) => (
            <div key={i} className={`text-xs whitespace-pre-wrap leading-relaxed ${line.startsWith('admin@') ? 'text-white' : ''}`}>
              {line}
            </div>
          ))}
        </div>
        
        <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
          <span className="text-xs font-bold text-white shrink-0">admin@hello-os:~$</span>
          <input 
            autoFocus
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-xs text-cyan-400 caret-cyan-400"
            spellCheck={false}
          />
        </form>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #0ff 1px, transparent 1px), linear-gradient(to bottom, #0ff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
    </div>
  );
};

export default TerminalApp;
