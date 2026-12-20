'use client';

import { InputHTMLAttributes, ReactNode, useRef } from 'react';
import styles from './Native.module.css';

import { classNames } from 'helpers/classNames';

export interface SearchFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'onChange'
> {
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  clearLabel: string;
  leading?: ReactNode;
  clearIcon?: ReactNode;
}

/** A controlled native search field with a focus-preserving clear action. */
export const SearchField = ({
  value,
  onValueChange,
  label,
  clearLabel,
  leading,
  clearIcon = '×',
  className,
  disabled,
  ...props
}: SearchFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className={classNames(styles.searchField, className)}>
      {leading && (
        <span className={styles.searchLeading} aria-hidden="true">
          {leading}
        </span>
      )}
      <input
        {...props}
        ref={inputRef}
        className={styles.searchInput}
        type="search"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
      {value && (
        <button
          className={styles.searchClear}
          type="button"
          aria-label={clearLabel}
          disabled={disabled}
          onClick={() => {
            onValueChange('');
            inputRef.current?.focus();
          }}
        >
          {clearIcon}
        </button>
      )}
    </div>
  );
};
