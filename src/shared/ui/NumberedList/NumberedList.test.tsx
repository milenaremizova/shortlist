// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { NumberedList } from './NumberedList';

afterEach(cleanup);

const ITEMS = ['Собрать варианты', 'Бросить кубики', 'Выбирать по очереди'];

describe('NumberedList', () => {
  it('показывает все пункты', () => {
    render(<NumberedList items={ITEMS} />);

    expect(screen.getByText('Собрать варианты')).toBeTruthy();
    expect(screen.getByText('Бросить кубики')).toBeTruthy();
    expect(screen.getByText('Выбирать по очереди')).toBeTruthy();
  });

  it('рисует столько пунктов, сколько передали', () => {
    render(<NumberedList items={ITEMS} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(ITEMS.length);
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(<NumberedList items={ITEMS} className="extra" />);

    const numberList = container.firstElementChild;

    expect(numberList?.className).toContain('extra');
  });
});
