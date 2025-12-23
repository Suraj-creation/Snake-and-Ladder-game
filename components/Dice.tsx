
import React from 'react';

interface DiceProps {
  value: number;
  isRolling: boolean;
  onRoll: () => void;
  disabled: boolean;
}

const Dice: React.FC<DiceProps> = ({ value, isRolling, onRoll, disabled }) => {
  const getDots = (v: number) => {
    switch (v) {
      case 1: return [[50, 50]];
      case 2: return [[25, 25], [75, 75]];
      case 3: return [[25, 25], [50, 50], [75, 75]];
      case 4: return [[25, 25], [25, 75], [75, 25], [75, 75]];
      case 5: return [[25, 25], [25, 75], [50, 50], [75, 25], [75, 75]];
      case 6: return [[25, 25], [25, 50], [25, 75], [75, 25], [75, 50], [75, 75]];
      default: return [];
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div 
        className={`w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-xl border-2 border-slate-200 relative perspective-1000
          ${isRolling ? 'animate-bounce' : ''}`}
      >
        <div 
          className={`w-full h-full transition-transform duration-300 preserve-3d
            ${isRolling ? 'rotate-x-180 rotate-y-180 scale-110' : ''}`}
        >
          {getDots(value).map(([x, y], i) => (
            <div 
              key={i}
              className="absolute w-3 h-3 md:w-4 md:h-4 bg-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>
      </div>
      
      <button
        onClick={onRoll}
        disabled={disabled}
        className={`px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all active:scale-95
          ${disabled 
            ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200'}
        `}
      >
        {isRolling ? 'Rolling...' : 'Roll Dice'}
      </button>
    </div>
  );
};

export default Dice;
