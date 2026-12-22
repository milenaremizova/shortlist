import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { HistoryEntry, HistoryRepository } from './types';

export type HistoryStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface HistoryState {
  items: HistoryEntry[];
  status: HistoryStatus;
}

const initialState: HistoryState = {
  items: [],
  status: 'idle',
};

interface ThunkExtra {
  history: HistoryRepository;
}

export const fetchHistory = createAsyncThunk<HistoryEntry[], void, { extra: ThunkExtra }>(
  'history/fetch',
  async (_, { extra }) => {
    return extra.history.list();
  },
);

export const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'ready';
      })
      .addCase(fetchHistory.rejected, (state) => {
        state.status = 'error';
      });
  },
});

export const historyReducer = historySlice.reducer;
