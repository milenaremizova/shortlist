// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Card } from './Card';

afterEach(cleanup);

describe('Card', () => {
  it('показывает содержимое', () => {
    render(<Card>Мэтч: Дюна</Card>);

    const text = screen.getByText('Мэтч: Дюна');

    expect(text).toBeTruthy();
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(<Card className="extra">Текст</Card>);

    const card = container.firstElementChild;

    expect(card?.className).toContain('extra');
  });
});
