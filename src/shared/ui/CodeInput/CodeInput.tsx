import type { ChangeEvent } from 'react';

import styles from './CodeInput.module.scss';

interface Props {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  label: string;
  onComplete?: (value: string) => void;
  invalid?: boolean;
  autoFocus?: boolean;
  className?: string;
}

export function CodeInput({
  value,
  onChange,
  length = 4,
  label,
  onComplete,
  invalid = false,
  autoFocus,
  className,
}: Props) {
  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const next = e.target.value.replace(/\D/g, '').slice(0, length);
    onChange(next);

    if (next.length === length) onComplete?.(next);
  }

  const classes = [styles.cells, className].filter(Boolean).join(' ');
  return (
    <label className={classes}>
      <span className={styles.visuallyHidden}>{label}</span>
      <input
        className={styles.input}
        value={value}
        onChange={handleChange}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        autoFocus={autoFocus}
        aria-invalid={invalid}
      />
      {digits.map((digit, i) => (
        <span
          key={i}
          className={[styles.cell, i === value.length && styles.cellActive]
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        >
          {digit}
        </span>
      ))}
    </label>
  );
}
