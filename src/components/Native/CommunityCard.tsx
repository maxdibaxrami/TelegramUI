import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface CommunityCardProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title: ReactNode;
  description?: ReactNode;
  avatar?: ReactNode;
  metadata?: ReactNode;
  action?: ReactNode;
}

/** A reusable group or collection preview with caller-owned actions. */
export const CommunityCard = ({
  title,
  description,
  avatar,
  metadata,
  action,
  className,
  ...props
}: CommunityCardProps) => (
  <div {...props} className={classNames(styles.communityCard, className)}>
    {avatar && <div className={styles.communityAvatar}>{avatar}</div>}
    <div className={styles.communityDetails}>
      <div className={styles.communityTitle}>{title}</div>
      {description && (
        <div className={styles.communityDescription}>{description}</div>
      )}
      {metadata && <div className={styles.communityMeta}>{metadata}</div>}
    </div>
    {action && <div className={styles.communityAction}>{action}</div>}
  </div>
);
