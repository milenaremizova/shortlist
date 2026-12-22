import { describe, expect, it } from 'vitest';

import { CATEGORIES } from '@/entities/category';

import type { MovieDto } from './movieDto';
import { toItem } from './toItem';

const dto: MovieDto = {
  id: '1',
  title: 'Дюна',
  genre: null,
  description: null,
  year: null,
  posterUrl: null,
  durationMin: null,
};

describe('toItem', () => {
  it('ставит категорию, которая есть в справочнике', () => {
    const film = toItem(dto);
    const cats = CATEGORIES.map((x) => x.id);
    expect(cats).toContain(film.category);
  });
});
