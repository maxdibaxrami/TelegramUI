'use client';

import { forwardRef, HTMLAttributes } from 'react';
import '../../../styles/themes.css';
import styles from './AppRoot.module.css';

import { classNames } from 'helpers/classNames';
import { multipleRef } from 'helpers/react/refs';
import { useObjectMemo } from 'hooks/useObjectMemo';

import { MotionConfig } from 'motion/react';

import {
  AppRootContext,
  AppRootContextInterface,
} from 'components/Service/AppRoot/AppRootContext';
import { useAppearance } from 'components/Service/AppRoot/hooks/useAppearance';
import { usePlatform } from './hooks/usePlatform';
import { usePortalContainer } from './hooks/usePortalContainer';

export interface AppRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Application platform, determined automatically if nothing passed */
  platform?: AppRootContextInterface['platform'] | 'android';
  /** Select the native palette or follow Telegram's live custom theme parameters. */
  themeMode?: 'native' | 'telegram';
  /** Use opaque material when blur is undesirable. */
  glass?: 'auto' | 'off';
  /** Respect the application's motion preference in addition to the system preference. */
  reducedMotion?: boolean;
  /** Application appearance, determined automatically if nothing passed */
  appearance?: AppRootContextInterface['appearance'];
  /** Rewriting portal container for rendering, AppRoot container as default */
  portalContainer?: AppRootContextInterface['portalContainer'];
}

export const AppRoot = forwardRef<HTMLDivElement, AppRootProps>(
  (
    {
      platform: platformProp,
      appearance: appearanceProp,
      portalContainer: portalContainerProp,
      themeMode = 'telegram',
      glass = 'auto',
      reducedMotion = false,
      children,
      className,
      ...restProps
    },
    ref,
  ) => {
    const appearance = useAppearance(appearanceProp);
    const portalContainer = usePortalContainer(portalContainerProp);
    const platform = usePlatform(
      platformProp === 'android' ? 'base' : platformProp,
    );

    const contextValue = useObjectMemo({
      platform,
      appearance,
      portalContainer,
      isRendered: true,
    });

    return (
      <div
        ref={multipleRef(ref, portalContainer)}
        className={classNames(styles.wrapper, className)}
        {...restProps}
        data-tgui-platform={platform === 'ios' ? 'ios' : 'android'}
        data-tgui-appearance={appearance}
        data-tgui-theme={themeMode}
        data-tgui-glass={glass}
        data-reduced-motion={reducedMotion ? 'true' : undefined}
      >
        <AppRootContext.Provider value={contextValue}>
          <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
            {children}
          </MotionConfig>
        </AppRootContext.Provider>
      </div>
    );
  },
);
