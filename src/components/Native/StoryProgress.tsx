import { HTMLAttributes } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface StoryProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Progress of each segment, from 0 to 1. Playback remains caller-controlled. */
  segments: readonly number[];
  current: number;
  label: string;
}

export const StoryProgress = ({
  segments,
  current,
  label,
  className,
  ...props
}: StoryProgressProps) => {
  const ratio = (value: number) =>
    Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
  return (
    <div
      {...props}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio(segments[current] ?? 0) * 100)}
      className={classNames(styles.storyProgress, className)}
    >
      {segments.map((segment, index) => (
        <span key={index} aria-hidden="true" className={styles.storySegment}>
          <span style={{ inlineSize: `${ratio(segment) * 100}%` }} />
        </span>
      ))}
    </div>
  );
};
