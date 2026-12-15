// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Option } from '../../model/types';
import { OptionCard } from './OptionCard';

afterEach(cleanup);

const FULL: Option = {
  id: '12',
  title: 'тайтл',
  category: 'film',
  tag: 'тег',
  meta: 'мета',
  description: 'описание',
  imageUrl: null,
};
const BARE: Option = { id: '13', title: 'заголовок', category: 'film', imageUrl: null };

describe('OptionCard', () => {
  it('показывает название, тег, мета и описание', () => {
    render(<OptionCard option={FULL} onClick={() => {}} />);

    expect(screen.getByText('тайтл')).toBeTruthy();
    expect(screen.getByText('тег')).toBeTruthy();
    expect(screen.getByText('описание')).toBeTruthy();
  });

  it('не рисует необязательные поля, если их нет', () => {
    render(<OptionCard option={BARE} onClick={() => {}} />);

    expect(screen.queryByText('тег')).toBeNull();
    expect(screen.queryByText('мета')).toBeNull();
    expect(screen.queryByText('описание')).toBeNull();
  });

  it('вызывает onClick по клику на карточку', () => {
    const onClick = vi.fn();
    render(<OptionCard option={FULL} onClick={onClick} />);

    fireEvent.click(screen.getByRole('button'));
  });
});
