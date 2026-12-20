import { HTMLAttributes } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

import { Skeleton } from 'components/Feedback/Skeleton/Skeleton';

/** Loading geometry for a text post. A single status announces the loading state. */
export const PostSkeleton = ({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) => (
  <div
    {...props}
    role="status"
    className={classNames(styles.postCard, className)}
  >
    <div aria-hidden="true" className={styles.skeletonHeader}>
      <Skeleton visible className={styles.skeletonAvatar} />
      <div className={styles.skeletonIdentity}>
        <Skeleton visible className={styles.skeletonName} />
        <Skeleton visible className={styles.skeletonMeta} />
      </div>
    </div>
    <div aria-hidden="true" className={styles.skeletonLines}>
      <Skeleton visible className={styles.skeletonLine} />
      <Skeleton visible className={styles.skeletonShort} />
    </div>
    <div aria-hidden="true" className={styles.skeletonActions}>
      <Skeleton visible />
      <Skeleton visible />
      <Skeleton visible />
    </div>
  </div>
);
