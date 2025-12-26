import React from 'react';
import { SystemSettings } from '../../types';
import { User, Shield, HardDrive, Cpu, Fingerprint, Image as ImageIcon } from 'lucide-react';

interface ProfileAppProps {
  settings: SystemSettings;
  setSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
}

const ProfileApp: React.FC<ProfileAppProps> = ({ settings, setSettings }) => {
  return (
    <div className="p-8 text-white h-full bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] overflow-y-auto no-scrollbar">
      <div className="flex flex-col items-center mb-10">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full border-4 border-cyan-500/30 p-1 mb-4 group-hover:border-cyan-500 transition-all duration-500 overflow-hidden">
            <img src={settings.profileImageUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="absolute bottom-4 right-0 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center border-4 border-[#1a1a1a]">
            <Shield size={14} className="text-black" />
          </div>
        </div>
        <h1 className="text-2xl font-black uppercase tracking-widest">{settings.userName}</h1>
        <p className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.3em]">System Administrator</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
            <User size={14} /> Identity Management
          </h3>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Display Name</label>
              <input 
                type="text" 
                value={settings.userName}
                onChange={(e) => setSettings({ ...settings, userName: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-2 ring-cyan-500/50"
              />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block mb-2">Profile Image URL</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={settings.profileImageUrl}
                  onChange={(e) => setSettings({ ...settings, profileImageUrl: e.target.value })}
                  className="flex-1 bg-black/50 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:ring-2 ring-cyan-500/50"
                />
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                   <ImageIcon size={20} className="text-white/20" />
                </div>
              </div>
            </div>
            <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-cyan-400">Security Clearance</span>
              <span className="text-xs font-bold px-3 py-1 bg-cyan-500 text-black rounded-full uppercase">Level 5</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
            <Activity size={14} /> System Node Stats
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-black/30 p-4 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3">
                <Cpu size={18} className="text-purple-400" />
                <span className="text-xs font-bold">Neural Engine</span>
              </div>
              <span className="text-[10px] font-mono text-purple-400">ACTIVE</span>
            </div>
            <div className="flex items-center justify-between bg-black/30 p-4 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3">
                <HardDrive size={18} className="text-orange-400" />
                <span className="text-xs font-bold">Storage Core</span>
              </div>
              <span className="text-[10px] font-mono text-orange-400">98% FREE</span>
            </div>
            <div className="flex items-center justify-between bg-black/30 p-4 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3">
                <Fingerprint size={18} className="text-cyan-400" />
                <span className="text-xs font-bold">Bio-Auth</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">ENCRYPTED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileApp;
import { Activity } from 'lucide-react';