import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StarAmountChip } from './StarAmountChip';

const meta = {
  title: 'Native/StarAmountChip',
  component: StarAmountChip,
} satisfies Meta<typeof StarAmountChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    amount: '25',
    unit: 'XTR',
    selected: false,
  },
};

export const Selected: Story = {
  args: {
    amount: '100',
    unit: 'XTR',
    selected: true,
  },
};

export const InteractiveGroup: Story = {
  args: {
    amount: '25',
  },
  render: () => {
    const [selected, setSelected] = useState(25);
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {[10, 25, 50, 100, 500].map((value) => (
          <StarAmountChip
            key={value}
            amount={value}
            selected={selected === value}
            onClick={() => setSelected(value)}
          />
        ))}
      </div>
    );
  },
};

