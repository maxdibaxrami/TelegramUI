import type { Meta, StoryObj } from '@storybook/react';
import { Button } from 'components/Blocks/Button/Button';
import { NavigationHeader } from './NavigationHeader';

const meta = {
  title: 'Native/NavigationHeader',
  component: NavigationHeader,
  args: { title: 'Profile' },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(90vw, 400px)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NavigationHeader>;

export default meta;
type Story = StoryObj<typeof meta>;
export const WithActions: Story = {
  args: {
    leading: (
      <Button size="s" mode="plain">
        Back
      </Button>
    ),
    trailing: (
      <Button size="s" mode="plain">
        Edit
      </Button>
    ),
  },
};
export const LongTitle: Story = {
  args: { title: 'Account and privacy preferences' },
};
