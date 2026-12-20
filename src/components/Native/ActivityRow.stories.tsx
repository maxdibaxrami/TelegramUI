import type { Meta, StoryObj } from '@storybook/react';
import { ActivityRow } from './ActivityRow';
const meta = {
  title: 'Native/ActivityRow',
  component: ActivityRow,
} satisfies Meta<typeof ActivityRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Unread: Story = {
  args: {
    children: 'A new follower',
    subtitle: 'Activity',
    timestamp: '2m',
    unread: true,
    'aria-label': 'Unread activity, a new follower',
  },
};
export const Read: Story = {
  args: { children: 'A post was liked', subtitle: 'Activity', timestamp: '1h' },
};
