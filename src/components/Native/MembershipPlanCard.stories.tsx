import type { Meta, StoryObj } from '@storybook/react';

import { MembershipPlanCard } from './MembershipPlanCard';
import { Button } from '../Blocks/Button/Button';

const meta = { title: 'Native/MembershipPlanCard', component: MembershipPlanCard } satisfies Meta<typeof MembershipPlanCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Offer: Story = {
  args: { title: 'Studio membership', description: 'Access subscriber posts. Renew manually.', price: '★ 150 XTR', term: '30 days', action: <Button stretched>Subscribe</Button> },
};
export const Active: Story = {
  args: { ...Offer.args, status: 'Active', term: 'Until 20 Jan', action: <Button stretched mode="bezeled">Manage membership</Button> },
};
export const PersianRTL: Story = {
  args: { title: 'عضویت سازنده', description: 'دسترسی به پست‌های ویژه', price: '۱۵۰ ستاره', term: '۳۰ روز', status: 'فعال', dir: 'rtl' },
};
