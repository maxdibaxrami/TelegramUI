import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface StarSummaryCardProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title'
> {
  title: ReactNode;
  amount: ReactNode;
  unit?: ReactNode;
  subtitle?: ReactNode;
  status?: ReactNode;
  disclosure?: ReactNode;
  icon?: ReactNode;
}

/** Presentational Stars support/receipt summary card with explicit disclosure slot. */
export const StarSummaryCard = ({
  title,
  amount,
  unit = 'XTR',
  subtitle,
  status,
  disclosure,
  icon = '★',
  className,
  ...props
}: StarSummaryCardProps) => (
  <section {...props} className={classNames(styles.starSummary, className)}>
    <header className={styles.starSummaryHeader}>
      <span className={styles.starSummaryBadge} aria-hidden="true">
        {icon}
      </span>
      <div className={styles.starSummaryTitleWrap}>
        <div className={styles.starSummaryTitle}>{title}</div>
        {subtitle && <div className={styles.starSummarySubtitle}>{subtitle}</div>}
      </div>
      {status && <div className={styles.starSummaryStatus}>{status}</div>}
    </header>
    <div className={styles.starSummaryValueRow}>
      <span className={styles.starSummaryAmount}>{amount}</span>
      {unit && <span className={styles.starSummaryUnit}>{unit}</span>}
    </div>
    {disclosure && <p className={styles.starSummaryDisclosure}>{disclosure}</p>}
  </section>
);

