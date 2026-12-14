import type { ReactNode } from 'react';
import styles from './Tag.module.scss';

interface Props {
  children: ReactNode;
  tone?: 'soft' | 'accent' | 'glass';
  className?: string;
}

export function Tag({ children, tone = 'soft', className }: Props) {
  const classes = [styles.tag, styles[tone], className].filter(Boolean).join(' ');
  return (
    <span className={classes}>
      {children}
    </span>
  );
}
