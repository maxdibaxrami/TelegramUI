import type { Meta, StoryObj } from '@storybook/react';
import { TransferReceiptCard } from './TransferReceiptCard';

const meta = { title: 'Native/TransferReceiptCard', component: TransferReceiptCard } satisfies Meta<typeof TransferReceiptCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { label: 'Destination', value: <span dir="ltr">@alex</span> },
  { label: 'Network', value: 'Testnet' },
  { label: 'Network fee', value: 'Shown in your wallet' },
];
export const Review: Story = {
  args: { title: 'Review transfer', amount: '0.25 TON', status: 'Pending', rows, disclosure: 'Confirm the recipient and fee in your wallet. Transfers are irreversible.' },
};
export const Confirmed: Story = {
  args: { title: 'Transfer receipt', amount: '0.25 TON', status: 'Confirmed', statusTone: 'success', rows: [...rows.slice(0, 2), { label: 'Transaction', value: <span dir="ltr">4ca2…8ba1</span> }] },
};
export const Failed: Story = {
  args: { ...Review.args, title: 'Transfer receipt', status: 'Failed', statusTone: 'danger' },
};
