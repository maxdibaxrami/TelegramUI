import { ComponentProps, ReactNode } from 'react';
import styles from './Native.module.css';

import { Cell } from 'components/Blocks/Cell/Cell';

export type ActivityRowProps = ComponentProps<typeof Cell> & {
  unread?: boolean;
  timestamp?: ReactNode;
};

/** An activity row with an optional unread indicator and timestamp. */
export const ActivityRow = ({
  unread,
  timestamp,
  after,
  ...props
}: ActivityRowProps) => (
  <Cell
    {...props}
    after={
      <span className={styles.activityMeta}>
        {timestamp}
        {unread && (
          <span className={styles.activityUnread} aria-hidden="true" />
        )}
        {after}
      </span>
    }
  />
);
