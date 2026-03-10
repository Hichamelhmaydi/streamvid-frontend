import api from './api';
import { WatchHistoryItem, WatchHistoryRequest, WatchStatistics } from '../types';

const BASE = '/api/history';

export const historyService = {

  getByUser: (userId: number): Promise<WatchHistoryItem[]> =>
    api.get(`${BASE}/users/${userId}`).then((r) => r.data),

  record: (userId: number, data: WatchHistoryRequest): Promise<WatchHistoryItem> =>
    api.post(`${BASE}/users/${userId}`, data).then((r) => r.data),

  getStatistics: (userId: number): Promise<WatchStatistics> =>
    api.get(`${BASE}/users/${userId}/statistics`).then((r) => r.data),

  clearHistory: (userId: number): Promise<void> =>
    api.delete(`${BASE}/users/${userId}`).then(() => undefined),
};
