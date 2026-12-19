import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface ProfileHeaderProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title'
> {
  title: ReactNode;
  avatar: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
}

export const ProfileHeader = ({
  title,
  avatar,
  status,
  actions,
  className,
  ...props
}: ProfileHeaderProps) => (
  <section {...props} className={classNames(styles.profileHeader, className)}>
    <div className={styles.profileAvatar}>{avatar}</div>
    <h1 className={styles.profileTitle}>{title}</h1>
    {status && <div className={styles.profileStatus}>{status}</div>}
    {actions && <div className={styles.profileActions}>{actions}</div>}
  </section>
);
