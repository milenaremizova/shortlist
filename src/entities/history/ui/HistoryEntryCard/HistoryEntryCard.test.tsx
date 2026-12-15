// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { makeItem } from '@/domain/testing';

import type { HistoryEntry } from '../../model/types';
import { HistoryEntryCard } from './HistoryEntryCard';

afterEach(cleanup);

const RATING: HistoryEntry = {
  id: '1',
  mode: 'rating',
  title: 'заголовок',
  createdAt: '2026-11-22T18:00:00',
  items: [makeItem('Дюна'), makeItem('Барби')],
};
const DUEL_MATCH: HistoryEntry = {
  id: '2',
  mode: 'duel',
  title: 'заголовок',
  createdAt: '2026-11-22T18:00:00',
  items: [makeItem('Человек-паук')],
};

describe('HistoryEntryCard', () => {
  it('показывает заголовок записи, подпись режима и итог', () => {
    render(<HistoryEntryCard entry={RATING} />);

    expect(screen.getByText(RATING.title)).toBeTruthy();
    expect(screen.getByText('Свой рейтинг', { exact: false })).toBeTruthy();
    expect(screen.getByText('Топ: Дюна', { exact: false })).toBeTruthy();
  });

  it('перечисляет варианты внутри записи', () => {
    render(<HistoryEntryCard entry={RATING} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(RATING.items.length);
  });

it('у дуэли показывает подпись вместо номеров мест', () => {
    render(<HistoryEntryCard entry={DUEL_MATCH} />);

    expect(screen.getByText('Выбрали вдвоём')).toBeTruthy();
  });

  it('рисует слот actions и вызывает его колбэк', () => {
    const onDelete = vi.fn();
    render(
      <HistoryEntryCard
        entry={RATING}
        actions={
          <button type="button" onClick={onDelete}>
            удалить
          </button>
        }
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'удалить' }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('без actions кнопок нет', () => {
    render(<HistoryEntryCard entry={RATING} />);

    expect(screen.queryByRole('button')).toBeNull();
  });
});
