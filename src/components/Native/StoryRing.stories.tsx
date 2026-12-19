import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from 'components/Blocks/Avatar/Avatar';
import { StoryRing } from './StoryRing';

const meta = {
  title: 'Native/StoryRing',
  component: StoryRing,
  args: { children: <Avatar acronym="NM" size={48} />, state: 'unread' },
} satisfies Meta<typeof StoryRing>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Unread: Story = {};
export const Read: Story = { args: { state: 'read' } };
export const CloseFriend: Story = { args: { state: 'close-friend' } };
