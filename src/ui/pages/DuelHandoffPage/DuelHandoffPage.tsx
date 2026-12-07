import { useState } from 'react';

import type { Participant } from '@/domain/duel/participant';
import type { Item } from '@/domain/types';
import { Avatar } from '@/shared/ui/Avatar';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { ConfirmSheet } from '@/shared/ui/ConfirmSheet';
import { ScreenHeader } from '@/shared/ui/ScreenHeader';
import { Spinner } from '@/shared/ui/Spinner';
import { Tapochka } from '@/shared/ui/Tapochka';

import styles from './DuelHandoffPage.module.scss';

interface Props {
  next: Participant;
  turnNumber: number;
  pick?: Item;
  onReady?: () => void;
  onExit: () => void;
}

export function DuelHandoffPage({ next, turnNumber, pick, onReady, onExit }: Props) {
  const [confirmExit, setConfirmExit] = useState(false);

  return (
    <main className={styles.screen}>
      <ScreenHeader title={`Пара ${turnNumber}`} onClose={() => setConfirmExit(true)} />

      <h2 className={styles.heading}>
        Выбор
        <br />
        <span className={styles.accent}>принят</span>
      </h2>

      {pick ? (
        <Card className={styles.pick} tone="accent">
          <span className={styles.pickTitle}>{pick.title}</span>
          {pick.meta && <span className={styles.pickMeta}>{pick.meta}</span>}
        </Card>
      ) : (
        <div className={styles.hero}>
          <Tapochka size={150} />
        </div>
      )}

      <section className={styles.next}>
        <Avatar initial={next.initial} size="lg" />
        <p className={styles.lead}>
          {onReady ? (
            <>
              Передай телефон: ходит <strong>{next.name}</strong>.
              <br />
              Не подглядывайте друг к другу!
            </>
          ) : (
            <>
              Ждём выбор <strong>{next.name}</strong>…
            </>
          )}
        </p>
      </section>

      {onReady ? (
        <Button className={styles.submit} onClick={onReady}>
          Продолжить
        </Button>
      ) : (
        <Spinner className={styles.spinnerSlot} />
      )}

      {confirmExit && (
        <ConfirmSheet
          title="Выйти из пары?"
          text="Пройденные раунды не сохранятся."
          confirmLabel="Выйти"
          cancelLabel="Остаться"
          onConfirm={onExit}
          onCancel={() => setConfirmExit(false)}
        />
      )}
    </main>
  );
}
