import type { ReactNode } from 'react';
import styles from './VersusLayout.module.scss';

interface Props {
  start: ReactNode;
  separator: ReactNode;
  end: ReactNode;
  direction?: 'row' | 'column';
  gap?: 'sm' | 'lg';
  className?: string;
}

export function VersusLayout({
  start,
  separator,
  end,
  direction = 'row',
  gap = 'sm',
  className,
}: Props) {
  const classes = [styles.versus, styles[direction], styles[gap], className].filter(Boolean).join(' ');
  return(
    <div className={classes}>
      {start}
      <span className={styles.separator}>{separator}</span>
      {end}
    </div>
  )
}
