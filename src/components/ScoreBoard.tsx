type ScoreBoardProps = {
  scores: { X: number; O: number; draws: number };
};

export default function ScoreBoard({ scores }: ScoreBoardProps) {
  return (
    <div className="flex gap-4 justify-center w-full">
      <div className="flex-1 flex flex-col items-center bg-cell-bg rounded-xl py-3 px-2 border border-red-primary/30">
        <span className="text-red-light text-xl font-extrabold">X</span>
        <span className="text-white text-2xl font-bold">{scores.X}</span>
        <span className="text-red-pale/50 text-xs mt-1">Player X</span>
      </div>
      <div className="flex-1 flex flex-col items-center bg-cell-bg rounded-xl py-3 px-2 border border-white/10">
        <span className="text-white/60 text-xl font-extrabold">-</span>
        <span className="text-white text-2xl font-bold">{scores.draws}</span>
        <span className="text-red-pale/50 text-xs mt-1">Draws</span>
      </div>
      <div className="flex-1 flex flex-col items-center bg-cell-bg rounded-xl py-3 px-2 border border-red-pale/20">
        <span className="text-red-pale text-xl font-extrabold">O</span>
        <span className="text-white text-2xl font-bold">{scores.O}</span>
        <span className="text-red-pale/50 text-xs mt-1">Player O</span>
      </div>
    </div>
  );
}
