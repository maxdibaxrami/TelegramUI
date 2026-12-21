import type { Meta, StoryObj } from '@storybook/react';
import { WalletSummaryCard } from './WalletSummaryCard';

const meta = { title: 'Native/WalletSummaryCard', component: WalletSummaryCard } satisfies Meta<typeof WalletSummaryCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Connected: Story = {
  args: {
    title: 'TON wallet',
    status: 'Verified',
    address: 'kQAO5d0f0d7b6d75a996e29cb53063df2b9ba0a4bc26e4de',
    network: 'Testnet',
    detail: 'Receiving enabled',
    icon: '◇',
  },
};
export const Disconnected: Story = {
  args: { title: 'TON wallet', status: 'Unlinked', network: 'Testnet', detail: 'Connect your wallet to send or receive test TON.', icon: '◇' },
};
export const PersianRTL: Story = {
  args: { ...Connected.args, title: 'کیف پول تون', status: 'تأیید شده', network: 'شبکه آزمایشی', detail: 'دریافت فعال است', dir: 'rtl' },
};
