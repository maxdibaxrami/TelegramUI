import type { Meta, StoryObj } from '@storybook/react';
import { PostCard } from './PostCard';
import { ReactionPill } from './ReactionPill';
import { Avatar } from '../Blocks/Avatar/Avatar';

const meta = { title: 'Native/PostCard', component: PostCard } satisfies Meta<
  typeof PostCard
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const TextPost: Story = {
  args: {
    avatar: <Avatar size={48} acronym="AM" />,
    author: 'Amir Mehr',
    metadata: '@amir · 12:48',
    children:
      'A new chapter for small communities. What are you working on this weekend?',
    actions: (
      <>
        <ReactionPill emoji="♡" count={24} label="Like" />
        <ReactionPill emoji="↩" count={6} label="Replies" />
      </>
    ),
  },
};
export const ThreadRTL: Story = {
  args: {
    dir: 'rtl',
    avatar: <Avatar size={48} acronym="س" />,
    author: 'سارا',
    metadata: '@sara · ۱۲:۴۸',
    context: 'بخش ۲ از ۳',
    children: 'امروز درباره ساختن یک جامعه کوچک و صمیمی می‌نویسم.',
    actions: <ReactionPill emoji="♡" count={12} label="پسندیدن" selected />,
  },
};
