import React, { useState, useEffect } from 'react';
import { Video, VideoRequest, VideoType, VideoCategory } from '../../types';
import FormField from '../common/FormField';
import toast from 'react-hot-toast';

interface Props { initial?: Video; onSubmit: (data: VideoRequest) => void; loading?: boolean; }

const VIDEO_TYPES = [
  { value: 'FILM',  label: 'Film' },
  { value: 'SERIE', label: 'Série' },
];
const VIDEO_CATS = [
  { value: 'ACTION',           label: 'Action' },
  { value: 'COMEDIE',          label: 'Comédie' },
  { value: 'DRAME',            label: 'Drame' },
  { value: 'SCIENCE_FICTION',  label: 'Science-Fiction' },
  { value: 'THRILLER',         label: 'Thriller' },
  { value: 'HORREUR',          label: 'Horreur' },
];

const emptyForm = (): VideoRequest => ({
  title: '', description: '', thumbnailUrl: '', trailerUrl: '',
  duration: 0, releaseYear: new Date().getFullYear(),
  type: 'FILM', category: 'ACTION', rating: 0, director: '', cast: '',
});

const VideoForm: React.FC<Props> = ({ initial, onSubmit, loading }) => {
  const [form, setForm] = useState<VideoRequest>(emptyForm());

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title, description: initial.description,
        thumbnailUrl: initial.thumbnailUrl || '', trailerUrl: initial.trailerUrl || '',
        duration: initial.duration || 0, releaseYear: initial.releaseYear || 2024,
        type: initial.type, category: initial.category,
        rating: initial.rating || 0, director: initial.director || '', cast: initial.cast || '',
      });
    }
  }, [initial]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: ['duration', 'releaseYear', 'rating'].includes(name) ? Number(value) : value }));
  };

const convertToEmbedUrl = (url: string): string => {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  return url;
};

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!form.title.trim()) { toast.error('Le titre est requis'); return; }
  if (!form.type)         { toast.error('Le type est requis'); return; }
  if (!form.category)     { toast.error('La catégorie est requise'); return; }

  const dataToSend = {
    ...form,
    trailerUrl: convertToEmbedUrl(form.trailerUrl || ''),
  };
  onSubmit(dataToSend);
};

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <FormField label="TITRE" name="title" value={form.title} onChange={handleChange} required placeholder="Ex: Inception" />
        </div>
        <FormField label="TYPE" name="type" value={form.type} onChange={handleChange} options={VIDEO_TYPES} required />
        <FormField label="CATÉGORIE" name="category" value={form.category} onChange={handleChange} options={VIDEO_CATS} required />
        <FormField label="RÉALISATEUR" name="director" value={form.director || ''} onChange={handleChange} placeholder="Ex: Christopher Nolan" />
        <FormField label="ANNÉE" name="releaseYear" type="number" value={form.releaseYear || ''} onChange={handleChange} />
        <FormField label="DURÉE (minutes)" name="duration" type="number" value={form.duration || ''} onChange={handleChange} />
        <FormField label="NOTE (0-10)" name="rating" type="number" value={form.rating || ''} onChange={handleChange} />
        <div style={{ gridColumn: 'span 2' }}>
          <FormField label="CASTING" name="cast" value={form.cast || ''} onChange={handleChange} placeholder="Ex: Leonardo DiCaprio, Tom Hanks" />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <FormField label="URL THUMBNAIL" name="thumbnailUrl" value={form.thumbnailUrl || ''} onChange={handleChange} placeholder="https://..." />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <FormField label="URL TRAILER YOUTUBE (embed)" name="trailerUrl" value={form.trailerUrl || ''} onChange={handleChange} placeholder="https://www.youtube.com/embed/..." />
        </div>
        <div style={{ gridColumn: 'span 2' }}>
          <FormField label="DESCRIPTION" name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Synopsis..." />
        </div>
      </div>
      <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="submit" disabled={loading} style={{
          padding: '11px 28px', borderRadius: '10px', border: 'none',
          background: loading ? '#334155' : '#00d4ff', color: '#0a0c10',
          fontWeight: 700, fontSize: '14px', cursor: loading ? 'not-allowed' : 'pointer',
        }}>
          {loading ? 'Enregistrement...' : initial ? 'Mettre à jour' : 'Créer la vidéo'}
        </button>
      </div>
    </form>
  );
};

export default VideoForm;
