import { HTMLAttributes } from 'react';
import styles from './StatusBadge.module.css';

import { classNames } from 'helpers/classNames';

import { Caption } from 'components/Typography/Caption/Caption';

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic status used to style the label. Provide text describing the status. */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
}

/** A compact, text-based label for an object's status. */
export const StatusBadge = ({
  tone = 'neutral',
  className,
  children,
  ...restProps
}: StatusBadgeProps) => (
  <span
    className={classNames(styles.wrapper, styles[tone], className)}
    {...restProps}
  >
    <Caption Component="span" weight="2">
      {children}
    </Caption>
  </span>
);
