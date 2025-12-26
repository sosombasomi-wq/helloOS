
import React, { useState, useRef, useEffect } from 'react';
import { WindowInstance } from '../types';
import { Maximize2, Minimize2, X, Minus } from 'lucide-react';

interface WindowProps {
  win: WindowInstance;
  active: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onUpdate: (updates: Partial<WindowInstance>) => void;
  children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({ win, active, onClose, onMinimize, onMaximize, onFocus, onUpdate, children }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    if (win.isMaximized || win.isMinimized) return;
    const target = e.target as HTMLElement;
    if (target.closest('.window-controls')) return;
    setIsDragging(true);
    setDragOffset({ x: e.clientX - win.x, y: e.clientY - win.y });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onUpdate({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y });
      }
    };
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, onUpdate]);

  let windowStyles: React.CSSProperties = {
    zIndex: win.zIndex,
    top: win.isMaximized ? 0 : win.y,
    left: win.isMaximized ? 0 : win.x,
    width: win.isMaximized ? '100%' : win.width,
    height: win.isMaximized ? 'calc(100% - 112px)' : win.height,
    borderRadius: win.isMaximized ? '0px' : '28px',
    opacity: win.isMinimized ? 0 : 1,
    transform: win.isMinimized ? 'scale(0.8) translateY(100px)' : 'scale(1) translateY(0)',
    pointerEvents: win.isMinimized ? 'none' : 'auto',
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  return (
    <div 
      ref={windowRef}
      className={`fixed flex flex-col overflow-hidden window-animate-open ${
        active 
          ? 'shadow-[0_40px_100px_rgba(0,0,0,0.6)] ring-1 ring-white/20' 
          : 'shadow-2xl ring-1 ring-white/5 opacity-80'
      }`}
      style={windowStyles}
      onMouseDown={onFocus}
    >
      <div 
        className="window-header relative shrink-0 flex items-center justify-between px-6 select-none h-14 bg-black/80 backdrop-blur-3xl border-b border-white/5"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-3">
          <div className={`transition-all duration-500 ${active ? 'opacity-100' : 'opacity-40'}`}>
            {win.icon}
          </div>
          <span className="text-[10px] font-black tracking-widest uppercase truncate max-w-[200px] text-white/90">
            {win.title}
          </span>
        </div>

        <div className="window-controls flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }} 
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 group transition-all"
          >
            <Minus size={16} className="text-white/40 group-hover:text-white" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onMaximize(); }} 
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 group transition-all"
          >
            <Maximize2 size={16} className="text-white/40 group-hover:text-white" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }} 
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-500 group transition-all"
          >
            <X size={16} className="text-white/40 group-hover:text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#050505] relative overflow-hidden">
        {children}
        {!active && !win.isMinimized && (
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] z-[40]"></div>
        )}
      </div>
    </div>
  );
};

export default Window;
