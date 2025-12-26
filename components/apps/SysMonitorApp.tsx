
import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Database, HardDrive, Wifi, Shield, Zap, Info } from 'lucide-react';

const SysMonitorApp: React.FC = () => {
  const [stats, setStats] = useState({
    cpu: 22,
    ram: 44,
    disk: 64,
    network: 124,
    uptime: '4d 12h 42m'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: Math.floor(Math.random() * 15) + 15, // fluctuate between 15-30
        network: Math.floor(Math.random() * 50) + 100
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ title, value, icon, color, unit }: { title: string, value: number, icon: any, color: string, unit: string }) => (
    <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 flex flex-col gap-6 hover:bg-white/10 transition-all group overflow-hidden relative">
      <div className="absolute -right-8 -top-8 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
        {icon}
      </div>
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>{icon}</div>
        <span className="text-[10px] font-black uppercase tracking-widest text-white/30">{title}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-black tracking-tighter tabular-nums">{value}</span>
        <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{unit}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mt-2">
        <div 
          className={`h-full transition-all duration-1000 ${color.replace('text-', 'bg-')}`} 
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-3xl shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Activity size={22} />
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-[0.4em] leading-none">Vitals Monitor</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-cyan-400 opacity-60 mt-1">HelloOS Neural Telemetry</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
            <Shield size={12} className="text-emerald-400" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Core Safe</span>
          </div>
          <div className="text-right">
            <div className="text-[8px] font-black uppercase tracking-widest text-white/20">System Uptime</div>
            <div className="text-xs font-black tracking-tighter">{stats.uptime}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 no-scrollbar bg-gradient-to-br from-[#080808] to-black">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Load Average" value={stats.cpu} icon={<Cpu size={24} />} color="text-cyan-400" unit="%" />
            <StatCard title="Memory Hub" value={stats.ram} icon={<Database size={24} />} color="text-purple-400" unit="%" />
            <StatCard title="Local Storage" value={stats.disk} icon={<HardDrive size={24} />} color="text-orange-400" unit="%" />
            <StatCard title="Neural Link" value={72} icon={<Wifi size={24} />} color="text-emerald-400" unit="MS" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40">Core Processes</h3>
                <Zap size={16} className="text-yellow-500" />
              </div>
              <div className="space-y-6">
                {[
                  { name: 'Neural_Kernel', pid: '0124', cpu: '2.4%', ram: '142 MB' },
                  { name: 'Glass_Engine', pid: '0842', cpu: '8.2%', ram: '842 MB' },
                  { name: 'Synaptic_Link', pid: '0521', cpu: '1.1%', ram: '42 MB' },
                  { name: 'I/O_Manager', pid: '0098', cpu: '0.4%', ram: '12 MB' }
                ].map((proc, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20 group-hover:bg-white/10 group-hover:text-cyan-400 transition-all">
                        {proc.pid}
                      </div>
                      <div className="text-xs font-black uppercase tracking-widest">{proc.name}</div>
                    </div>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white/20 w-12 text-right">{proc.cpu}</span>
                      <span className="text-cyan-400 w-20 text-right">{proc.ram}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 flex flex-col items-center justify-center gap-8 text-center">
              <div className="relative">
                <div className="w-40 h-40 rounded-full border-4 border-white/5 flex items-center justify-center">
                   <Zap size={64} className="text-cyan-400 animate-pulse" />
                </div>
                <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin"></div>
              </div>
              <div>
                <h3 className="text-lg font-black uppercase tracking-widest mb-2">Neural Synergy Optimal</h3>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold max-w-xs">System node performance is currently 94.2% higher than established baseline.</p>
              </div>
              <button className="px-8 py-3 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-105 transition-all">Optimize Core</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SysMonitorApp;
