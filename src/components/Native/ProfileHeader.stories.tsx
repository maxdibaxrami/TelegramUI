import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from 'components/Blocks/Avatar/Avatar';
import { Button } from 'components/Blocks/Button/Button';
import { ProfileHeader } from './ProfileHeader';

const meta = {
  title: 'Native/ProfileHeader',
  component: ProfileHeader,
  args: {
    title: 'Nika Moradi',
    avatar: (
      <Avatar
        size={96}
        acronym="NM"
        style={{ width: '100%', height: '100%' }}
      />
    ),
    status: '@nikamoradi',
  },
} satisfies Meta<typeof ProfileHeader>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Profile: Story = {};
export const WithActions: Story = {
  args: { actions: <Button mode="bezeled">Edit profile</Button> },
};
