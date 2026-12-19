import type { Meta, StoryObj } from '@storybook/react';
import { GiftTile } from './GiftTile';

const meta = {
  title: 'Native/GiftTile',
  component: GiftTile,
  args: {
    title: 'Bloom',
    rarity: 'uncommon',
    rarityLabel: 'Uncommon',
    artwork: (
      <span style={{ fontSize: 44 }} aria-hidden="true">
        ✿
      </span>
    ),
    detail: '100 Stars',
    style: { width: 144 },
  },
} satisfies Meta<typeof GiftTile>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Uncommon: Story = {};
export const Legendary: Story = {
  args: {
    title: 'Golden Star',
    rarity: 'legendary',
    rarityLabel: 'Legendary',
    detail: '1,000 Stars',
    artwork: (
      <span style={{ fontSize: 44 }} aria-hidden="true">
        ★
      </span>
    ),
  },
};
