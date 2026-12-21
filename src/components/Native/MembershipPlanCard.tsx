import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface MembershipPlanCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  description: ReactNode;
  price: ReactNode;
  term: ReactNode;
  status?: ReactNode;
  action?: ReactNode;
}

/** Presentational fixed-term membership offer or active plan. */
export const MembershipPlanCard = ({
  title, description, price, term, status, action, className, ...props
}: MembershipPlanCardProps) => (
  <section {...props} className={classNames(styles.membershipPlan, className)}>
    <header className={styles.walletHeading}>
      <div className={styles.walletIdentity}>
        <div className={styles.walletTitle}>{title}</div>
        <div className={styles.walletNetwork}>{term}</div>
      </div>
      {status && <span className={styles.walletStatus}>{status}</span>}
    </header>
    <div className={styles.membershipPrice}>{price}</div>
    <div className={styles.walletDetail}>{description}</div>
    {action}
  </section>
);
