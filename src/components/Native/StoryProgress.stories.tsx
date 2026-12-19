import type { Meta, StoryObj } from '@storybook/react';
import { StoryProgress } from './StoryProgress';

const meta = {
  title: 'Native/StoryProgress',
  component: StoryProgress,
  args: { segments: [1, 0.6, 0], current: 1, label: 'Story 2 of 3' },
  decorators: [
    (Story) => (
      <div
        style={{ width: 'min(90vw, 320px)', background: '#000', padding: 16 }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StoryProgress>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Segmented: Story = {};
export const Complete: Story = {
  args: { segments: [1, 1, 1], current: 2, label: 'Story 3 of 3' },
};
