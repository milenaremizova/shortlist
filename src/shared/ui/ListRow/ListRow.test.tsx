// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { ListRow } from './ListRow';

afterEach(cleanup);

describe('ListRow', () => {
  it('показывает заголовок и подзаголовок', () => {
    render(<ListRow title="Дюна" subtitle="2021" />);

    expect(screen.getByText('Дюна')).toBeTruthy();
    expect(screen.getByText('2021')).toBeTruthy();
  });

  it('не рисует подзаголовок, если его не передали', () => {
    render(<ListRow title="Дюна" />);

    expect(screen.queryByText('2021')).toBeNull();
  });

  it('показывает слоты слева и справа', () => {
    render(<ListRow title="Дюна" leading={<span>слева</span>} trailing={<span>справа</span>} />);

    expect(screen.getByText('слева')).toBeTruthy();
    expect(screen.getByText('справа')).toBeTruthy();
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(<ListRow title="Дюна" className='extra'/>);

    const listRow = container.firstElementChild;

    expect(listRow?.className).toContain('extra');
  });
});
