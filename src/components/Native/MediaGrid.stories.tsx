import type { Meta, StoryObj } from '@storybook/react';
import { MediaGrid } from './MediaGrid';

const meta = { title: 'Native/MediaGrid', component: MediaGrid } satisfies Meta<
  typeof MediaGrid
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Attachments: Story = {
  args: {
    children: [1, 2, 3].map((n) => (
      <button
        key={n}
        type="button"
        aria-label={`Open attachment ${n}`}
        style={{ minHeight: 120, color: 'var(--tg-native-resolved-text)' }}
      >
        Attachment {n}
      </button>
    )),
  },
};
