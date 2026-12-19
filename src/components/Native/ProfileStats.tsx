import {
  AllHTMLAttributes,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface ProfileStatsItemProps extends Omit<AllHTMLAttributes<HTMLElement>, 'label' | 'value'> {
  Component?: ElementType;
  label: ReactNode;
  value: ReactNode;
}

const ProfileStatsItem = ({
  Component = 'div',
  label,
  value,
  className,
  ...props
}: ProfileStatsItemProps) => (
  <li className={styles.profileStatItem}>
    <Component {...props} className={classNames(styles.profileStat, className)}>
      <strong className={styles.profileStatValue}>{value}</strong>
      <span className={styles.profileStatLabel}>{label}</span>
    </Component>
  </li>
);

/** A responsive group of independently interactive profile metrics. */
export const ProfileStats = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLUListElement>) => (
  <ul {...props} className={classNames(styles.profileStats, className)}>
    {children}
  </ul>
);

ProfileStats.Item = ProfileStatsItem;
