import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { WatchHistoryItem, WatchHistoryRequest, WatchStatistics } from '../../types';
import { historyService } from '../../services/historyService';
import toast from 'react-hot-toast';

interface HistoryState {
  items: WatchHistoryItem[];
  statistics: WatchStatistics | null;
  loading: boolean;
}

const initialState: HistoryState = { items: [], statistics: null, loading: false };

export const fetchHistory = createAsyncThunk('history/fetch', async (userId: number) => {
  return await historyService.getByUser(userId);
});

export const recordWatch = createAsyncThunk(
  'history/record',
  async ({ userId, data }: { userId: number; data: WatchHistoryRequest }) => {
    return await historyService.record(userId, data);
  }
);

export const fetchStatistics = createAsyncThunk('history/stats', async (userId: number) => {
  return await historyService.getStatistics(userId);
});

export const clearHistory = createAsyncThunk('history/clear', async (userId: number) => {
  await historyService.clearHistory(userId);
  toast.success('Historique effacé');
});

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.pending, (state) => { state.loading = true; })
      .addCase(fetchHistory.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(recordWatch.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.videoId === action.payload.videoId);
        if (idx !== -1) state.items[idx] = action.payload;
        else state.items.unshift(action.payload);
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => { state.statistics = action.payload; })
      .addCase(clearHistory.fulfilled, (state) => { state.items = []; state.statistics = null; });
  },
});

export default historySlice.reducer;
