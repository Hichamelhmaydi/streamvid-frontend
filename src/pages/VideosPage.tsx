import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchVideos, deleteVideo, searchVideos, filterVideos, setSelectedVideo } from '../store/slices/videoSlice';
import { VideoFilters } from '../types';
import VideoCard from '../components/video/VideoCard';
import VideoFilterBar from '../components/video/VideoFilterBar';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';

const VideosPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { videos, loading } = useAppSelector((s) => s.videos);
  const [filters, setFilters] = useState<VideoFilters>({});

  useEffect(() => { dispatch(fetchVideos()); }, [dispatch]);

  const handleFiltersChange = useCallback((f: VideoFilters) => {
    setFilters(f);
    if (f.search && f.search.length > 1) {
      dispatch(searchVideos(f.search));
    } else if (f.type || f.category) {
      dispatch(filterVideos({ type: f.type, category: f.category }));
    } else {
      dispatch(fetchVideos());
    }
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Supprimer cette vidéo ?')) {
      dispatch(deleteVideo(id));
    }
  };

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ color: '#e2e8f0', fontSize: '28px', fontWeight: 800, margin: 0 }}>Catalogue</h1>
          <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 0' }}>{videos.length} vidéo{videos.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/videos/new" style={{
          padding: '10px 20px', borderRadius: '10px', background: '#00d4ff',
          color: '#0a0c10', textDecoration: 'none', fontWeight: 700, fontSize: '14px',
        }}>
          + Ajouter
        </Link>
      </div>

      <VideoFilterBar filters={filters} onChange={handleFiltersChange} />

      {loading ? <Spinner /> : videos.length === 0 ? (
        <EmptyState icon="🎬" title="Aucune vidéo trouvée" message="Essayez de modifier vos filtres ou ajoutez une nouvelle vidéo."
          action={<Link to="/videos/new" style={{ padding: '10px 20px', background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', borderRadius: '8px', fontWeight: 700 }}>Ajouter une vidéo</Link>}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
          {videos.map((v) => <VideoCard key={v.id} video={v} onDelete={handleDelete} showActions />)}
        </div>
      )}
    </div>
  );
};

export default VideosPage;
