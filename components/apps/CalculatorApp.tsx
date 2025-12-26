
import React, { useState } from 'react';
import { Calculator, RotateCcw, Hash, Percent, Equal, Divide, X, Minus, Plus } from 'lucide-react';

// Define the interface for Button props to correctly include children and handle React special props like key
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'op' | 'action';
}

// Fix: Move Button component outside of the main functional component to ensure it's not re-created on every render and types are correctly inferred by React
const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'default' }) => {
  const variants = {
    default: 'bg-white/5 hover:bg-white/10 text-white',
    op: 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-black',
    action: 'bg-red-500/10 hover:bg-red-500/20 text-red-500 font-black'
  };
  return (
    <button 
      onClick={onClick}
      className={`h-16 rounded-2xl flex items-center justify-center text-lg transition-all active:scale-95 border border-white/5 ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [lastResult, setLastResult] = useState<number | null>(null);

  const handleDigit = (digit: string) => {
    if (display === '0') {
      setDisplay(digit);
    } else {
      setDisplay(display + digit);
    }
  };

  const handleOperator = (op: string) => {
    setFormula(display + ' ' + op + ' ');
    setLastResult(parseFloat(display));
    setDisplay('0');
  };

  const calculate = () => {
    if (lastResult === null) return;
    const current = parseFloat(display);
    const parts = formula.split(' ');
    const operator = parts[parts.length - 2];
    
    let result = 0;
    switch (operator) {
      case '+': result = lastResult + current; break;
      case '-': result = lastResult - current; break;
      case '*': result = lastResult * current; break;
      case '/': result = lastResult / current; break;
      default: return;
    }

    setDisplay(result.toString());
    setFormula('');
    setLastResult(null);
  };

  const clear = () => {
    setDisplay('0');
    setFormula('');
    setLastResult(null);
  };

  return (
    <div className="h-full bg-[#050505] flex flex-col p-8 font-sans">
      <div className="flex items-center gap-3 mb-8 opacity-50">
        <Calculator size={16} className="text-cyan-400" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Neural Logic Processor</span>
      </div>

      <div className="flex-1 flex flex-col gap-6 max-w-sm mx-auto w-full">
        {/* Display Area */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-end justify-center min-h-[120px] shadow-2xl">
          <div className="text-[10px] font-black uppercase tracking-widest text-cyan-400/40 mb-2 h-4">
            {formula}
          </div>
          <div className="text-5xl font-black tracking-tighter text-white tabular-nums truncate w-full text-right">
            {display}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-3">
          <Button onClick={clear} variant="action"><RotateCcw size={20} /></Button>
          <Button onClick={() => {}} variant="op"><Percent size={18} /></Button>
          <Button onClick={() => handleOperator('/')} variant="op"><Divide size={18} /></Button>
          <Button onClick={() => handleOperator('*')} variant="op"><X size={18} /></Button>

          {[7, 8, 9].map(n => <Button key={n} onClick={() => handleDigit(n.toString())}>{n}</Button>)}
          <Button onClick={() => handleOperator('-')} variant="op"><Minus size={18} /></Button>

          {[4, 5, 6].map(n => <Button key={n} onClick={() => handleDigit(n.toString())}>{n}</Button>)}
          <Button onClick={() => handleOperator('+')} variant="op"><Plus size={18} /></Button>

          {[1, 2, 3].map(n => <Button key={n} onClick={() => handleDigit(n.toString())}>{n}</Button>)}
          <div className="row-span-2">
            <button 
              onClick={calculate}
              className="w-full h-full bg-cyan-500 hover:bg-cyan-400 text-black rounded-3xl flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all active:scale-95"
            >
              <Equal size={28} />
            </button>
          </div>

          <Button onClick={() => handleDigit('0')}>0</Button>
          <Button onClick={() => handleDigit('.')}>.</Button>
          <Button onClick={() => {}}><Hash size={18} className="opacity-20" /></Button>
        </div>
      </div>

      <div className="mt-auto pt-8 flex justify-center opacity-20">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-[8px] font-black uppercase tracking-[0.2em]">Precision_Link_Verified</span>
        </div>
      </div>
    </div>
  );
};

export default CalculatorApp;
