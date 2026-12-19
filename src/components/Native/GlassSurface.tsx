import { forwardRef, HTMLAttributes } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  shape?: 'group' | 'pill' | 'menu';
}

/** Floating material with platform tokens and an opaque fallback. */
export const GlassSurface = forwardRef<HTMLDivElement, GlassSurfaceProps>(
  ({ shape = 'group', className, ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      className={classNames(
        'tg-native-glass',
        styles.glass,
        styles[shape],
        className,
      )}
    />
  ),
);
