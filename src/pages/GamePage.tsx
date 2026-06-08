import { useGame } from '@/hooks/useGame';
import Board from '@/components/Board';
import ScoreBoard from '@/components/ScoreBoard';
import StatusMessage from '@/components/StatusMessage';
import { RotateCcw, Trash2 } from 'lucide-react';

export default function GamePage() {
  const { gameState, handleCellClick, resetGame, resetAll } = useGame();
  const { board, currentPlayer, status, winner, winningLine, scores } = gameState;

  const isGameOver = status === 'won' || status === 'draw';

  return (
    <div className="min-h-screen bg-board-bg flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-widest text-red-primary drop-shadow-lg">
            TIC-TAC-TOE
          </h1>
          <p className="text-red-pale/40 text-sm mt-1 tracking-wider uppercase">Red Edition</p>
        </div>

        {/* Score Board */}
        <ScoreBoard scores={scores} />

        {/* Status */}
        <StatusMessage
          status={status}
          winner={winner}
          currentPlayer={currentPlayer}
        />

        {/* Board */}
        <Board
          board={board}
          winningLine={winningLine}
          disabled={isGameOver}
          onCellClick={handleCellClick}
        />

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 flex items-center justify-center gap-2 bg-red-primary hover:bg-red-light text-white font-bold py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-red-primary/30"
          >
            <RotateCcw size={18} />
            New Game
          </button>
          <button
            onClick={resetAll}
            className="flex items-center justify-center gap-2 bg-cell-bg hover:bg-cell-hover text-red-pale/70 hover:text-red-pale font-bold py-3 px-4 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 border border-red-primary/20"
            title="Reset scores"
          >
            <Trash2 size={18} />
          </button>
        </div>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 opacity-30">
          <div className="flex-1 h-px bg-red-primary"></div>
          <span className="text-red-primary text-xs">♟</span>
          <div className="flex-1 h-px bg-red-primary"></div>
        </div>

        <p className="text-center text-red-pale/25 text-xs tracking-wider">
          Two player · Local multiplayer
        </p>
      </div>
    </div>
  );
}
