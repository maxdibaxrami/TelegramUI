import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface ExclusivePostPreviewProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

/** Safe locked-content metadata. Body and media are intentionally absent. */
export const ExclusivePostPreview = ({ title, detail, icon, action, className, ...props }: ExclusivePostPreviewProps) => (
  <section {...props} className={classNames(styles.exclusivePreview, className)}>
    <div className={styles.walletHeading}>
      {icon && <span className={styles.walletIcon} aria-hidden="true">{icon}</span>}
      <div className={styles.walletIdentity}>
        <div className={styles.walletTitle}>{title}</div>
        {detail && <div className={styles.walletDetail}>{detail}</div>}
      </div>
    </div>
    {action}
  </section>
);
