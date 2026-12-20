import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PollCard } from './PollCard';
const meta = { title: 'Native/PollCard', component: PollCard } satisfies Meta<
  typeof PollCard
>;
export default meta;
type Story = StoryObj<typeof meta>;
const choices = [
  { id: '0', label: 'Photo walks' },
  { id: '1', label: 'Design meetups' },
  { id: '2', label: 'Book club' },
];
export const Interactive: Story = {
  args: {
    question: 'What should we organize next?',
    choices,
    footer: 'Choose one option',
  },
  render: (args) => {
    const [selected, setSelected] = useState('');
    return (
      <PollCard
        {...args}
        choices={choices.map((c) => ({ ...c, selected: c.id === selected }))}
        onChoice={setSelected}
      />
    );
  },
};
export const Results: Story = {
  args: {
    question: 'What should we organize next?',
    choices: [
      { ...choices[0], percentage: 60, resultLabel: '60%', selected: true },
      { ...choices[1], percentage: 30, resultLabel: '30%' },
      { ...choices[2], percentage: 10, resultLabel: '10%' },
    ],
    closed: true,
    footer: '20 votes · Closed',
  },
};
export const Persian: Story = {
  args: {
    question: 'کدام فعالیت را ترجیح می‌دهید؟',
    choices: [
      { id: 'a', label: 'طراحی', percentage: 75, resultLabel: '۷۵٪' },
      { id: 'b', label: 'عکاسی', percentage: 25, resultLabel: '۲۵٪' },
    ],
    closed: true,
    footer: '۴ رأی',
  },
};
