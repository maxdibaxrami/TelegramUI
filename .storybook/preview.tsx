import type { Preview } from '@storybook/react';
import { AppearanceDecorator } from './decorators/appearance';
import { AppRootDecorator } from './decorators/root';
import { StrictDecorator } from './decorators/strict';

const preview: Preview = {
  parameters: {
    docs: {
      inlineStories: true,
      source: {
        state: 'open',
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disabled: true },
    centered: true,
  },

  globalTypes: {
    platform: {
      name: 'Platform',
      description: 'Platform for components',
      defaultValue: 'base',
      toolbar: {
        icon: 'mobile',
        items: [{ value: 'base', title: 'Android / Base' }, { value: 'ios', title: 'iOS' }],
        title: 'Platform',
        dynamicTitle: true,
      },
    },
    direction: {
      description: 'Text direction',
      toolbar: {
        title: 'Direction',
        items: [
          { value: 'ltr', title: 'English (LTR)' },
          { value: 'rtl', title: 'Persian (RTL)' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: { platform: 'base', theme: 'light', direction: 'ltr' },

  decorators: [StrictDecorator, AppRootDecorator, AppearanceDecorator],

  tags: ['autodocs'],
};

export default preview;
