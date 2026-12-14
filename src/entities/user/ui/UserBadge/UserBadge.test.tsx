// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import type { User } from '../../model/types';
import { UserBadge } from './UserBadge';

afterEach(cleanup);

const MILA: User = { id: 'u_1', name: 'Мила' };

describe('UserBadge', () => {
  it('показывает имя и статус', () => {
    render(<UserBadge user={MILA} status="выбирает" />);

    expect(screen.getByText('Мила')).toBeTruthy();
    expect(screen.getByText('выбирает')).toBeTruthy();
  });

  it('без initial рисует в аватаре первую букву имени', () => {
    render(<UserBadge user={MILA} />);

    expect(screen.getByText('М')).toBeTruthy();
  });

  it('берёт initial, если он задан', () => {
    render(<UserBadge user={{ id: 'local-host', name: 'Игрок 1', initial: '1' }} />);

    expect(screen.getByText('1')).toBeTruthy();
  });

  it('не рисует статус, если его не передали', () => {
    render(<UserBadge user={MILA} />);

    expect(screen.queryByText('выбирает')).toBe(null);
  });
});
