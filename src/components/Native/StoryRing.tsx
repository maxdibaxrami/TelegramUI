import { HTMLAttributes } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface StoryRingProps extends HTMLAttributes<HTMLSpanElement> {
  state?: 'unread' | 'read' | 'close-friend';
}

/** Visual ring around caller-provided avatar content. The enclosing control owns its accessible name. */
export const StoryRing = ({
  state = 'unread',
  className,
  children,
  ...props
}: StoryRingProps) => {
  return (
    <span
      {...props}
      className={classNames(styles.storyRing, styles[state], className)}
    >
      <span className={styles.storyInner}>{children}</span>
    </span>
  );
};
