'use client';

import { ReactElement, useId } from 'react';
import styles from './Tabbar.module.css';

import { classNames } from 'helpers/classNames';

import { LayoutGroup } from 'motion/react';

import {
  FixedLayout,
  FixedLayoutProps,
} from 'components/Layout/FixedLayout/FixedLayout';
import {
  TabbarItem,
  TabbarItemProps,
} from './components/TabbarItem/TabbarItem';

export interface TabbarProps extends FixedLayoutProps {
  /** The child elements of the Tabbar, expected to be `Tabbar.Item` components. */
  children: ReactElement<TabbarItemProps>[];
}

/**
 * Serves as a container for `Tabbar.Item` components, rendering a navigational tab bar.
 * Utilizes a `FixedLayout` to ensure the tab bar remains positioned at a specific area within a view,
 * typically at the bottom of the screen, making it ideal for mobile or web application navigation menus.
 *
 * The component adapts its styling based on the platform, providing a consistent look and feel across different devices.
 */
export const Tabbar = ({
  children,
  className,
  vertical = 'bottom',
  ...restProps
}: TabbarProps) => {
  const layoutId = useId();

  return (
    <FixedLayout
      vertical={vertical}
      className={classNames(
        styles.wrapper,
        styles[vertical],
        'tg-native-glass',
        className,
      )}
      {...restProps}
    >
      <LayoutGroup id={layoutId}>{children}</LayoutGroup>
    </FixedLayout>
  );
};

Tabbar.Item = TabbarItem;
