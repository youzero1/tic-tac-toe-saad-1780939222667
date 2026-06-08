import type { GameStatus, Player } from '@/types';

type StatusMessageProps = {
  status: GameStatus;
  winner: Player | null;
  currentPlayer: Player;
};

export default function StatusMessage({ status, winner, currentPlayer }: StatusMessageProps) {
  if (status === 'won' && winner) {
    return (
      <div className="text-center animate-bounce">
        <span className="text-red-light text-2xl font-extrabold">
          🎉 Player {winner} Wins!
        </span>
      </div>
    );
  }

  if (status === 'draw') {
    return (
      <div className="text-center">
        <span className="text-red-pale text-2xl font-extrabold">🤝 It's a Draw!</span>
      </div>
    );
  }

  return (
    <div className="text-center">
      <span className="text-white/80 text-lg">
        Player{' '}
        <span className={currentPlayer === 'X' ? 'text-red-light font-extrabold' : 'text-red-pale font-extrabold'}>
          {currentPlayer}
        </span>
        {"'s turn"}
      </span>
    </div>
  );
}
