import { Decorator } from '@storybook/react';

export const AppearanceDecorator: Decorator = (Story, context) => (
  <div
    data-tgui-platform={context.globals.platform === 'ios' ? 'ios' : 'android'}
    data-tgui-appearance={context.globals.theme}
    data-tgui-theme="native"
    style={{ color: 'var(--tg-native-resolved-text)' }}
  >
    <style>{`
      .sb-show-main { background-color: var(--tg-native-resolved-canvas, transparent); }
      .native-canvas::before {
        content: '';
        position: fixed;
        inset: 0;
        z-index: -1;
        background-color: var(--tg-native-resolved-canvas);
      }
    `}</style>
    <div className="native-canvas">
      <Story />
    </div>
  </div>
);
