import type { Meta, StoryObj } from '@storybook/react';
import { ComposerPanel } from './ComposerPanel';
import { Textarea } from '../Form/Textarea/Textarea';
import { Button } from '../Blocks/Button/Button';

const meta = {
  title: 'Native/ComposerPanel',
  component: ComposerPanel,
} satisfies Meta<typeof ComposerPanel>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Composer: Story = {
  args: {
    leading: 'New post',
    controls: (
      <Button size="s" mode="plain">
        Public
      </Button>
    ),
    children: (
      <Textarea
        aria-label="Post text"
        placeholder="What would you like to share?"
      />
    ),
    footer: (
      <>
        <Button size="s" mode="plain">
          Add image
        </Button>
        <Button size="s">Publish</Button>
      </>
    ),
  },
};
