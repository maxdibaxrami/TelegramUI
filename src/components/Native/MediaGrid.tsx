import { Children, HTMLAttributes } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

/** A bounded attachment mosaic. Children own their image semantics and actions. */
export const MediaGrid = ({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={classNames(styles.mediaGrid, className)}
    data-count={Children.count(children)}
  >
    {Children.map(children, (child) => (
      <div className={styles.mediaTile}>{child}</div>
    ))}
  </div>
);
