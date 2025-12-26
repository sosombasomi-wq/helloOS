import React, { useState } from 'react';

interface NoteAppProps {
  variant: 'pad' | 'one' | 'kids';
}

const NoteApp: React.FC<NoteAppProps> = ({ variant }) => {
  const [content, setContent] = useState('');

  const themes = {
    pad: { bg: 'bg-[#fffbeb]', text: 'text-gray-800', font: 'font-mono', title: 'Simple Notepad' },
    one: { bg: 'bg-white', text: 'text-gray-900', font: 'font-sans', title: 'OneNote Pro' },
    kids: { bg: 'bg-gradient-to-br from-pink-200 to-yellow-200', text: 'text-pink-600', font: 'font-bold', title: 'NoteKids Playground' },
  };

  const current = themes[variant];

  return (
    <div className={`h-full flex flex-col ${current.bg}`}>
      <div className="p-4 border-b border-black/5 flex justify-between items-center">
        <h2 className={`text-sm font-black uppercase tracking-widest ${current.text}`}>{current.title}</h2>
        <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-black/5 hover:bg-black/10"><span className="material-symbols-rounded text-sm">save</span></button>
            <button className="p-2 rounded-lg bg-black/5 hover:bg-black/10"><span className="material-symbols-rounded text-sm">print</span></button>
        </div>
      </div>
      <textarea 
        className={`flex-1 p-8 bg-transparent border-none focus:ring-0 outline-none resize-none text-lg ${current.text} ${current.font}`}
        placeholder={variant === 'kids' ? "Write your magic story here! 🦄" : "Start typing..."}
        value={content}
        onChange={e => setContent(e.target.value)}
      />
    </div>
  );
};

export default NoteApp;