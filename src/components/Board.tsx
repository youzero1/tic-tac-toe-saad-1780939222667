import Cell from '@/components/Cell';
import type { Board as BoardType, CellValue } from '@/types';

type BoardProps = {
  board: BoardType;
  winningLine: number[] | null;
  disabled: boolean;
  onCellClick: (index: number) => void;
};

export default function Board({ board, winningLine, disabled, onCellClick }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-xs mx-auto">
      {board.map((cell: CellValue, index: number) => (
        <Cell
          key={index}
          index={index}
          value={cell}
          isWinning={winningLine ? winningLine.includes(index) : false}
          disabled={disabled}
          onClick={onCellClick}
        />
      ))}
    </div>
  );
}
