// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CodeInput } from './CodeInput';

afterEach(cleanup);

describe('CodeInput', () => {
  it('оставляет только цифры и не больше length', () => {
    const handleChange = vi.fn();
    render(<CodeInput label="Код" value="" onChange={handleChange} length={4} />);

    fireEvent.change(screen.getByRole('textbox', { name: 'Код'}), { target: { value: '1a2b345'}});;

    expect(handleChange).toHaveBeenCalledWith('1234');
  });

  it('вызывает onComplete, когда введена последняя цифра', () => {
    const handleComplete = vi.fn();
    render(
      <CodeInput
        label="Код"
        value="123"
        length={4}
        onChange={vi.fn()}
        onComplete={handleComplete}
      />,
    );

    fireEvent.change(screen.getByRole('textbox', { name: 'Код' }), { target: { value: '1234' } })
    expect(handleComplete).toHaveBeenCalledWith('1234');
  });

  it('показывает введённые цифры в клетках', () => {
    render(<CodeInput label="Код" value="12" onChange={vi.fn()} />);

    expect(screen.getByText('1')).toBeTruthy();
    expect(screen.getByText('2')).toBeTruthy();
  });
});
