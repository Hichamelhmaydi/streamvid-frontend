import api from './api';
import { User, UserRequest } from '../types';

const BASE = '/api/users';

export const userService = {

  getAll: (): Promise<User[]> =>
    api.get(BASE).then((r) => r.data),

  getById: (id: number): Promise<User> =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  create: (data: UserRequest): Promise<User> =>
    api.post(BASE, data).then((r) => r.data),

  update: (id: number, data: UserRequest): Promise<User> =>
    api.put(`${BASE}/${id}`, data).then((r) => r.data),

  delete: (id: number): Promise<void> =>
    api.delete(`${BASE}/${id}`).then(() => undefined),
};
