
import React, { useRef, useEffect, useState } from 'react';
import { Palette, Trash2, Download, Share2, Zap, Sparkles, Eraser, MousePointer2 } from 'lucide-react';

const NeuralPaintApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#22d3ee');
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(5);
  const particles = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
      }
    };

    window.addEventListener('resize', resize);
    resize();

    // Background particles loop
    let animationFrameId: number;
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)'; // Trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.current = particles.current.filter(p => p.life > 0);
      particles.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        
        // Ensure radius is positive and non-zero
        const radius = p.size * p.life;
        if (radius > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const startDrawing = (e: React.MouseEvent) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => setIsDrawing(false);

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.shadowBlur = 15;
    ctx.shadowColor = color;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);

    // Add particles
    for (let i = 0; i < 3; i++) {
      particles.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        color: color,
        life: 1
      });
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = `Neural_Art_${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="h-full flex bg-[#050505] text-white overflow-hidden font-sans">
      {/* Tools Sidebar */}
      <div className="w-20 border-r border-white/5 bg-black/40 flex flex-col items-center py-8 gap-8 shrink-0">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
           <Palette size={20} />
        </div>

        <div className="flex flex-col gap-4">
          {['#22d3ee', '#a855f7', '#facc15', '#f43f5e', '#10b981'].map(c => (
            <button 
              key={c}
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${color === c ? 'border-white scale-125 shadow-lg' : 'border-transparent'}`}
              style={{ backgroundColor: c, boxShadow: color === c ? `0 0 15px ${c}` : 'none' }}
            />
          ))}
        </div>

        <div className="h-px w-8 bg-white/10" />

        <div className="flex flex-col gap-4">
           <button onClick={() => setBrushSize(5)} className={`p-2 rounded-lg transition-all ${brushSize === 5 ? 'bg-white/10 text-cyan-400' : 'text-white/20'}`}><MousePointer2 size={18} /></button>
           <button onClick={() => setBrushSize(20)} className={`p-2 rounded-lg transition-all ${brushSize === 20 ? 'bg-white/10 text-cyan-400' : 'text-white/20'}`}><Eraser size={18} /></button>
        </div>

        <div className="mt-auto flex flex-col gap-4">
           <button onClick={clearCanvas} className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-all"><Trash2 size={18} /></button>
           <button onClick={saveCanvas} className="p-2 rounded-lg text-emerald-500 hover:bg-emerald-500/10 transition-all"><Download size={18} /></button>
        </div>
      </div>

      {/* Drawing Area */}
      <div className="flex-1 relative cursor-crosshair">
        <canvas 
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseMove={draw}
          className="w-full h-full block"
        />
        
        {/* HUD Info */}
        <div className="absolute top-6 right-6 flex items-center gap-4 pointer-events-none">
           <div className="flex items-center gap-2 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
              <Zap size={12} className="text-yellow-400" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Neural Fidelity Active</span>
           </div>
        </div>

        <div className="absolute bottom-6 left-6 flex items-center gap-3 opacity-20 pointer-events-none">
           <Sparkles size={16} />
           <span className="text-[10px] font-black uppercase tracking-[0.4em]">Synthetic Canvas v1.0</span>
        </div>
      </div>
    </div>
  );
};

export default NeuralPaintApp;
