import type { Meta, StoryObj } from '@storybook/react';
import { SharePreview } from './SharePreview';
const meta = {
  title: 'Native/SharePreview',
  component: SharePreview,
} satisfies Meta<typeof SharePreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Destination: Story = {
  args: {
    title: 'Share post',
    description: 'Open this post in the app',
    icon: '↗',
  },
};
export const Invitation: Story = {
  args: {
    title: 'Invite a friend',
    description: 'https://t.me/example?startapp=invite',
    icon: '＋',
  },
};
