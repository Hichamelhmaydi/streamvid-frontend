import { configureStore } from '@reduxjs/toolkit';
import videoReducer from './slices/videoSlice';
import userReducer from './slices/userSlice';
import watchlistReducer from './slices/watchlistSlice';
import historyReducer from './slices/historySlice';

export const store = configureStore({
  reducer: {
    videos: videoReducer,
    users: userReducer,
    watchlist: watchlistReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
