// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Tag } from './Tag';

afterEach(cleanup);

describe('Card', () => {
  it('показывает содержимое', () => {
    render(<Tag>содержимое</Tag>);

    const text = screen.getByText('содержимое');

    expect(text).toBeTruthy();
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(<Tag className="extra">Текст</Tag>);

    const tag = container.firstElementChild;

    expect(tag?.className).toContain('extra');
  });
});
