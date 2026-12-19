import { forwardRef } from 'react';
import styles from './ModalOverlay.module.css';

import { classNames } from 'helpers/classNames';

import { Drawer } from 'vaul';

export interface ModalOverlayProps {
  className?: string;
}

export const ModalOverlay = forwardRef<HTMLDivElement, ModalOverlayProps>(
  ({ className, ...props }, ref) => (
    <Drawer.Overlay
      ref={ref}
      style={{ backgroundColor: 'var(--tg-native-resolved-scrim)' }}
      className={classNames(styles.wrapper, className)}
      {...props}
    />
  ),
);
