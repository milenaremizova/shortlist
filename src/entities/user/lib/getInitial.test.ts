import { describe, expect, it } from 'vitest';

import { getInitial } from './getInitial';

describe('getInitial', () => {
  it('берет initial, если он задан', () => {
    expect(getInitial({ id: 'local-host', name: 'Игрок 1', initial: '1' })).toBe('1');
  });

  it('берет первую букву имени, если initial нет', () => {
    expect(getInitial({ id: 'local-host', name: 'мила', initial: '' })).toBe('М');
  });
});
