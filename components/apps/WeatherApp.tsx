
import React from 'react';
import { CloudRain, Sun, Wind, CloudSun, Thermometer, Droplets, MapPin, Search } from 'lucide-react';

const WeatherApp: React.FC = () => {
  return (
    <div className="h-full bg-gradient-to-br from-[#0a1128] to-[#000103] text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="p-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-xl border border-cyan-500/20">
            <MapPin size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter">Hello City_Node</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-cyan-400/60">Synaptic Sector 7</span>
          </div>
        </div>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
          <input 
            type="text" 
            placeholder="Scan global nodes..."
            className="bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-xs focus:outline-none focus:ring-1 ring-cyan-500/50 w-64 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          {/* Main Temperature Card */}
          <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-[4rem] p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-1000"></div>
            
            <div className="relative z-10">
               <div className="flex items-center gap-4 text-cyan-400 mb-2">
                  <CloudSun size={32} className="animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-[0.4em]">Optimized Neural Sky</span>
               </div>
               <div className="text-[8rem] font-black tracking-tighter leading-none flex items-start">
                  24<span className="text-4xl mt-6">°C</span>
               </div>
               <p className="text-white/40 font-black uppercase tracking-widest mt-4">Atmospheric Link Stable • Clear Conditions</p>
            </div>

            <div className="hidden lg:flex flex-col gap-4 text-right relative z-10">
              <div className="flex items-center justify-end gap-3 text-white/40">
                <Wind size={20} />
                <span className="text-xs font-black uppercase tracking-widest">12 km/h NE</span>
              </div>
              <div className="flex items-center justify-end gap-3 text-white/40">
                <Droplets size={20} />
                <span className="text-xs font-black uppercase tracking-widest">64% Humidity</span>
              </div>
              <div className="flex items-center justify-end gap-3 text-white/40">
                <Thermometer size={20} />
                <span className="text-xs font-black uppercase tracking-widest">Feels like 26°</span>
              </div>
            </div>
          </div>

          {/* Forecast Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { day: 'Mon', temp: '22°', icon: <Sun className="text-yellow-400" /> },
              { day: 'Tue', temp: '19°', icon: <CloudRain className="text-blue-400" /> },
              { day: 'Wed', temp: '25°', icon: <Sun className="text-orange-400" /> },
              { day: 'Thu', temp: '21°', icon: <Wind className="text-cyan-400" /> },
            ].map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-center gap-4 hover:bg-white/10 transition-all cursor-pointer group">
                <span className="text-[10px] font-black uppercase tracking-widest text-white/30 group-hover:text-cyan-400">{f.day}</span>
                <div className="scale-125 my-2">{f.icon}</div>
                <span className="text-2xl font-black">{f.temp}</span>
              </div>
            ))}
          </div>

          {/* Neural Info */}
          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-3xl p-6 flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center text-black shrink-0">
               <CloudSun size={24} />
            </div>
            <div>
               <h3 className="text-xs font-black uppercase tracking-widest mb-1 text-cyan-400">Weather Forecast Ready</h3>
               <p className="text-[10px] text-white/40 font-bold uppercase tracking-tight">System provides real-time meteorological synchronization for all neural nodes.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
