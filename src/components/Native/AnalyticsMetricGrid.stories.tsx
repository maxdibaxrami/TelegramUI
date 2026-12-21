import type { Meta, StoryObj } from '@storybook/react';

import { AnalyticsMetricGrid } from './AnalyticsMetricGrid';

const meta = { title: 'Native/AnalyticsMetricGrid', component: AnalyticsMetricGrid } satisfies Meta<typeof AnalyticsMetricGrid>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Overview: Story = {
  args: { metrics: [{ label: 'Impressions', value: '2,408' }, { label: 'Reach', value: '1,211' }, { label: 'Engagements', value: '183' }, { label: 'New followers', value: '36' }] },
};
export const PrivateCohort: Story = {
  args: { metrics: [{ label: 'Reach', value: '—', detail: 'Too few viewers' }, { label: 'Engagements', value: '0' }] },
};
export const PersianRTL: Story = { args: { dir: 'rtl', metrics: [{ label: 'بازدیدها', value: '۲٬۴۰۸' }, { label: 'تعامل‌ها', value: '۱۸۳' }] } };
