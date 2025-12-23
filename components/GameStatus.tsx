
import React from 'react';
import { Player } from '../types';

interface GameStatusProps {
  currentPlayer: Player;
  logs: string[];
}

const GameStatus: React.FC<GameStatusProps> = ({ currentPlayer, logs }) => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-xs">
      <div className="bg-white p-4 rounded-xl shadow-md border-b-4 border-indigo-100 flex items-center gap-4">
        <div 
          className="w-10 h-10 rounded-full shadow-inner flex items-center justify-center"
          style={{ backgroundColor: currentPlayer.color }}
        >
           <div className="w-3 h-3 bg-white rounded-full opacity-50" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Current Turn</p>
          <p className="text-xl font-bold text-slate-800">{currentPlayer.name}</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-md border-b-4 border-slate-100 h-40 flex flex-col overflow-hidden">
        <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">History</p>
        <div className="flex-1 overflow-y-auto space-y-1 text-sm text-slate-600">
          {logs.slice().reverse().map((log, i) => (
            <p key={i} className="animate-fade-in">{log}</p>
          ))}
          {logs.length === 0 && <p className="italic text-slate-400">Waiting for first roll...</p>}
        </div>
      </div>
    </div>
  );
};

export default GameStatus;
