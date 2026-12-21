import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface AnalyticsMetricGridProps extends HTMLAttributes<HTMLDListElement> {
  metrics: { label: ReactNode; value: ReactNode; detail?: ReactNode }[];
}

/** Responsive metrics with explicit values or privacy-suppressed labels. */
export const AnalyticsMetricGrid = ({ metrics, className, ...props }: AnalyticsMetricGridProps) => (
  <dl {...props} className={classNames(styles.metricGrid, className)}>
    {metrics.map((metric, i) => (
      <div className={styles.metricTile} key={i}>
        <dt>{metric.label}</dt>
        <dd>{metric.value}</dd>
        {metric.detail && <div className={styles.walletDetail}>{metric.detail}</div>}
      </div>
    ))}
  </dl>
);
