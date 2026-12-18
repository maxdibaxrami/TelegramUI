import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta = {
  title: 'Blocks/StatusBadge',
  component: StatusBadge,
  args: { children: 'Active', tone: 'success' },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <StatusBadge>Pending</StatusBadge>
      <StatusBadge tone="accent">Current</StatusBadge>
      <StatusBadge tone="success">Active</StatusBadge>
      <StatusBadge tone="warning">Review</StatusBadge>
      <StatusBadge tone="danger">Revoked</StatusBadge>
    </div>
  ),
};
export const Persian: Story = {
  args: { children: 'فعال' },
  globals: { direction: 'rtl' },
};
