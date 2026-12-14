// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TextField } from './TextField';

afterEach(cleanup);

describe('TextField', () => {
  it('связывает подпись с полем', () => {
    render(<TextField label="Название" />);

    const input = screen.getByLabelText('Название');

    expect(input.tagName).toBe('INPUT');
  });

  it('передаёт ввод в onChange', () => {
    const handleChange = vi.fn();
    render(<TextField label="Название" onChange={handleChange} />);

    fireEvent.change(screen.getByLabelText('Название'), { target: { value: 'Дюна' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('связывает подсказку с полем', () => {
    render(<TextField label="Название" hint="Минимум 3 варианта" />);

    const field = screen.getByRole('textbox', { description: 'Минимум 3 варианта' });

    expect(field).toBeTruthy();
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(<TextField label="Название" className="extra" />);

    const field = container.firstElementChild;

    expect(field?.className).toContain('extra');
  });
});
