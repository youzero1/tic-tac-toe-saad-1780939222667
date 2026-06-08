import { useState } from 'react';
import type { GameState, Player, Board } from '@/types';
import { checkWinner, checkDraw, createEmptyBoard } from '@/lib/gameLogic';

function initialState(): GameState {
  return {
    board: createEmptyBoard(),
    currentPlayer: 'X',
    status: 'playing',
    winner: null,
    winningLine: null,
    scores: { X: 0, O: 0, draws: 0 },
  };
}

export function useGame() {
  const [gameState, setGameState] = useState<GameState>(initialState());

  function handleCellClick(index: number): void {
    setGameState((prev) => {
      if (prev.status !== 'playing') return prev;
      if (prev.board[index] !== null) return prev;

      const newBoard: Board = [...prev.board];
      newBoard[index] = prev.currentPlayer;

      const winResult = checkWinner(newBoard);
      if (winResult) {
        return {
          ...prev,
          board: newBoard,
          status: 'won',
          winner: winResult.winner,
          winningLine: winResult.line,
          scores: {
            ...prev.scores,
            [winResult.winner]: prev.scores[winResult.winner] + 1,
          },
        };
      }

      if (checkDraw(newBoard)) {
        return {
          ...prev,
          board: newBoard,
          status: 'draw',
          winner: null,
          winningLine: null,
          scores: { ...prev.scores, draws: prev.scores.draws + 1 },
        };
      }

      const nextPlayer: Player = prev.currentPlayer === 'X' ? 'O' : 'X';
      return {
        ...prev,
        board: newBoard,
        currentPlayer: nextPlayer,
        status: 'playing',
        winner: null,
        winningLine: null,
      };
    });
  }

  function resetGame(): void {
    setGameState((prev) => ({
      ...prev,
      board: createEmptyBoard(),
      currentPlayer: 'X',
      status: 'playing',
      winner: null,
      winningLine: null,
    }));
  }

  function resetAll(): void {
    setGameState(initialState());
  }

  return { gameState, handleCellClick, resetGame, resetAll };
}
