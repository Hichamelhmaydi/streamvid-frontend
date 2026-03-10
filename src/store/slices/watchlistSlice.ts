import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { WatchlistItem } from '../../types';
import { watchlistService } from '../../services/watchlistService';
import toast from 'react-hot-toast';

interface WatchlistState {
  items: WatchlistItem[];
  loading: boolean;
}

const initialState: WatchlistState = { items: [], loading: false };

export const fetchWatchlist = createAsyncThunk('watchlist/fetch', async (userId: number) => {
  return await watchlistService.getByUser(userId);
});

export const addToWatchlist = createAsyncThunk(
  'watchlist/add',
  async ({ userId, videoId }: { userId: number; videoId: number }) => {
    const item = await watchlistService.add(userId, videoId);
    toast.success('Ajouté à la watchlist');
    return item;
  }
);

export const removeFromWatchlist = createAsyncThunk(
  'watchlist/remove',
  async ({ userId, videoId }: { userId: number; videoId: number }) => {
    await watchlistService.remove(userId, videoId);
    toast.success('Retiré de la watchlist');
    return videoId;
  }
);

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchlist.pending, (state) => { state.loading = true; })
      .addCase(fetchWatchlist.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(addToWatchlist.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(removeFromWatchlist.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.videoId !== action.payload);
      });
  },
});

export default watchlistSlice.reducer;
