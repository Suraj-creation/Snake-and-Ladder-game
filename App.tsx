
import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameMode } from './types';
import { PLAYER_COLORS, LADDERS, SNAKES, TOTAL_CELLS, DICE_ANIMATION_DURATION, AI_DELAY } from './constants';
import Board from './components/Board';
import Dice from './components/Dice';
import GameStatus from './components/GameStatus';
import AvatarUpload from './components/AvatarUpload';

const App: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode>('SOLO');
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Player 1', color: PLAYER_COLORS[0], position: 1, isAI: false },
    { id: 2, name: 'Computer', color: PLAYER_COLORS[1], position: 1, isAI: true }
  ]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const currentPlayer = players[currentPlayerIndex];

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg].slice(-20)); 
  };

  const handleModeChange = (mode: GameMode) => {
    setGameMode(mode);
    setPlayers([
      { ...players[0], position: 1 },
      { id: 2, name: mode === 'SOLO' ? 'Computer' : 'Player 2', color: PLAYER_COLORS[1], position: 1, isAI: mode === 'SOLO', avatar: undefined }
    ]);
    resetGame();
  };

  const resetGame = () => {
    setPlayers(prev => prev.map(p => ({ ...p, position: 1 })));
    setCurrentPlayerIndex(0);
    setDiceValue(1);
    setIsRolling(false);
    setWinner(null);
    setLogs([]);
    setIsGameStarted(false);
  };

  const handleAvatarUpload = (playerIndex: number, base64: string) => {
    setPlayers(prev => {
      const next = [...prev];
      next[playerIndex] = { ...next[playerIndex], avatar: base64 };
      return next;
    });
  };

  const movePlayer = useCallback((playerIndex: number, steps: number) => {
    setPlayers(prevPlayers => {
      const newPlayers = [...prevPlayers];
      const player = { ...newPlayers[playerIndex] };
      let newPos = player.position + steps;

      if (newPos > TOTAL_CELLS) {
        addLog(`${player.name} needed ${TOTAL_CELLS - player.position} but rolled ${steps}. Stay put!`);
        return prevPlayers;
      }

      if (LADDERS[newPos]) {
        const endPos = LADDERS[newPos];
        addLog(`${player.name} climbed a ladder from ${newPos} to ${endPos}! 🪜`);
        newPos = endPos;
      } 
      else if (SNAKES[newPos]) {
        const endPos = SNAKES[newPos];
        addLog(`${player.name} bit by a snake at ${newPos}, slid down to ${endPos}! 🐍`);
        newPos = endPos;
      } else {
        addLog(`${player.name} moved to ${newPos}.`);
      }

      player.position = newPos;
      newPlayers[playerIndex] = player;

      if (newPos === TOTAL_CELLS) {
        setWinner(player);
      }

      return newPlayers;
    });

    if (winner === null) {
      setCurrentPlayerIndex(prev => (prev + 1) % players.length);
    }
  }, [players.length, winner]);

  const rollDice = useCallback(() => {
    if (isRolling || winner) return;

    setIsRolling(true);
    setIsGameStarted(true);

    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const finalValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(finalValue);
      setIsRolling(false);
      
      addLog(`${players[currentPlayerIndex].name} rolled a ${finalValue}.`);
      movePlayer(currentPlayerIndex, finalValue);
    }, DICE_ANIMATION_DURATION);
  }, [isRolling, winner, players, currentPlayerIndex, movePlayer]);

  useEffect(() => {
    if (gameMode === 'SOLO' && currentPlayerIndex === 1 && !winner && !isRolling && isGameStarted) {
      const timeout = setTimeout(() => {
        rollDice();
      }, AI_DELAY);
      return () => clearTimeout(timeout);
    }
  }, [currentPlayerIndex, gameMode, winner, isRolling, rollDice, isGameStarted]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 md:p-8 space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 drop-shadow-sm">
          Gunga <span className="text-emerald-600">& Reesu</span>
        </h1>
        <p className="text-slate-500 font-medium">Classic board game with custom avatars</p>
      </header>

      {!isGameStarted && (
        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-indigo-500 space-y-4 w-full max-w-md animate-fade-in">
          <h2 className="text-xl font-bold text-slate-800 text-center">Select Game Mode</h2>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleModeChange('SOLO')}
              className={`px-4 py-3 rounded-xl font-bold transition-all text-sm ${gameMode === 'SOLO' ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Solo vs AI
            </button>
            <button 
              onClick={() => handleModeChange('PVP')}
              className={`px-4 py-3 rounded-xl font-bold transition-all text-sm ${gameMode === 'PVP' ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              2 Players
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col xl:flex-row items-center xl:items-center justify-center gap-8 w-full max-w-[1400px]">
        {/* Left Side: Player 1 Avatar Upload */}
        <div className="w-full xl:w-64 flex flex-col items-center gap-4">
          <AvatarUpload 
            player={players[0]} 
            isActive={currentPlayerIndex === 0} 
            onImageUpload={(b64) => handleAvatarUpload(0, b64)} 
          />
          {isGameStarted && <div className="hidden xl:block w-full"><GameStatus currentPlayer={currentPlayer} logs={logs} /></div>}
        </div>

        {/* Center: The Board */}
        <div className="flex-1 flex justify-center w-full max-w-[600px]">
          <Board players={players} activePlayerIndex={currentPlayerIndex} />
        </div>

        {/* Right Side: Player 2 / AI Avatar Upload */}
        <div className="w-full xl:w-64 flex flex-col items-center gap-4">
          <AvatarUpload 
            player={players[1]} 
            isActive={currentPlayerIndex === 1} 
            onImageUpload={(b64) => handleAvatarUpload(1, b64)} 
          />
          <div className="w-full flex justify-center mt-4">
            <Dice 
              value={diceValue} 
              isRolling={isRolling} 
              onRoll={rollDice} 
              disabled={isRolling || !!winner || (gameMode === 'SOLO' && currentPlayerIndex === 1)}
            />
          </div>
        </div>
      </div>

      {/* Mobile Stats (only visible if game started) */}
      {isGameStarted && (
        <div className="xl:hidden w-full max-w-sm">
           <GameStatus currentPlayer={currentPlayer} logs={logs} />
        </div>
      )}

      {winner && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white p-10 rounded-3xl shadow-2xl text-center space-y-6 max-w-sm animate-scale-up border-4" style={{ borderColor: winner.color }}>
            <div className="text-6xl">🏆</div>
            <h2 className="text-3xl font-extrabold text-slate-800">We Have a Winner!</h2>
            <div className="py-4 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full border-4 overflow-hidden" style={{ borderColor: winner.color }}>
                 <img src={winner.avatar || (winner.isAI ? "https://cdn-icons-png.flaticon.com/512/2004/2004530.png" : "")} alt="" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xl font-bold" style={{ color: winner.color }}>{winner.name}</p>
                <p className="text-slate-500">Congratulations, you conquered the board!</p>
              </div>
            </div>
            <button 
              onClick={resetGame}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-xl shadow-lg transition-all active:scale-95"
            >
              Play Again
            </button>
          </div>
        </div>
      )}

      <footer className="pt-8 text-slate-400 text-xs font-medium text-center max-w-lg">
        Upload your photos to personalize your tokens! <br/>
        Ladders boost you up 🪜 • Snakes pull you down 🐍 • Reach 100 to win!
      </footer>
    </div>
  );
};

export default App;
