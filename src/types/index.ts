// ─── VIDEO TYPES ────────────────────────────────────────────────
export type VideoType = 'FILM' | 'SERIE';

export type VideoCategory =
  | 'ACTION'
  | 'COMEDIE'
  | 'DRAME'
  | 'SCIENCE_FICTION'
  | 'THRILLER'
  | 'HORREUR';

export interface Video {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  trailerUrl: string;
  duration: number;
  releaseYear: number;
  type: VideoType;
  category: VideoCategory;
  rating: number;
  director: string;
  cast: string;
}

export interface VideoRequest {
  title: string;
  description: string;
  thumbnailUrl?: string;
  trailerUrl?: string;
  duration?: number;
  releaseYear?: number;
  type: VideoType;
  category: VideoCategory;
  rating?: number;
  director?: string;
  cast?: string;
}

// ─── USER TYPES ─────────────────────────────────────────────────
export interface User {
  id: number;
  username: string;
  email: string;
}

export interface UserRequest {
  username: string;
  email: string;
  password: string;
}

// ─── WATCHLIST TYPES ────────────────────────────────────────────
export interface WatchlistItem {
  id: number;
  userId: number;
  videoId: number;
  addedAt: string;
  videoDetails: Video | null;
}

// ─── HISTORY TYPES ──────────────────────────────────────────────
export interface WatchHistoryItem {
  id: number;
  userId: number;
  videoId: number;
  watchedAt: string;
  progressTime: number;
  completed: boolean;
  videoDetails: Video | null;
}

export interface WatchHistoryRequest {
  videoId: number;
  progressTime: number;
  completed: boolean;
}

export interface WatchStatistics {
  userId: number;
  totalVideosWatched: number;
  completedVideos: number;
  inProgressVideos: number;
  totalWatchTimeSeconds: number;
  watchCountByStatus: Record<string, number>;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface VideoFilters {
  type?: VideoType;
  category?: VideoCategory;
  search?: string;
}
