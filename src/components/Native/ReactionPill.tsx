import { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface ReactionPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  emoji: ReactNode;
  count: number | string;
  selected?: boolean;
  label: string;
}

export const ReactionPill = ({
  emoji,
  count,
  selected = false,
  label,
  className,
  ...props
}: ReactionPillProps) => {
  return (
    <button
      {...props}
      type="button"
      aria-label={label}
      aria-pressed={selected}
      className={classNames(styles.reactionTarget, className)}
    >
      <span
        className={classNames(
          styles.reaction,
          selected && styles.reactionSelected,
        )}
        aria-hidden="true"
      >
        <span className={styles.emoji}>{emoji}</span>
        {count}
      </span>
    </button>
  );
};
