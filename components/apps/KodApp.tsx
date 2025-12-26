import React, { useState } from 'react';
import { Code, Save, Play, FileCode, Terminal } from 'lucide-react';

const KodApp: React.FC = () => {
  const [code, setCode] = useState(`// Hello OS Pro v7
// Neural Kernel Module

function initializeCore() {
  console.log("Kernel Booting...");
  const nodes = System.getNodes();
  
  nodes.forEach(node => {
    node.connect();
    node.pulse();
  });

  return "STABLE";
}

initializeCore();`);

  return (
    <div className="h-full flex flex-col bg-[#0d0d0d] text-[#e0e0e0] font-mono">
      <div className="h-12 bg-black flex items-center justify-between px-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <FileCode size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">kernel.js</span>
          </div>
          <div className="flex items-center gap-2 text-white/30">
            <span className="text-[10px] font-black uppercase tracking-widest">main.kod</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60">
            <Save size={16} />
          </button>
          <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-1.5 rounded-lg font-black text-[10px] uppercase transition-all">
            <Play size={14} /> Run
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="w-12 bg-[#050505] flex flex-col items-center pt-4 text-[#333] select-none text-xs leading-6">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea 
          className="flex-1 bg-transparent border-none p-4 focus:ring-0 outline-none resize-none text-sm leading-6 custom-scrollbar"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="h-32 bg-black border-t border-white/10 p-4 overflow-y-auto no-scrollbar">
        <div className="flex items-center gap-2 mb-2 text-white/30">
          <Terminal size={12} />
          <span className="text-[10px] font-black uppercase tracking-widest">Compiler Output</span>
        </div>
        <div className="text-[11px] space-y-1">
          <div className="text-emerald-500 font-bold">[INFO] Analyzing syntax...</div>
          <div className="text-emerald-500 font-bold">[INFO] Mapping memory nodes...</div>
          <div className="text-white/60 font-bold">> Kernel Booting...</div>
          <div className="text-white/60 font-bold">> Node Connection: 127.0.0.1:8080</div>
          <div className="text-cyan-400 font-bold">> System Status: STABLE</div>
        </div>
      </div>
    </div>
  );
};

export default KodApp;