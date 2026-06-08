import clsx from 'clsx';
import type { CellValue } from '@/types';

type CellProps = {
  value: CellValue;
  index: number;
  isWinning: boolean;
  disabled: boolean;
  onClick: (index: number) => void;
};

export default function Cell({ value, index, isWinning, disabled, onClick }: CellProps) {
  const isEmpty = value === null;

  return (
    <button
      onClick={() => onClick(index)}
      disabled={disabled || !isEmpty}
      className={clsx(
        'relative flex items-center justify-center rounded-xl text-5xl font-extrabold transition-all duration-200 select-none',
        'w-full aspect-square',
        isWinning
          ? 'bg-red-primary shadow-lg shadow-red-primary/60 scale-105'
          : isEmpty && !disabled
          ? 'bg-cell-bg hover:bg-cell-hover hover:scale-105 cursor-pointer'
          : 'bg-cell-bg cursor-default',
        value === 'X' ? 'text-red-light' : 'text-red-pale',
        isWinning && 'text-white'
      )}
      aria-label={`Cell ${index + 1}${value ? `, ${value}` : ''}`}
    >
      {value && (
        <span
          className={clsx(
            'transition-all duration-150',
            isWinning ? 'scale-110 drop-shadow-lg' : 'scale-100'
          )}
        >
          {value}
        </span>
      )}
    </button>
  );
}
