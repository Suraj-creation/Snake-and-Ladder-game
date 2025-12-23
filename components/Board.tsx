
import React, { useMemo } from 'react';
import { TOTAL_CELLS, BOARD_SIZE, LADDERS, SNAKES } from '../constants';
import { getCellPercentage } from '../utils';
import { Player } from '../types';

interface BoardProps {
  players: Player[];
  activePlayerIndex: number;
}

const Board: React.FC<BoardProps> = ({ players, activePlayerIndex }) => {
  const gridRows = useMemo(() => {
    const rows = [];
    for (let r = 9; r >= 0; r--) {
      const row = [];
      for (let c = 0; c < 10; c++) {
        const cellNumAtRow = r * 10;
        let cellNum;
        if (r % 2 === 0) {
           cellNum = cellNumAtRow + (c + 1);
        } else {
           cellNum = cellNumAtRow + (10 - c);
        }
        row.push(cellNum);
      }
      rows.push(row);
    }
    return rows;
  }, []);

  const renderLadder = (start: number, end: number) => {
    const pStart = getCellPercentage(start);
    const pEnd = getCellPercentage(end);
    const dx = pEnd.x - pStart.x;
    const dy = pEnd.y - pStart.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    const rungs = Math.floor(length / 3.5);

    return (
      <g key={`ladder-${start}`} className="drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]">
        {/* Shadow Rails */}
        <line x1={`${pStart.x - 1.2}%`} y1={`${pStart.y + 0.5}%`} x2={`${pEnd.x - 1.2}%`} y2={`${pEnd.y + 0.5}%`} stroke="rgba(0,0,0,0.1)" strokeWidth="3" />
        <line x1={`${pStart.x + 1.2}%`} y1={`${pStart.y + 0.5}%`} x2={`${pEnd.x + 1.2}%`} y2={`${pEnd.y + 0.5}%`} stroke="rgba(0,0,0,0.1)" strokeWidth="3" />
        
        {/* Main Rails */}
        <line x1={`${pStart.x - 1.2}%`} y1={`${pStart.y}%`} x2={`${pEnd.x - 1.2}%`} y2={`${pEnd.y}%`} stroke="#78350f" strokeWidth="2.8" />
        <line x1={`${pStart.x + 1.2}%`} y1={`${pStart.y}%`} x2={`${pEnd.x + 1.2}%`} y2={`${pEnd.y}%`} stroke="#78350f" strokeWidth="2.8" />
        
        {/* Rungs */}
        {Array.from({ length: rungs }).map((_, i) => {
          const t = (i + 1) / (rungs + 1);
          const rx = pStart.x + dx * t;
          const ry = pStart.y + dy * t;
          return (
            <line 
              key={i}
              x1={`${rx - 1.8}%`} y1={`${ry}%`} x2={`${rx + 1.8}%`} y2={`${ry}%`} 
              stroke="#92400e" strokeWidth="2.2" 
              transform={`rotate(${angle}, ${rx}, ${ry})`}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    );
  };

  const renderSnake = (start: number, end: number) => {
    const pStart = getCellPercentage(start);
    const pEnd = getCellPercentage(end);
    const midX = (pStart.x + pEnd.x) / 2 + (pStart.x > pEnd.x ? 10 : -10);
    const midY = (pStart.y + pEnd.y) / 2;

    return (
      <g key={`snake-${start}`} className="drop-shadow-[0_6px_8px_rgba(0,0,0,0.3)]">
        <defs>
          <linearGradient id={`snakeGrad-${start}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d={`M ${pStart.x} ${pStart.y} Q ${midX} ${midY} ${pEnd.x} ${pEnd.y}`}
          fill="transparent"
          stroke={`url(#snakeGrad-${start})`}
          strokeWidth="5"
          strokeLinecap="round"
          className="opacity-95"
        />
        {/* Eyes & Tongue on head */}
        <circle cx={pStart.x} cy={pStart.y} r="3.8" fill="#064e3b" />
        <circle cx={pStart.x - 1.2} cy={pStart.y - 1.2} r="0.7" fill="white" />
        <circle cx={pStart.x + 1.2} cy={pStart.y - 1.2} r="0.7" fill="white" />
        <path d={`M ${pStart.x} ${pStart.y} L ${pStart.x} ${pStart.y - 5} L ${pStart.x-1} ${pStart.y-6} M ${pStart.x} ${pStart.y-5} L ${pStart.x+1} ${pStart.y-6}`} stroke="#ef4444" strokeWidth="0.6" fill="none" />
      </g>
    );
  };

  const defaultAIAvatar = "https://cdn-icons-png.flaticon.com/512/2004/2004530.png";

  return (
    <div className="relative w-full aspect-square max-w-[600px] border-[12px] border-slate-800 rounded-3xl bg-slate-200 shadow-[0_25px_60px_rgba(0,0,0,0.35)] overflow-hidden">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-r-2 border-b-2 border-slate-700/20 z-10" />
      <div className="absolute top-0 right-0 w-8 h-8 border-l-2 border-b-2 border-slate-700/20 z-10" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-r-2 border-t-2 border-slate-700/20 z-10" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-l-2 border-t-2 border-slate-700/20 z-10" />

      {/* Grid */}
      <div className="grid grid-cols-10 grid-rows-10 h-full w-full gap-[1px] bg-slate-300">
        {gridRows.map((row) => 
          row.map((cellNum) => {
            const isEven = (Math.floor((cellNum - 1) / 10) + (cellNum % 10)) % 2 === 0;
            const isCurrentPos = players.some(p => p.position === cellNum);
            const rowIdx = Math.floor((cellNum - 1) / 10);
            
            return (
              <div 
                key={cellNum}
                className={`relative flex items-center justify-center transition-all duration-300
                  ${isEven ? 'bg-orange-50/50' : 'bg-white'} 
                  ${cellNum === 1 ? 'bg-emerald-100' : ''}
                  ${cellNum === 100 ? 'bg-amber-100' : ''}
                  ${isCurrentPos ? 'ring-inset ring-2 ring-indigo-200 bg-indigo-50/30' : ''}
                `}
              >
                {/* Visual cell Number - prominent and clear */}
                <span className={`absolute top-1 right-1 text-xs md:text-sm font-black transition-colors
                  ${isCurrentPos ? 'text-indigo-600' : 'text-slate-400 opacity-80'}
                `}>
                  {cellNum}
                </span>

                {/* Path flow hint (subtle dot) */}
                <div className="w-1 h-1 rounded-full bg-slate-200 opacity-40" />

                {cellNum === 1 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[10px] md:text-xs text-emerald-700 font-black uppercase tracking-tighter">Start</span>
                    <span className="text-xl">🚩</span>
                  </div>
                )}
                {cellNum === 100 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[10px] md:text-xs text-amber-700 font-black uppercase tracking-tighter">Goal</span>
                    <span className="text-xl">🏆</span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* SVG Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100">
        {Object.entries(LADDERS).map(([start, end]) => renderLadder(parseInt(start), end))}
        {Object.entries(SNAKES).map(([start, end]) => renderSnake(parseInt(start), end))}
      </svg>

      {/* Tokens */}
      {players.map((player, idx) => {
        const p = getCellPercentage(player.position);
        const isActive = idx === activePlayerIndex;
        const avatarSrc = player.avatar || (player.isAI ? defaultAIAvatar : null);

        return (
          <div
            key={player.id}
            className={`absolute transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-30`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: `translate(-50%, -50%) ${isActive ? 'scale(1.15)' : 'scale(1)'}`,
            }}
          >
            <div 
              className={`w-7 h-7 md:w-12 md:h-12 rounded-full border-[3px] border-white shadow-[0_8px_16px_rgba(0,0,0,0.3)] flex items-center justify-center overflow-hidden
                ${isActive ? 'ring-4 ring-indigo-400 ring-opacity-60 animate-bounce-slow' : 'opacity-90 grayscale-[0.2]'}`}
              style={{ backgroundColor: player.color }}
            >
              {avatarSrc ? (
                <img src={avatarSrc} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full opacity-70" />
              )}
            </div>
            {/* Player Tag */}
            {isActive && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap shadow-md">
                Your Turn
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Board;
