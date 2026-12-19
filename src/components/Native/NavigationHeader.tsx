import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface NavigationHeaderProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title'
> {
  title: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
}

/** Navigation chrome; controls belong to the caller's routing and action model. */
export const NavigationHeader = ({
  title,
  leading,
  trailing,
  className,
  ...props
}: NavigationHeaderProps) => {
  return (
    <header {...props} className={classNames(styles.header, className)}>
      <div className={styles.leading}>{leading}</div>
      <div className={styles.headerTitle}>{title}</div>
      <div className={styles.trailing}>{trailing}</div>
    </header>
  );
};
