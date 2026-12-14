import type { DiceRoll, PlayerId } from '@/domain/duel/dice';
import type { Participants } from '@/domain/duel/participant';
import { getInitial } from '@/entities/user';
import { Avatar } from '@/shared/ui/Avatar';
import { Button } from '@/shared/ui/Button';
import { PixelDie } from '@/shared/ui/PixelDie';
import { ScreenHeader } from '@/shared/ui/ScreenHeader';
import { Tag } from '@/shared/ui/Tag';

import styles from './DicePage.module.scss';

interface Props {
  roll: DiceRoll;
  participants: Participants;
  subject: string;
  onStart: () => void;
  onExit: () => void;
}

const ORDER: PlayerId[] = ['host', 'guest'];

export function DicePage({ roll, participants, subject, onStart, onExit }: Props) {
  return (
    <main className={styles.screen}>
      <ScreenHeader title="Пара тапочек" onClose={onExit} />

      <h2 className={styles.heading}>
        Кто
        <br />
        <span className={styles.accent}>первый?</span>
      </h2>
      <p className={styles.lead}>Бросили кубики за вас — у кого больше, тот и начинает.</p>

      <div className={styles.players}>
        {ORDER.map((id) => {
          const first = id === roll.starter;
          return (
            <div key={id} className={styles.player}>
              <PixelDie
                value={roll[id]}
                palette={id === 'host' ? 'white' : 'lavender'}
                size={88}
                className={styles.die}
              />

              <Avatar initial={getInitial(participants[id])} tone={first ? 'accent' : 'muted'} />
              <span className={styles.name}>{participants[id].name}</span>
              <Tag tone={first ? 'accent' : 'glass'}>{first ? 'Ходит первым' : 'Ходит вторым'}</Tag>
            </div>
          );
        })}
      </div>

      <p className={styles.subject}>
        <span className={styles.subjectLabel}>Что выбираем?</span>
        {subject}
      </p>

      <Button className={styles.submit} onClick={onStart}>
        Продолжить
      </Button>
    </main>
  );
}
