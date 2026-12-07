// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { VersusLayout } from './VersusLayout';

afterEach(cleanup);

describe('VersusLayout', () => {
  it('показывает оба слота и разделитель', () => {
    render(
      <VersusLayout start={<span>Дюна</span>} separator="или" end={<span>Интерстеллар</span>} />,
    );

    expect(screen.getByText('Дюна')).toBeTruthy();
    expect(screen.getByText('или')).toBeTruthy();
    expect(screen.getByText('Интерстеллар')).toBeTruthy();
  });

  it('ставит разделитель между слотами', () => {
    const { container } = render(<VersusLayout start="А" separator="или" end="Б" />);

    const versus = container.firstElementChild;
    expect(versus?.textContent).toBe('АилиБ');
  });

  it('добавляет внешний className к своему', () => {
    const { container } = render(
      <VersusLayout start="Дюна" separator="или" end="Интерстеллар" className="extra" />,
    );

    const versus = container.firstElementChild;

    expect(versus?.className).toContain('extra');
  });
});
