import type { ReactNode } from 'react';

import styles from './NumberedList.module.scss';

interface Props {
  items: ReactNode[];
  className?: string;
}

export function NumberedList({ items, className }: Props) {
  const classes = [styles.list, className].filter(Boolean).join(' ');

  return (
    <ol className={classes}>
      {items.map((items, index) => (
        <li key={index} className={styles.item}>
          {items}
        </li>
      ))}
    </ol>
  );
}
