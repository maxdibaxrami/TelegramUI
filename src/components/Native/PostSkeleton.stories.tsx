import type { Meta, StoryObj } from '@storybook/react';
import { PostSkeleton } from './PostSkeleton';
const meta = {
  title: 'Native/PostSkeleton',
  component: PostSkeleton,
} satisfies Meta<typeof PostSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Loading: Story = { args: { 'aria-label': 'Loading posts' } };
