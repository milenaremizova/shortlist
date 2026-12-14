import type { ReactNode } from 'react';

import styles from './ListRow.module.scss';

interface Props {
  title: ReactNode;
  overline?: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  truncate?: boolean;
  className?: string;
}

export function ListRow({
  title,
  overline,
  subtitle,
  leading,
  trailing,
  truncate = true,
  className,
}: Props) {
  const classes = [styles.row, truncate ? styles.truncate : undefined, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.text}>
        {overline && <span className={styles.overline}>{overline}</span>}
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
    </span>
  );
}
