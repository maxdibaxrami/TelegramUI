import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface GiftTileProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title'
> {
  title: string;
  rarity: 'uncommon' | 'rare' | 'epic' | 'legendary';
  rarityLabel: string;
  artwork: ReactNode;
  detail?: ReactNode;
}

/** Presentational collectible display with a labeled rarity. */
export const GiftTile = ({
  title,
  rarity,
  rarityLabel,
  artwork,
  detail,
  className,
  ...props
}: GiftTileProps) => (
  <article
    {...props}
    className={classNames(styles.giftTile, styles[rarity], className)}
  >
    <div className={styles.giftArtwork}>{artwork}</div>
    <strong>{title}</strong>
    <span className={styles.giftMeta}>{rarityLabel}</span>
    {detail && <span className={styles.giftMeta}>{detail}</span>}
  </article>
);
