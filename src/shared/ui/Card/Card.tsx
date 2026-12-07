import type { ReactNode } from 'react';

import styles from './Card.module.scss';

interface Props {
  children: ReactNode;
  tone?: 'surface' | 'accent';
  padding?: 'regular' | 'compact';
  shape?: 'rounded' | 'square';
  className?: string;
}

export function Card({
  children,
  tone = 'surface',
  padding = 'regular',
  shape = 'rounded',
  className,
}: Props) {
  const classes = [styles.card, styles[tone], styles[padding], styles[shape], className]
    .filter(Boolean)
    .join(' ');
  return <div className={classes}>{children}</div>;
}
