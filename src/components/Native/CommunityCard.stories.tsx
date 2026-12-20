import type { Meta, StoryObj } from '@storybook/react';
import { CommunityCard } from './CommunityCard';
import { Button } from 'components/Blocks/Button/Button';
const meta = {
  title: 'Native/CommunityCard',
  component: CommunityCard,
} satisfies Meta<typeof CommunityCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Public: Story = {
  args: {
    title: 'City Photography',
    description: 'Walks and photo stories',
    metadata: '248 members',
    avatar: '📷',
    action: <Button size="s">Join</Button>,
  },
};
export const Private: Story = {
  args: {
    title: 'Design circle',
    metadata: 'Private community',
    avatar: '✦',
    action: (
      <Button size="s" mode="outline">
        Request
      </Button>
    ),
  },
};
