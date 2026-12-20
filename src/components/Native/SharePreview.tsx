import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface SharePreviewProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title: ReactNode;
  description: ReactNode;
  icon?: ReactNode;
}

/** Preview of a share destination, with caller-owned actions. */
export const SharePreview = ({
  title,
  description,
  icon,
  className,
  ...props
}: SharePreviewProps) => (
  <div {...props} className={classNames(styles.sharePreview, className)}>
    {icon && (
      <div className={styles.sharePreviewIcon} aria-hidden="true">
        {icon}
      </div>
    )}
    <div className={styles.sharePreviewText}>
      <div className={styles.sharePreviewTitle}>{title}</div>
      <div className={styles.sharePreviewDescription}>{description}</div>
    </div>
  </div>
);
