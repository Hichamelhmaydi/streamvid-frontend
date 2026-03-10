import api from './api';
import { WatchlistItem } from '../types';

const BASE = '/api/watchlist';

export const watchlistService = {

  getByUser: (userId: number): Promise<WatchlistItem[]> =>
    api.get(`${BASE}/users/${userId}`).then((r) => r.data),

  add: (userId: number, videoId: number): Promise<WatchlistItem> =>
    api.post(`${BASE}/users/${userId}/videos/${videoId}`).then((r) => r.data),

  remove: (userId: number, videoId: number): Promise<void> =>
    api.delete(`${BASE}/users/${userId}/videos/${videoId}`).then(() => undefined),

  check: (userId: number, videoId: number): Promise<boolean> =>
    api
      .get(`${BASE}/users/${userId}/videos/${videoId}/check`)
      .then((r) => r.data.inWatchlist),
};
