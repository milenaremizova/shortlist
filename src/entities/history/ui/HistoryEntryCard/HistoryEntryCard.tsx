import type { ReactNode } from 'react';

import { ListRow } from '@/shared/ui/ListRow';
import { Separator } from '@/shared/ui/Separator';

import { dayParts, itemLabels, MODE_LABEL, summary } from '../../lib/formatHistory';
import type { HistoryEntry } from '../../model/types';
import styles from './HistoryEntryCard.module.scss';

interface Props {
  entry: HistoryEntry;
  actions?: ReactNode;
  className?: string;
}

export function HistoryEntryCard({ entry, actions, className }: Props) {
  const date = dayParts(entry.createdAt);
  const labels = itemLabels(entry);
  const List = labels ? 'ul' : 'ol';
  return (
    <details className={[styles.entry, className].filter(Boolean).join(' ')}>
      <summary className={styles.summary}>
        <ListRow
          leading={
            <span className={styles.date}>
              <span className={styles.day}>{date.day}</span>
              <span className={styles.dayMonth}>{date.month}</span>
            </span>
          }
          title={entry.title}
          subtitle={
            <>
              {MODE_LABEL[entry.mode]}
              <Separator />
              {summary(entry)}
            </>
          }
          trailing={<span className={styles.chevron} aria-hidden="true" />}
        />
      </summary>

      <List className={[styles.places, labels && styles.labeled].filter(Boolean).join(' ')}>
        {entry.items.map((item, index) => (
          <li key={item.id} className={styles.place}>
            {labels && <span className={styles.placeLabel}>{labels[index]}</span>}
            <span className={styles.placeTitle}>{item.title}</span>
            {item.meta && <span className={styles.placeMeta}>{item.meta}</span>}
          </li>
        ))}
      </List>
      {actions && <div className={styles.actions}>{actions}</div>}
    </details>
  );
}
