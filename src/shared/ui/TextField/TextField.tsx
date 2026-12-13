import { useId, type ComponentProps, type ReactNode } from 'react';

import styles from './TextField.module.scss';

interface Props extends ComponentProps<'input'> {
  label: string;
  icon?: ReactNode;
  hint?: ReactNode;
  error?: string;
}

export function TextField({ label, icon, hint, error, id, className, ...rest }: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const noteId = useId();
  const note = error ?? hint;
  const classes = [styles.field, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <span className={styles.inputWrap}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <input
          {...rest}
          id={inputId}
          className={styles.input}
          aria-describedby={note ? noteId : undefined}
          aria-invalid={Boolean(error)}
        />
      </span>
      {error ? (
        <p id={noteId} role="alert" className={styles.error}>
          {error}
        </p>
      ) : (
        hint && (
          <p id={noteId} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
