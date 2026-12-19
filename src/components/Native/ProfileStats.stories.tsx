import type { Meta, StoryObj } from '@storybook/react';
import { ProfileStats } from './ProfileStats';

const meta = {
  title: 'Native/ProfileStats',
  component: ProfileStats,
} satisfies Meta<typeof ProfileStats>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LinkedMetrics: Story = {
  render: () => (
    <ProfileStats aria-label="Profile statistics">
      <ProfileStats.Item
        Component="a"
        href="#followers"
        value="248"
        label="Followers"
      />
      <ProfileStats.Item
        Component="a"
        href="#following"
        value="36"
        label="Following"
      />
    </ProfileStats>
  ),
};

export const ProfileMetricsRTL: Story = {
  render: () => (
    <ProfileStats dir="rtl" aria-label="آمار پروفایل">
      <ProfileStats.Item value="۲۴۸" label="دنبال‌کنندگان" />
      <ProfileStats.Item value="۳۶" label="دنبال‌شده‌ها" />
    </ProfileStats>
  ),
};
