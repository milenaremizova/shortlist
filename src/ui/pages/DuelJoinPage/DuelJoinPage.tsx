import { useState } from 'react';

import { Button } from '@/shared/ui/Button';
import { CodeInput } from '@/shared/ui/CodeInput/CodeInput';
import { ScreenHeader } from '@/shared/ui/ScreenHeader';
import { Tapochka } from '@/shared/ui/Tapochka';

import styles from './DuelJoinPage.module.scss';

export const CODE_LENGTH = 4;

interface Props {
  onJoin: (code: string) => void;
  onBack: () => void;
  error?: string;
}

export function DuelJoinPage({ onJoin, onBack, error }: Props) {
  const [code, setCode] = useState('');

  return (
    <main className={styles.screen}>
      <ScreenHeader title="Пара тапочек" onBack={onBack} />

      <h2 className={styles.heading}>
        Введи{' '}
        <span className={styles.pair} aria-hidden="true">
          <Tapochka size={34} />
          <Tapochka size={34} palette="white" mirrored />
        </span>
        <br />
        <span className={styles.accent}>код</span>
      </h2>
      <p className={styles.lead}>
        Напарник видит {CODE_LENGTH} цифры у себя на экране «Выбор на двоих».
      </p>

      <CodeInput
        label="Код комнаты"
        value={code}
        onChange={setCode}
        length={CODE_LENGTH}
        invalid={Boolean(error)}
        autoFocus
      />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <Button
        className={styles.submit}
        disabled={code.length < CODE_LENGTH}
        onClick={() => onJoin(code)}
      >
        Присоединиться
      </Button>
    </main>
  );
}
