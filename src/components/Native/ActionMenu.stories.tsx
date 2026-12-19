import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { GlassSurface } from './GlassSurface';
import { ActionMenu } from './ActionMenu';

const meta = {
  title: 'Native/ActionMenu',
  component: ActionMenu,
  args: {
    label: 'More actions',
    trigger: '•••',
    items: [
      { id: 'save', label: 'Save', onSelect: fn() },
      { id: 'mute', label: 'Mute', disabled: true, onSelect: fn() },
      { id: 'remove', label: 'Remove', destructive: true, onSelect: fn() },
    ],
  },
  decorators: [
    (Story) => (
      <GlassSurface shape="pill">
        <Story />
      </GlassSurface>
    ),
  ],
} satisfies Meta<typeof ActionMenu>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Anchored: Story = {};
