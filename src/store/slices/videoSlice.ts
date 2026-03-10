import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Video, VideoRequest, VideoFilters, VideoType, VideoCategory } from '../../types';
import { videoService } from '../../services/videoService';
import toast from 'react-hot-toast';

interface VideoState {
  videos: Video[];
  selectedVideo: Video | null;
  loading: boolean;
  error: string | null;
  filters: VideoFilters;
}

const initialState: VideoState = {
  videos: [],
  selectedVideo: null,
  loading: false,
  error: null,
  filters: {},
};

export const fetchVideos = createAsyncThunk('videos/fetchAll', async () => {
  return await videoService.getAll();
});

export const fetchVideoById = createAsyncThunk('videos/fetchById', async (id: number) => {
  return await videoService.getById(id);
});

export const createVideo = createAsyncThunk('videos/create', async (data: VideoRequest) => {
  const video = await videoService.create(data);
  toast.success('Vidéo créée avec succès');
  return video;
});

export const updateVideo = createAsyncThunk(
  'videos/update',
  async ({ id, data }: { id: number; data: VideoRequest }) => {
    const video = await videoService.update(id, data);
    toast.success('Vidéo mise à jour');
    return video;
  }
);

export const deleteVideo = createAsyncThunk('videos/delete', async (id: number) => {
  await videoService.delete(id);
  toast.success('Vidéo supprimée');
  return id;
});

export const searchVideos = createAsyncThunk('videos/search', async (title: string) => {
  return await videoService.searchByTitle(title);
});

export const filterVideos = createAsyncThunk(
  'videos/filter',
  async ({ type, category }: { type?: VideoType; category?: VideoCategory }) => {
    if (type && category) return await videoService.filterByTypeAndCategory(type, category);
    if (type) return await videoService.getByType(type);
    if (category) return await videoService.getByCategory(category);
    return await videoService.getAll();
  }
);

const videoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<VideoFilters>) {
      state.filters = action.payload;
    },
    clearFilters(state) {
      state.filters = {};
    },
    setSelectedVideo(state, action: PayloadAction<Video | null>) {
      state.selectedVideo = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVideos.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchVideos.fulfilled, (state, action) => { state.loading = false; state.videos = action.payload; })
      .addCase(fetchVideos.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Erreur'; })

      .addCase(fetchVideoById.fulfilled, (state, action) => { state.selectedVideo = action.payload; })

      .addCase(createVideo.fulfilled, (state, action) => { state.videos.push(action.payload); })

      .addCase(updateVideo.fulfilled, (state, action) => {
        const idx = state.videos.findIndex((v) => v.id === action.payload.id);
        if (idx !== -1) state.videos[idx] = action.payload;
        if (state.selectedVideo?.id === action.payload.id) state.selectedVideo = action.payload;
      })

      .addCase(deleteVideo.fulfilled, (state, action) => {
        state.videos = state.videos.filter((v) => v.id !== action.payload);
      })

      .addCase(searchVideos.fulfilled, (state, action) => { state.videos = action.payload; })
      .addCase(filterVideos.fulfilled, (state, action) => { state.videos = action.payload; });
  },
});

export const { setFilters, clearFilters, setSelectedVideo } = videoSlice.actions;
export default videoSlice.reducer;
