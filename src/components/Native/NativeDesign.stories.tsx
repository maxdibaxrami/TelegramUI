import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Icon24ChevronLeft } from 'icons/24/chevron_left';
import { Icon28Chat } from 'icons/28/chat';
import { Icon28Devices } from 'icons/28/devices';
import { Icon28Stats } from 'icons/28/stats';
import {
  AppRoot,
  Avatar,
  Button,
  Card,
  Cell,
  Modal,
  Section,
  Skeleton,
  Switch,
  Tabbar,
} from 'components';
import { ActionMenu } from './ActionMenu';
import { GlassSurface } from './GlassSurface';
import { GiftTile } from './GiftTile';
import { ProfileHeader } from './ProfileHeader';
import { StoryProgress } from './StoryProgress';
import { NavigationHeader } from './NavigationHeader';
import { ReactionPill } from './ReactionPill';
import { StoryRing } from './StoryRing';
import styles from './NativeDesign.module.css';

const meta = {
  title: 'Design system/Native foundations',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ProfileExample() {
  const [notifications, setNotifications] = useState(true);
  const [menuResult, setMenuResult] = useState('');
  return (
    <div className={styles.page}>
      <NavigationHeader
        title="Profile"
        leading={
          <GlassSurface shape="pill">
            <button
              className={styles.iconButton}
              type="button"
              aria-label="Back"
            >
              <Icon24ChevronLeft />
            </button>
          </GlassSurface>
        }
        trailing={
          <GlassSurface shape="pill">
            <ActionMenu
              label="Profile actions"
              trigger={<span aria-hidden="true">•••</span>}
              items={[
                {
                  id: 'copy',
                  label: 'Copy profile link',
                  onSelect: () => setMenuResult('Profile link selected'),
                },
                {
                  id: 'share',
                  label: 'Share profile',
                  onSelect: () => setMenuResult('Share selected'),
                },
                {
                  id: 'remove',
                  label: 'Remove from list',
                  destructive: true,
                  onSelect: () => setMenuResult('Remove selected'),
                },
              ]}
            />
          </GlassSurface>
        }
      />
      <ProfileHeader
        title="Nika Moradi"
        avatar={
          <Avatar
            size={96}
            acronym="NM"
            style={{ width: '100%', height: '100%' }}
          />
        }
        status="@nikamoradi"
      />
      <Section header="Preferences" footer="Your choices apply to this device.">
        <Cell
          multiline
          after={
            <Switch
              aria-label="Notifications"
              checked={notifications}
              onChange={(event) =>
                setNotifications(event.currentTarget.checked)
              }
            />
          }
        >
          Notifications
        </Cell>
        <Cell
          subtitle="Follow device appearance"
          after={<span className={styles.muted}>System</span>}
        >
          Appearance
        </Cell>
        <Cell subtitle="English · فارسی">Language</Cell>
      </Section>
      <Section header="Account">
        <Cell
          subtitle="This device"
          after={<span className={styles.success}>Active</span>}
        >
          Sessions
        </Cell>
        <Cell>
          <span className={styles.destructive}>Sign out</span>
        </Cell>
      </Section>
      <span role="status">{menuResult}</span>
      <div className={styles.spacer} />
      <Tabbar Component="nav" aria-label="Preview navigation">
        <Tabbar.Item selected={false} text="Home">
          <Icon28Chat />
        </Tabbar.Item>
        <Tabbar.Item selected text="Profile">
          <Icon28Devices />
        </Tabbar.Item>
        <Tabbar.Item selected={false} text="Settings">
          <Icon28Stats />
        </Tabbar.Item>
      </Tabbar>
    </div>
  );
}

export const ProfileAndSettings: Story = { render: () => <ProfileExample /> };

function MenuExample() {
  const [result, setResult] = useState('');
  return (
    <div className={styles.page}>
      <NavigationHeader
        title="Actions"
        trailing={
          <GlassSurface shape="pill">
            <ActionMenu
              label="More actions"
              trigger={<span aria-hidden="true">•••</span>}
              items={[
                {
                  id: 'save',
                  label: 'Save',
                  onSelect: () => setResult('Saved'),
                },
                {
                  id: 'disabled',
                  label: 'Unavailable',
                  disabled: true,
                  onSelect: () => {},
                },
                {
                  id: 'share',
                  label: 'Share',
                  onSelect: () => setResult('Shared'),
                },
                {
                  id: 'remove',
                  label: 'Remove',
                  destructive: true,
                  onSelect: () => setResult('Removed'),
                },
              ]}
            />
          </GlassSurface>
        }
      />
      <div role="status">{result}</div>
    </div>
  );
}
export const AnchoredMenu: Story = { render: () => <MenuExample /> };

function SocialExample() {
  const [reacted, setReacted] = useState(false);
  return (
    <div className={styles.page}>
      <NavigationHeader title="Discover" />
      <div className={styles.rings} aria-label="Story preview">
        {(['unread', 'close-friend', 'read'] as const).map((state, index) => (
          <div className={styles.story} key={state}>
            <StoryRing state={state} aria-label={state}>
              <Avatar size={48} acronym={['NM', 'AR', 'LS'][index]} />
            </StoryRing>
            <span>{['Nika', 'Arman', 'Laleh'][index]}</span>
          </div>
        ))}
      </div>
      <Card className={styles.post}>
        <div className={styles.author}>
          <Avatar size={40} acronym="AR" />
          <div>
            <strong>Arman Rahimi</strong>
            <div className={styles.muted}>@arman · 2h</div>
          </div>
        </div>
        <p>
          Taking a quiet walk after the rain. The city feels a little different
          today.
        </p>
        <div
          className={styles.media}
          aria-label="Abstract landscape illustration"
          role="img"
        >
          <span />
        </div>
        <div className={styles.reactions}>
          <ReactionPill
            label={
              reacted
                ? 'Remove heart reaction, 25 reactions'
                : 'Add heart reaction, 24 reactions'
            }
            emoji="♥"
            count={reacted ? 25 : 24}
            selected={reacted}
            onClick={() => setReacted(!reacted)}
          />
          <ReactionPill
            label="Sparkle reaction, 8 reactions"
            emoji="✦"
            count={8}
            disabled
          />
        </div>
      </Card>
      <Card className={styles.post}>
        <Skeleton visible>
          <div className={styles.loading} />
        </Skeleton>
        <Skeleton visible>
          <div className={styles.loading} />
        </Skeleton>
      </Card>
    </div>
  );
}
export const SocialPresentation: Story = { render: () => <SocialExample /> };

export const StarsAndGifts: Story = {
  render: () => (
    <div className={styles.page}>
      <NavigationHeader title="Collection preview" />
      <Card className={styles.balance}>
        <span className={styles.star} aria-hidden="true">
          ★
        </span>
        <strong>1,250 Stars</strong>
        <span className={styles.muted}>Sample balance</span>
      </Card>
      <div className={styles.gifts}>
        {(['Uncommon', 'Rare', 'Epic', 'Legendary'] as const).map(
          (rarity, index) => (
            <GiftTile
              key={rarity}
              title={['Bloom', 'Crystal', 'Comet', 'Golden Star'][index]}
              rarity={
                rarity.toLowerCase() as
                  'uncommon' | 'rare' | 'epic' | 'legendary'
              }
              rarityLabel={rarity}
              artwork={
                <span className={styles.giftSymbol} aria-hidden="true">
                  {['✿', '◆', '✦', '★'][index]}
                </span>
              }
              detail={`${[100, 250, 500, 1000][index]} Stars`}
            />
          )
        )}
      </div>
      <Button stretched disabled>
        Purchase unavailable
      </Button>
    </div>
  ),
};

export const SheetPresentation: Story = {
  render: () => (
    <div className={styles.page}>
      <NavigationHeader title="Sheet preview" />
      <Modal
        aria-label="Display options"
        trigger={<Button stretched>Display options</Button>}
        header={<Modal.Header>Display options</Modal.Header>}
      >
        <div className={styles.sheetBody}>
          <h2>Display options</h2>
          <Section>
            <Cell>Light</Cell>
            <Cell>Dark</Cell>
            <Cell>Follow Telegram</Cell>
          </Section>
          <Modal.Close>
            <Button stretched>Done</Button>
          </Modal.Close>
        </div>
      </Modal>
    </div>
  ),
};

export const CustomTheme: Story = {
  render: () => (
    <AppRoot themeMode="telegram" className={styles.custom}>
      <div className={styles.page}>
        <NavigationHeader title="Custom theme preview" />
        <Section header="Theme colors">
          <Cell subtitle="Host-supplied foreground and background">
            Custom appearance
          </Cell>
          <Cell after={<Switch aria-label="Example switch" defaultChecked />}>
            Notifications
          </Cell>
        </Section>
        <Button stretched>Primary action</Button>
        <GlassSurface className={styles.materialSample}>
          Custom glass surface
        </GlassSurface>
      </div>
    </AppRoot>
  ),
};

export const MediaViewer: Story = {
  render: () => (
    <div className={styles.viewer} aria-label="Story media preview">
      <StoryProgress label="Story 2 of 3" segments={[1, 0.6, 0]} current={1} />
      <div className={styles.viewerHeader}>
        <Avatar size={40} acronym="NM" />
        <strong>Nika Moradi</strong>
      </div>
      <div
        className={styles.viewerArt}
        role="img"
        aria-label="Abstract landscape illustration"
      >
        <span />
      </div>
      <p>After the rain</p>
    </div>
  ),
};
