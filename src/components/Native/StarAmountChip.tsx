import { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface StarAmountChipProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  amount: ReactNode;
  unit?: ReactNode;
  icon?: ReactNode;
  selected?: boolean;
}

/** Selectable Star award amount button with native target height and tabular numerals. */
export const StarAmountChip = ({
  amount,
  unit = 'XTR',
  icon = '★',
  selected = false,
  className,
  type = 'button',
  ...props
}: StarAmountChipProps) => (
  <button
    {...props}
    type={type}
    aria-pressed={selected}
    className={classNames(
      styles.starChip,
      selected && styles.starChipSelected,
      className,
    )}
  >
    <span className={styles.starGlyph} aria-hidden="true">
      {icon}
    </span>
    <span className={styles.starAmountValue}>{amount}</span>
    {unit && <span className={styles.starUnit}>{unit}</span>}
  </button>
);

