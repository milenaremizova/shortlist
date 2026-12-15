// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Option } from '../../model/types';

import { OptionRow } from './OptionRow';

afterEach(cleanup);

const OPTION: Option = { id:'1', title:'заголовок', category:'film', meta:'меточка', imageUrl:'https://example.com/poster.jpg' };

describe('OptionRow', () => {
  it('показывает название', () => {
    render(<OptionRow option={OPTION}/>);

    expect(screen.getByText('заголовок')).toBeTruthy();
  });

  it('по умолчанию не показывает мету и постер', () => {
    const {container} = render(<OptionRow option={OPTION}/>);

    expect(screen.queryByText('меточка')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
  });

  it('с detailed показывает мету и постер', () => {
    const {container} = render(<OptionRow option={OPTION} detailed={true}/>);

    expect(screen.queryByText('меточка')).toBeTruthy();
    expect(container.querySelector('img')).toBeTruthy();
  });

  it('вызывает колбэк слота action', () => {
    const onRemove = vi.fn();
    render(<OptionRow option={OPTION} action={<button onClick={onRemove} type='button'>удалить</button>} />);

    fireEvent.click(screen.getByRole('button', { name: 'удалить' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
