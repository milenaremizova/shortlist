// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Spinner } from './Spinner';

afterEach(cleanup);

describe('Spinner', () => {
  it('объявляет загрузку с подписью по умолчанию', () => {
    render(<Spinner />);

    const spinner = screen.getByRole('status', { name: 'Загрузка' });

    expect(spinner).toBeTruthy();
  });

  it('использует переданную подпись', () => {
    render(<Spinner label="Ждем напарника" />);

    const spinner = screen.getByRole('status', { name: 'Ждем напарника' });

    expect(spinner).toBeTruthy();
  });

  it('добавляет внешний className к своему', () => {
    render(<Spinner className="extra" />);

    const spinner = screen.getByRole('status');

    expect(spinner.className).toContain('extra');
  });
});
