'use client';

import {
  KeyboardEvent,
  ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

import { Popper } from 'components/Overlays/Popper/Popper';
import { GlassSurface } from './GlassSurface';

export interface ActionMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface ActionMenuProps {
  label: string;
  trigger: ReactNode;
  items: ActionMenuItem[];
}

/** Anchored menu with focus management and native menu keyboard conventions. */
export const ActionMenu = ({ label, trigger, items }: ActionMenuProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const focusLast = useRef(false);

  const getItems = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)',
      ) ?? [],
    );

  const close = (restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!open) {
      return;
    }
    const elements = getItems();
    const first = focusLast.current ? elements.at(-1) : elements[0];
    (first ?? menuRef.current)?.focus();
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') {
        event.preventDefault();
      }
      close(true);
      return;
    }
    const elements = getItems();
    if (!elements.length) {
      return;
    }
    const active = elements.indexOf(
      document.activeElement as HTMLButtonElement,
    );
    let next: number;
    switch (event.key) {
      case 'ArrowDown':
        next = (active + 1) % elements.length;
        break;
      case 'ArrowUp':
        next = (active <= 0 ? elements.length : active) - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = elements.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    elements[next]?.focus();
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={styles.iconControl}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          focusLast.current = false;
          setOpen(!open);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            focusLast.current = event.key === 'ArrowUp';
            setOpen(true);
          }
        }}
      >
        {trigger}
      </button>
      {open && (
        <Popper
          targetRef={triggerRef}
          placement="bottom-end"
          withArrow={false}
          className={styles.menuPopper}
        >
          <div
            role="menu"
            aria-label={label}
            id={menuId}
            tabIndex={-1}
            ref={menuRef}
            onKeyDown={onMenuKeyDown}
            className={styles.menuPosition}
          >
            <GlassSurface shape="menu" className={styles.menu}>
              {items.map((item) => (
                <button
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  key={item.id}
                  disabled={item.disabled}
                  className={classNames(
                    styles.menuItem,
                    item.destructive && styles.destructive,
                  )}
                  onClick={() => {
                    close(true);
                    item.onSelect();
                  }}
                >
                  {item.icon && (
                    <span aria-hidden="true" className={styles.menuIcon}>
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </button>
              ))}
            </GlassSurface>
          </div>
        </Popper>
      )}
    </>
  );
};
