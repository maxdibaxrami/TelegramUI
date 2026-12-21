import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface WalletSummaryCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  status: ReactNode;
  address?: string;
  network: ReactNode;
  icon?: ReactNode;
  detail?: ReactNode;
  actions?: ReactNode;
}

/** Wallet identity and connection state, without a custodial balance assumption. */
export const WalletSummaryCard = ({
  title, status, address, network, detail, actions, icon, className, ...props
}: WalletSummaryCardProps) => (
  <section {...props} className={classNames(styles.walletSummary, className)}>
    <header className={styles.walletHeading}>
      {icon && <span className={styles.walletIcon} aria-hidden="true">{icon}</span>}
      <div className={styles.walletIdentity}>
        <div className={styles.walletTitle}>{title}</div>
        <div className={styles.walletNetwork}>{network}</div>
      </div>
      <span className={styles.walletStatus}>{status}</span>
    </header>
    {address && <div className={styles.walletAddress} dir="ltr">{address}</div>}
    {detail && <div className={styles.walletDetail}>{detail}</div>}
    {actions}
  </section>
);
