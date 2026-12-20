import type { Meta, StoryObj } from '@storybook/react';
import { StarSummaryCard } from './StarSummaryCard';

const meta = {
  title: 'Native/StarSummaryCard',
  component: StarSummaryCard,
} satisfies Meta<typeof StarSummaryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreatorAttribution: Story = {
  args: {
    title: 'Confirmed support',
    subtitle: '4 supporters · 0 XTR payable',
    amount: '175',
    unit: 'XTR',
    status: 'Payouts disabled',
    disclosure:
      'Gross attributed Stars are not a withdrawable Stars balance. Creator payouts remain disabled.',
  },
};

export const PersianRTL: Story = {
  args: {
    title: 'حمایت‌های تأییدشده',
    subtitle: '۴ حامی · بدون تسویه فعال',
    amount: '۱۷۵',
    unit: 'ستاره',
    status: 'غیرقابل برداشت',
    disclosure:
      'مجموع ستاره‌های تأییدشده به معنای موجودی قابل برداشت نیست.',
  },
};

