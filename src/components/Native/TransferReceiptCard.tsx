import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface TransferReceiptCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  amount: ReactNode;
  status: ReactNode;
  statusTone?: 'neutral' | 'success' | 'danger';
  rows: { label: ReactNode; value: ReactNode }[];
  disclosure?: ReactNode;
  actions?: ReactNode;
}

/** A transfer review or receipt. The caller supplies verified state and disclosure. */
export const TransferReceiptCard = ({
  title, amount, status, statusTone = 'neutral', rows, disclosure, actions, className, ...props
}: TransferReceiptCardProps) => (
  <section {...props} className={classNames(styles.walletSummary, className)}>
    <header className={styles.walletHeading}>
      <div className={styles.walletIdentity}>
        <div className={styles.walletTitle}>{title}</div>
        <div className={styles.transferAmount}>{amount}</div>
      </div>
      <span className={styles.walletStatus} data-tone={statusTone}>{status}</span>
    </header>
    <dl className={styles.transferRows}>
      {rows.map(({ label, value }, index) => (
        <div className={styles.transferRow} key={index}>
          <dt>{label}</dt><dd>{value}</dd>
        </div>
      ))}
    </dl>
    {disclosure && <div className={styles.walletDetail}>{disclosure}</div>}
    {actions}
  </section>
);
