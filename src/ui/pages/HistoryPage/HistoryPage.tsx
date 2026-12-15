import { Link } from 'react-router';

import { useHistory } from '@/app/hooks/useHistory';
import { groupByMonth, HistoryEntryCard } from '@/entities/history';
import { Tapochka } from '@/shared/ui/Tapochka';
import { BottomNav } from '@/ui/components/BottomNav/BottomNav';

import { DeleteEntryButton } from './DeleteEntryButton';
import styles from './HistoryPage.module.scss';


export function HistoryPage() {
  const { entries, status, removeEntry } = useHistory();

  return (
    <main className={styles.screen}>
      <h1 className={styles.title}>История</h1>

      {status === 'loading' && <p className={styles.note}>Загружаю…</p>}

      {status === 'error' && (
        <p className={styles.note}>Не получилось загрузить историю. Попробуй обновить страницу.</p>
      )}

      {status === 'ready' && entries.length === 0 && (
        <div className={styles.empty}>
          <Tapochka palette="butter" size={140} />
          <p>Здесь появится всё, что ты выберешь и сохранишь.</p>
          <Link to="/rating/new" className={styles.emptyLink}>
            Собрать первый рейтинг
          </Link>
        </div>
      )}

      {status === 'ready' &&
        groupByMonth(entries).map((group) => (
          <section key={group.key} className={styles.month}>
            <h2 className={styles.monthTitle}>{group.label}</h2>
            <ul className={styles.list}>
              {group.entries.map((entry) => (
                <li key={entry.id}>
                  <HistoryEntryCard
                    entry={entry}
                    actions={<DeleteEntryButton onDelete={() => removeEntry(entry.id)} />}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      <BottomNav />
    </main >
  );
}
