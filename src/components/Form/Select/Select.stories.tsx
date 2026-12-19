import type { Meta, StoryObj } from '@storybook/react';

import { List } from 'components/Blocks/List/List';
import { Select, SelectProps } from './Select';

const meta = {
  title: 'Form/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Select>;

export default meta;

export const Playground: StoryObj<SelectProps> = {
  render: () => (
    <List
      style={{
        width: 240,
        background: 'var(--tgui--secondary_bg_color)',
      }}
    >
      <Select header="Select">
        <option>Hello</option>
        <option>Okay</option>
      </Select>
    </List>
  ),
};

export const InlineSetting: StoryObj<SelectProps> = {
  render: () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        width: 300,
      }}
    >
      <span>Profile visibility</span>
      <Select
        layout="inline"
        aria-label="Profile visibility"
        defaultValue="followers"
      >
        <option value="everyone">Everyone</option>
        <option value="followers">Followers</option>
        <option value="nobody">Nobody</option>
      </Select>
    </div>
  ),
};
