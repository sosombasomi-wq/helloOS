
import React, { useState } from 'react';
import { Folder, File, HardDrive, Cloud, Clock, Star, Search, MoreVertical, LayoutGrid, List, ChevronRight } from 'lucide-react';

const FileManagerApp: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState('system');

  const files = [
    { name: 'kernel_v8.sys', size: '124 MB', type: 'system', date: '2025-05-12' },
    { name: 'neural_map.data', size: '2.4 GB', type: 'data', date: '2025-05-10' },
    { name: 'user_profile.node', size: '4 KB', type: 'user', date: '2025-05-14' },
    { name: 'security_log.enc', size: '842 KB', type: 'log', date: '2025-05-15' },
    { name: 'interface_assets.bin', size: '42 MB', type: 'system', date: '2025-05-09' },
    { name: 'cloud_sync.cache', size: '12 MB', type: 'temp', date: '2025-05-15' },
  ];

  const sidebarItems = [
    { id: 'recent', label: 'Recent', icon: <Clock size={16} /> },
    { id: 'system', label: 'System Core', icon: <HardDrive size={16} /> },
    { id: 'cloud', label: 'Neural Cloud', icon: <Cloud size={16} /> },
    { id: 'favorites', label: 'Starred', icon: <Star size={16} /> },
  ];

  return (
    <div className="h-full bg-[#050505] text-white flex flex-col font-sans overflow-hidden">
      {/* Toolbar */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/40 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-white/30 text-[10px] font-black uppercase tracking-widest">
            <span>Root</span>
            <ChevronRight size={12} />
            <span className="text-cyan-400">System_Core</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
            <input 
              type="text" 
              placeholder="Filter archives..."
              className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-9 pr-4 text-[10px] focus:outline-none focus:ring-1 ring-cyan-500/50 w-48 transition-all"
            />
          </div>
          <div className="flex bg-white/5 rounded-lg p-1">
            <button onClick={() => setView('grid')} className={`p-1.5 rounded-md transition-all ${view === 'grid' ? 'bg-white/10 text-cyan-400' : 'text-white/20'}`}><LayoutGrid size={14} /></button>
            <button onClick={() => setView('list')} className={`p-1.5 rounded-md transition-all ${view === 'list' ? 'bg-white/10 text-cyan-400' : 'text-white/20'}`}><List size={14} /></button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 border-r border-white/5 bg-black/20 p-6 flex flex-col gap-6 shrink-0">
          <div className="space-y-1">
            {sidebarItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === item.id ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-white/30 hover:bg-white/5 hover:text-white'}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="mt-auto p-4 bg-white/5 rounded-2xl border border-white/5">
            <div className="text-[8px] font-black uppercase tracking-widest text-white/20 mb-2">Storage Status</div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-cyan-400 w-[64%]"></div>
            </div>
            <div className="flex justify-between text-[8px] font-bold text-white/40">
              <span>640 GB USED</span>
              <span>1 TB</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-gradient-to-br from-[#080808] to-black">
          {view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {files.map((file, i) => (
                <div key={i} className="group cursor-pointer flex flex-col items-center gap-3 p-4 rounded-[2rem] hover:bg-white/5 border border-transparent hover:border-white/10 transition-all">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-black border border-white/5 flex items-center justify-center relative shadow-xl">
                    <div className="absolute inset-0 bg-cyan-500/5 blur-xl group-hover:bg-cyan-500/10 transition-all"></div>
                    {file.type === 'system' ? <HardDrive size={24} className="text-purple-400 relative z-10" /> : <File size={24} className="text-cyan-400 relative z-10" />}
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-black uppercase tracking-widest truncate max-w-[100px]">{file.name}</div>
                    <div className="text-[8px] font-bold text-white/20 uppercase mt-1">{file.size}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="grid grid-cols-4 px-6 py-3 text-[9px] font-black uppercase tracking-widest text-white/20 border-b border-white/5">
                <span>Name</span>
                <span>Size</span>
                <span>Type</span>
                <span>Modified</span>
              </div>
              {files.map((file, i) => (
                <div key={i} className="grid grid-cols-4 px-6 py-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group items-center">
                  <div className="flex items-center gap-3">
                    {file.type === 'system' ? <HardDrive size={14} className="text-purple-400" /> : <File size={14} className="text-cyan-400" />}
                    <span className="text-[10px] font-bold group-hover:text-cyan-400 transition-colors">{file.name}</span>
                  </div>
                  <span className="text-[9px] text-white/30 font-bold">{file.size}</span>
                  <span className="text-[9px] text-white/30 font-bold uppercase">{file.type}</span>
                  <span className="text-[9px] text-white/30 font-bold">{file.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileManagerApp;
