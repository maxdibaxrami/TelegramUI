import type { Meta, StoryObj } from '@storybook/react';

import { ExclusivePostPreview } from './ExclusivePostPreview';
import { Button } from '../Blocks/Button/Button';

const meta = { title: 'Native/ExclusivePostPreview', component: ExclusivePostPreview } satisfies Meta<typeof ExclusivePostPreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Locked: Story = { args: { title: 'Subscriber post', detail: '20 Dec · @alex', icon: '🔒', action: <Button stretched mode="bezeled">View membership</Button> } };
export const PersianRTL: Story = { args: { dir: 'rtl', title: 'پست ویژه مشترکان', detail: '۲۰ دسامبر', icon: '🔒' } };
