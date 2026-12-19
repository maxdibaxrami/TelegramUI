import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';
import { ReactionPill } from './ReactionPill';

const meta = {
  title: 'Native/ReactionPill',
  component: ReactionPill,
  args: {
    emoji: '♥',
    count: 24,
    label: 'Heart reaction, 24 reactions',
    onClick: fn(),
  },
} satisfies Meta<typeof ReactionPill>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true } };
