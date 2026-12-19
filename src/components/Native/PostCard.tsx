import { HTMLAttributes, ReactNode } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface PostCardProps extends HTMLAttributes<HTMLElement> {
  avatar: ReactNode;
  author: ReactNode;
  metadata?: ReactNode;
  menu?: ReactNode;
  media?: ReactNode;
  context?: ReactNode;
  actions?: ReactNode;
}

/** An independent content surface with slots for author, text, media and actions. */
export const PostCard = ({
  avatar,
  author,
  metadata,
  menu,
  media,
  context,
  actions,
  children,
  className,
  ...props
}: PostCardProps) => (
  <article {...props} className={classNames(styles.postCard, className)}>
    {context && <div className={styles.postContext}>{context}</div>}
    <header className={styles.postHeader}>
      <div className={styles.postAvatar}>{avatar}</div>
      <div className={styles.postIdentity}>
        <div className={styles.postAuthor}>{author}</div>
        {metadata && <div className={styles.postMetadata}>{metadata}</div>}
      </div>
      {menu && <div className={styles.postMenu}>{menu}</div>}
    </header>
    {children && <div className={styles.postBody}>{children}</div>}
    {media}
    {actions && <footer className={styles.postActions}>{actions}</footer>}
  </article>
);
