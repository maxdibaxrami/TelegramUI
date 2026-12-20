import {
  Children,
  cloneElement,
  CSSProperties,
  HTMLAttributes,
  isValidElement,
  KeyboardEvent,
  ReactElement,
} from 'react';
import styles from './SegmentedControl.module.css';

import { classNames } from 'helpers/classNames';
import { usePlatform } from 'hooks/usePlatform';

import {
  SegmentedControlItem,
  SegmentedControlItemProps,
} from './components/SegmentedControlItem/SegmentedControlItem';

export interface SegmentedControlProps extends HTMLAttributes<HTMLDivElement> {
  /** Children should be SegmentedControl.Item components to render within the control. */
  children: ReactElement<SegmentedControlItemProps>[];
}

/**
 * The SegmentedControl component renders a set of options as a segmented control, commonly used for toggling between views or filtering content.
 * It is designed to adapt its appearance based on the platform, offering a native look and feel.
 * This component supports interactivity through selection, visually indicating the currently active option.
 */
export const SegmentedControl = ({
  className,
  children,
  onKeyDown,
  ...restProps
}: SegmentedControlProps) => {
  const platform = usePlatform();

  const childrenAsArray = Children.toArray(
    children,
  ) as ReactElement<SegmentedControlItemProps>[];
  const checkedIndex = childrenAsArray.findIndex((option) => {
    return isValidElement(option) && option.props.selected;
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (
      event.defaultPrevented ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    ) {
      return;
    }
    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not(:disabled)',
      ),
    );
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0 || !tabs.length) {
      return;
    }
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const delta = event.key === 'ArrowRight' ? (rtl ? -1 : 1) : rtl ? 1 : -1;
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (index + delta + tabs.length) % tabs.length;
    event.preventDefault();
    tabs[next]?.focus();
    tabs[next]?.click();
  };

  return (
    <div
      role="tablist"
      className={classNames(
        styles.wrapper,
        platform === 'ios' && styles['wrapper--ios'],
        className,
      )}
      {...restProps}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.body}>
        {checkedIndex > -1 && (
          <div
            aria-hidden
            className={styles.slider}
            style={
              {
                width: `${100 / childrenAsArray.length}%`,
                '--segment-offset': `${100 * checkedIndex}%`,
              } as CSSProperties
            }
          />
        )}
        {childrenAsArray.map((item, index) =>
          cloneElement(item, {
            tabIndex:
              item.props.tabIndex ??
              (index === Math.max(checkedIndex, 0) ? 0 : -1),
          }),
        )}
      </div>
    </div>
  );
};

SegmentedControl.Item = SegmentedControlItem;
