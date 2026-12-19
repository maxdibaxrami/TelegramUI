import type { Meta, StoryObj } from '@storybook/react';
import { GlassSurface } from './GlassSurface';

const meta = {
  title: 'Native/GlassSurface',
  component: GlassSurface,
  args: { shape: 'group', children: 'Floating material' },
  decorators: [
    (Story) => (
      <div
        style={{
          padding: 48,
          background: 'linear-gradient(120deg, #568b9f, #a5c2a0)',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GlassSurface>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Group: Story = { args: { style: { padding: 24 } } };
export const Pill: Story = { args: { shape: 'pill', style: { padding: 16 } } };
export const Menu: Story = { args: { shape: 'menu', style: { padding: 16 } } };
