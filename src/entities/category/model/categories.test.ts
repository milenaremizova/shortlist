import { describe, expect, it } from 'vitest';

import { CATEGORIES, getCategory } from './categories';
import type { CategoryId } from './types';

describe('categories', () => {
  it('id не повторяются', () => {
    const ids = CATEGORIES.map((x) => x.id);
    const uniqueIds = new Set(ids);

    expect(uniqueIds.size).toBe(ids.length);
  });

  it('категория film доступна', () => {

    const getCat = getCategory('film');
    expect(getCat.available).toBeTruthy();
  });

  it('бросает ошибку на неизвестный id', () => {
    const unknownId = 'custom' as CategoryId;

    expect(() => getCategory(unknownId)).toThrow();

  });
});
