import type { PlayerId } from '@/domain/duel/dice';
import type { DuelResult } from '@/domain/duel/DuelSession';
import type { Participants } from '@/domain/duel/participant';
import { plural } from '@/shared/lib';
import { Avatar } from '@/shared/ui/Avatar';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { ScreenHeader } from '@/shared/ui/ScreenHeader';
import { Tag } from '@/shared/ui/Tag';
import { Tapochka } from '@/shared/ui/Tapochka';
import { VersusLayout } from '@/shared/ui/VersusLayout';
import { ListRow } from '@/shared/ui/ListRow';
import { getInitial } from '@/entities/user';

import styles from './DuelResultPage.module.scss';

interface Props {
  result: DuelResult;
  participants: Participants;
  turnsTaken: number;
  onRestart: () => void;
  onExit: () => void;
  onAddToEvening?: () => void;
}

const ORDER: PlayerId[] = ['host', 'guest'];

export function DuelResultPage({
  result,
  participants,
  turnsTaken,
  onRestart,
  onExit,
  onAddToEvening,
}: Props) {
  const isMatch = result.kind === 'match';

  return (
    <main className={styles.screen}>
      <ScreenHeader title="Пара тапочек" onClose={onExit} />

      <h2 className={[styles.heading, isMatch ? styles.match : styles.miss].join(' ')}>
        {isMatch ? 'Совпали!' : 'Мимо!'}
      </h2>
      <p className={styles.lead}>
        {isMatch
          ? `Вы оба выбрали одно и то же — за ${turnsTaken} ${plural(turnsTaken, ['ход', 'хода', 'ходов'])}:`
          : 'Пары кончились, а общего не нашлось. Вот ваши фавориты:'}
      </p>

      <div aria-hidden="true">
        <VersusLayout
          className={styles.slippers}
          direction="row"
          start={<Tapochka size={110} />}
          separator={<span className={styles.between}>{isMatch ? '♥' : '?'}</span>}
          end={<Tapochka size={110} palette="white" mirrored />}
        />
      </div>

      {result.kind === 'match' ? (
        <Card className={styles.winner}>
          {result.item.tag && (
            <Tag tone="accent" className={styles.tag}>
              {result.item.tag}
            </Tag>
          )}
          <span className={styles.winnerTitle}>{result.item.title}</span>
          {result.item.meta && <span className={styles.meta}>{result.item.meta}</span>}
        </Card>
      ) : (
        <ul className={styles.favorites}>
          {ORDER.map((id) => (
            <li key={id} className={styles.favorite}>
              <ListRow
                leading={
                  <Avatar
                    initial={getInitial(participants[id])}
                    tone={id === 'host' ? 'accent' : 'warm'}
                    size="sm"
                  />
                }
                overline={`Фаворит · ${participants[id].name}`}
                title={result.favorites[id].title}
                truncate={false}
              />
            </li>
          ))}
        </ul>
      )}

      {!isMatch && <p className={styles.hint}>Сыграйте ещё раз — пары перемешаются заново.</p>}

      <div className={styles.actions}>
        {isMatch ? (
          <>
            <Button onClick={onAddToEvening} disabled={!onAddToEvening}>
              + Добавить в вечер{!onAddToEvening && ' · скоро'}
            </Button>
            <Button variant="secondary" onClick={onRestart}>
              Ещё раз вдвоём
            </Button>
          </>
        ) : (
          <>
            <Button onClick={onRestart}>↻ Ещё круг вдвоём</Button>
            <Button variant="secondary" onClick={onExit}>
              Выйти
            </Button>
          </>
        )}
      </div>
    </main>
  );
}
