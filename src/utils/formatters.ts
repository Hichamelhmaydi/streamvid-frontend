export const formatDuration = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}min`;
  return `${h}h${m > 0 ? m + 'min' : ''}`;
};

export const formatWatchTime = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h === 0) return `${m} min`;
  return `${h}h ${m}min`;
};

export const formatDate = (isoString: string): string => {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
};

export const categoryLabel: Record<string, string> = {
  ACTION: 'Action',
  COMEDIE: 'Comédie',
  DRAME: 'Drame',
  SCIENCE_FICTION: 'Sci-Fi',
  THRILLER: 'Thriller',
  HORREUR: 'Horreur',
};

export const typeLabel: Record<string, string> = {
  FILM: 'Film',
  SERIE: 'Série',
};

export const categoryColors: Record<string, string> = {
  ACTION: '#ef4444',
  COMEDIE: '#f59e0b',
  DRAME: '#8b5cf6',
  SCIENCE_FICTION: '#06b6d4',
  THRILLER: '#64748b',
  HORREUR: '#dc2626',
};

export const getYouTubeEmbedId = (url: string): string => {
  if (!url) return '';
  const match = url.match(/(?:embed\/|v=|youtu.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
};

export const getProgressPercent = (progressSeconds: number, durationMinutes: number): number => {
  if (!durationMinutes) return 0;
  return Math.min(Math.round((progressSeconds / (durationMinutes * 60)) * 100), 100);
};
