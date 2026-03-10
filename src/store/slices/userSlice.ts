import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { User, UserRequest } from '../../types';
import { userService } from '../../services/userService';
import toast from 'react-hot-toast';

interface UserState {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

const storedUser = localStorage.getItem('currentUser');

const initialState: UserState = {
  users: [],
  currentUser: storedUser ? JSON.parse(storedUser) : null,
  loading: false,
  error: null,
};

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
  return await userService.getAll();
});

export const fetchUserById = createAsyncThunk('users/fetchById', async (id: number) => {
  return await userService.getById(id);
});

export const createUser = createAsyncThunk('users/create', async (data: UserRequest) => {
  const user = await userService.create(data);
  toast.success('Compte créé avec succès !');
  return user;
});

export const updateUser = createAsyncThunk(
  'users/update',
  async ({ id, data }: { id: number; data: UserRequest }) => {
    const user = await userService.update(id, data);
    toast.success('Profil mis à jour');
    return user;
  }
);

export const deleteUser = createAsyncThunk('users/delete', async (id: number) => {
  await userService.delete(id);
  toast.success('Compte supprimé');
  return id;
});

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setCurrentUser(state, action) {
      state.currentUser = action.payload;
      if (action.payload) {
        localStorage.setItem('currentUser', JSON.stringify(action.payload));
      } else {
        localStorage.removeItem('currentUser');
      }
    },
    logout(state) {
      state.currentUser = null;
      localStorage.removeItem('currentUser');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message || ''; })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.currentUser = action.payload;
        localStorage.setItem('currentUser', JSON.stringify(action.payload));
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
        state.currentUser = action.payload;
        localStorage.setItem('currentUser', JSON.stringify(action.payload));
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.users.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.users[idx] = action.payload;
        if (state.currentUser?.id === action.payload.id) {
          state.currentUser = action.payload;
          localStorage.setItem('currentUser', JSON.stringify(action.payload));
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
        if (state.currentUser?.id === action.payload) {
          state.currentUser = null;
          localStorage.removeItem('currentUser');
        }
      });
  },
});

export const { setCurrentUser, logout } = userSlice.actions;
export default userSlice.reducer;
