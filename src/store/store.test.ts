import { describe, expect, it } from 'vitest';

import type { Dependencies } from '@/app/providers/dependencies';

import { createStore } from './index';
import { createAppAsyncThunk } from './hooks';

const fakeDeps = {} as Dependencies;

describe('store', () => {
  it('создаётся', () => {
    const store = createStore(fakeDeps);

    expect(store.getState()).toEqual({});
  });

  it('передаёт зависимости в thunk через extra', async () => {
    const store = createStore(fakeDeps);
    const ping = createAppAsyncThunk('test/ping', (_, { extra }) => extra);

    const result = await store.dispatch(ping()).unwrap();
    expect(result).toBe(fakeDeps);
  });
});
