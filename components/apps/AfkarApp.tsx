
import React, { useState, useEffect } from 'react';
import { Lightbulb, Plus, Trash2, Zap, BrainCircuit, Star, Filter, Share2 } from 'lucide-react';

interface Idea {
  id: string;
  title: string;
  content: string;
  category: 'draft' | 'neural' | 'critical';
  timestamp: string;
}

const AfkarApp: React.FC = () => {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [activeCategory, setActiveCategory] = useState<'draft' | 'neural' | 'critical'>('draft');

  useEffect(() => {
    const saved = localStorage.getItem('hello-os-afkar-data');
    if (saved) setIdeas(JSON.parse(saved));
  }, []);

  const saveToStorage = (updated: Idea[]) => {
    setIdeas(updated);
    localStorage.setItem('hello-os-afkar-data', JSON.stringify(updated));
  };

  const addIdea = () => {
    if (!newTitle.trim()) return;
    const idea: Idea = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      content: newContent,
      category: activeCategory,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    saveToStorage([idea, ...ideas]);
    setNewTitle('');
    setNewContent('');
  };

  const deleteIdea = (id: string) => {
    saveToStorage(ideas.filter(i => i.id !== id));
  };

  return (
    <div className="h-full flex bg-[#050505] text-white overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <div className="w-64 border-r border-white/5 bg-black/40 p-8 flex flex-col gap-8 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
            <Lightbulb size={24} />
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-[0.3em]">Afkar_Hub</h1>
            <span className="text-[8px] font-black uppercase tracking-widest text-white/20">Idea Synthesis</span>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {[
            { id: 'draft', label: 'Drafts', icon: <Zap size={14} /> },
            { id: 'neural', label: 'Neural Web', icon: <BrainCircuit size={14} /> },
            { id: 'critical', label: 'Critical Path', icon: <Star size={14} /> }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat.id ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/30 hover:bg-white/5 hover:text-white'}`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-5 bg-yellow-500/5 border border-yellow-500/10 rounded-3xl">
           <div className="text-[8px] font-black uppercase tracking-widest text-yellow-500/50 mb-2">Neural Status</div>
           <p className="text-[10px] leading-relaxed text-white/40 italic">"The best way to predict the future is to create it."</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Editor Area */}
        <div className="p-8 border-b border-white/5 bg-black/20 shrink-0">
          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            <input 
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Capture a new spark..."
              className="bg-transparent border-none text-2xl font-black uppercase tracking-tighter placeholder:text-white/10 focus:outline-none focus:ring-0"
            />
            <div className="flex items-center gap-4">
              <textarea 
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Expand the neural map..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-1 ring-yellow-500/50 h-12 resize-none transition-all placeholder:text-white/10"
              />
              <button 
                onClick={addIdea}
                className="w-12 h-12 rounded-2xl bg-yellow-500 text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
              >
                <Plus size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-gradient-to-br from-[#080808] to-black">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {ideas.filter(i => i.category === activeCategory).map((idea, i) => (
              <div 
                key={idea.id}
                className="group bg-white/5 border border-white/5 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 relative overflow-hidden flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                   <span className="text-[9px] font-black uppercase tracking-[0.4em] text-yellow-500/60">{idea.category}</span>
                   <span className="text-[9px] font-black uppercase tracking-widest text-white/10">{idea.timestamp}</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-widest leading-none group-hover:text-yellow-400 transition-colors">{idea.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed font-medium uppercase tracking-tight">{idea.content}</p>
                
                <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex gap-2">
                    <button className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/30 hover:text-white transition-all"><Share2 size={14} /></button>
                    <button className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/30 hover:text-white transition-all"><Filter size={14} /></button>
                  </div>
                  <button 
                    onClick={() => deleteIdea(idea.id)}
                    className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Subtle Neural Effect */}
                <div className="absolute -right-8 -bottom-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                   <Lightbulb size={120} />
                </div>
              </div>
            ))}

            {ideas.filter(i => i.category === activeCategory).length === 0 && (
              <div className="col-span-full h-64 flex flex-col items-center justify-center gap-6 opacity-20">
                <BrainCircuit size={64} strokeWidth={1} />
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">No synaptic sparks found in this node.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AfkarApp;
