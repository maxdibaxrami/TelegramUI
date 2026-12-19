import { AppRoot } from 'components';
import { Decorator } from '@storybook/react';

export const AppRootDecorator: Decorator = (Story, context) => (
  <AppRoot
    platform={context.globals.platform}
    appearance={context.globals.theme}
    themeMode="native"
    glass={context.globals.material}
    reducedMotion={context.globals.motion === 'reduced'}
    dir={context.globals.direction === 'rtl' ? 'rtl' : 'ltr'}
    lang={context.globals.direction === 'rtl' ? 'fa' : 'en'}
  >
    <Story />
  </AppRoot>
);
