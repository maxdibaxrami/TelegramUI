import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface PollChoice {
  id: string;
  label: ReactNode;
  selected?: boolean;
  percentage?: number;
  resultLabel?: ReactNode;
}
export interface PollCardProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  question: ReactNode;
  choices: PollChoice[];
  multiple?: boolean;
  closed?: boolean;
  disabled?: boolean;
  onChoice?: (id: string) => void;
  footer?: ReactNode;
}

/** Presentational poll. The caller owns eligibility, votes and result disclosure. */
export const PollCard = ({
  question,
  choices,
  multiple,
  closed,
  disabled,
  onChoice,
  footer,
  className,
  ...props
}: PollCardProps) => (
  <div {...props} className={classNames(styles.pollCard, className)}>
    <div className={styles.pollQuestion}>{question}</div>
    <div
      className={styles.pollOptions}
      role="group"
      aria-label={typeof question === 'string' ? question : undefined}
    >
      {choices.map((choice) => {
        const hasResult = choice.percentage !== undefined;
        return (
          <button
            key={choice.id}
            type="button"
            aria-pressed={Boolean(choice.selected)}
            disabled={closed || disabled || !onChoice}
            className={styles.pollOption}
            onClick={() => onChoice?.(choice.id)}
          >
            <span
              className={classNames(
                styles.pollCheck,
                multiple && styles.pollMultiple,
              )}
              aria-hidden="true"
            >
              {choice.selected && '✓'}
            </span>
            <span className={styles.pollOptionMain}>
              <span className={styles.pollOptionLabel}>
                {choice.label}
                {hasResult && (
                  <span className={styles.pollResult}>
                    {choice.resultLabel}
                  </span>
                )}
              </span>
              {hasResult && (
                <span className={styles.pollTrack} aria-hidden="true">
                  <span
                    style={{
                      width: `${Math.min(100, Math.max(0, choice.percentage ?? 0))}%`,
                    }}
                  />
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
    {footer && <div className={styles.pollFooter}>{footer}</div>}
  </div>
);
