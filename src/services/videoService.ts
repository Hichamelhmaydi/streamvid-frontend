import api from './api';
import { Video, VideoRequest, VideoCategory, VideoType } from '../types';

const BASE = '/api/videos';

export const videoService = {

  getAll: (): Promise<Video[]> =>
    api.get(BASE).then((r) => r.data),

  getById: (id: number): Promise<Video> =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  create: (data: VideoRequest): Promise<Video> =>
    api.post(BASE, data).then((r) => r.data),

  update: (id: number, data: VideoRequest): Promise<Video> =>
    api.put(`${BASE}/${id}`, data).then((r) => r.data),

  delete: (id: number): Promise<void> =>
    api.delete(`${BASE}/${id}`).then(() => undefined),

  getByType: (type: VideoType): Promise<Video[]> =>
    api.get(`${BASE}/type/${type}`).then((r) => r.data),

  getByCategory: (category: VideoCategory): Promise<Video[]> =>
    api.get(`${BASE}/category/${category}`).then((r) => r.data),

  searchByTitle: (title: string): Promise<Video[]> =>
    api.get(`${BASE}/search`, { params: { title } }).then((r) => r.data),

  filterByTypeAndCategory: (type: VideoType, category: VideoCategory): Promise<Video[]> =>
    api.get(`${BASE}/filter`, { params: { type, category } }).then((r) => r.data),
};
