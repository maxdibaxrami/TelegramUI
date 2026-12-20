import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchField, SearchFieldProps } from './SearchField';

const meta = {
  title: 'Native/SearchField',
  component: SearchField,
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;
const Example = (args: SearchFieldProps) => {
  const [value, setValue] = useState(args.value);
  return <SearchField {...args} value={value} onValueChange={setValue} />;
};
export const WithClear: Story = {
  args: {
    value: 'Design',
    label: 'Search',
    placeholder: 'Search posts',
    clearLabel: 'Clear search',
    onValueChange: () => {},
  },
  render: Example,
};
export const Persian: Story = {
  args: {
    dir: 'rtl',
    value: 'طراحی',
    label: 'جستجو',
    placeholder: 'جستجو',
    clearLabel: 'پاک کردن جستجو',
    onValueChange: () => {},
  },
  render: Example,
};
