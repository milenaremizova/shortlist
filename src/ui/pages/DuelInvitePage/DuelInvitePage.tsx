import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { ScreenHeader } from '@/shared/ui/ScreenHeader';
import { Tapochka } from '@/shared/ui/Tapochka';
import { NumberedList } from '@/shared/ui/NumberedList';

import styles from './DuelInvitePage.module.scss';

interface Props {
  roomCode: string | null;
  onPlayHere: () => void;
  onInvite: () => void;
  onJoin: () => void;
  onBack: () => void;
}

const CATEGORIES = [
  { id: 'film', label: 'Фильм', available: true },
  { id: 'food', label: 'Еда', available: false },
  { id: 'drink', label: 'Напитки', available: false },
];

export function DuelInvitePage({ roomCode, onPlayHere, onInvite, onJoin, onBack }: Props) {
  const online = roomCode !== null;

  return (
    <main className={styles.screen}>
      <ScreenHeader title="Пара тапочек" onBack={onBack} />

      <h2 className={styles.heading}>
        Выбор{' '}
        <span className={styles.pair} aria-hidden="true">
          <Tapochka size={76} />
          <Tapochka size={76} palette="white" mirrored />
        </span>
        <br />
        <span className={styles.accent}>на двоих</span>
      </h2>
      <p className={styles.lead}>
        Ходите по очереди вслепую: каждый видит выбор напарника рядом с новым вариантом. Выбрали
        одно и то же — совпали, выбор сделан.
      </p>

      <section className={styles.section}>
        <div className={styles.chips}>
          {CATEGORIES.map((category) => (
            <span
              key={category.id}
              className={[styles.chip, category.available && styles.chipActive]
                .filter(Boolean)
                .join(' ')}
              aria-disabled={!category.available}
            >
              {category.label}
              {!category.available && <span className={styles.soon}>скоро</span>}
            </span>
          ))}
        </div>
      </section>

      {online && (
        <Card className={styles.code}>
          <span className={styles.codeLabel}>Код комнаты</span>
          <span className={styles.codeValue}>{roomCode}</span>
          <span className={styles.codeHint}>Напарник вводит код в «Пара тапочек» на главной</span>
        </Card>
      )}
      {!online && (
        <Card className={styles.code} shape="square">
          <span className={styles.codeLabel}>Как играть?</span>
          <NumberedList
            className={styles.steps}
            items={[
              'Соберите варианты: 3 и больше',
              'Кубики разыгрывают первый ход',
              'Выбирайте по очереди и передавайте телефон',
              'Выбрали одно и то же — ура, мэтч!',
            ]}
          />
        </Card>
      )}

      <div className={styles.actions}>
        {!online && <Button onClick={onPlayHere}>Играть на одном телефоне</Button>}
        <Button variant={online ? 'primary' : 'secondary'} onClick={onInvite} disabled={!online}>
          Позвать напарника{!online && ' · скоро'}
        </Button>
        <Button variant="secondary" onClick={onJoin} disabled={!online}>
          Ввести код напарника{!online && ' · скоро'}
        </Button>
      </div>
    </main>
  );
}
