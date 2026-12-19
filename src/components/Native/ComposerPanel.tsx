import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface ComposerPanelProps extends HTMLAttributes<HTMLElement> {
  leading?: ReactNode;
  controls?: ReactNode;
  attachments?: ReactNode;
  footer?: ReactNode;
}

/** Composable writing surface with native typography and responsive tool slots. */
export const ComposerPanel = ({
  leading,
  controls,
  attachments,
  footer,
  children,
  className,
  ...props
}: ComposerPanelProps) => (
  <section {...props} className={classNames(styles.composerPanel, className)}>
    {(leading || controls) && (
      <header className={styles.composerHeader}>
        {leading}
        <div className={styles.composerControls}>{controls}</div>
      </header>
    )}
    <div className={styles.composerBody}>{children}</div>
    {attachments}
    {footer && <footer className={styles.composerFooter}>{footer}</footer>}
  </section>
);
