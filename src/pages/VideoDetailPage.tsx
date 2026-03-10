import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { fetchVideoById, deleteVideo } from '../store/slices/videoSlice';
import { addToWatchlist, removeFromWatchlist, fetchWatchlist } from '../store/slices/watchlistSlice';
import { recordWatch } from '../store/slices/historySlice';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';
import { formatDuration } from '../utils/formatters';

const VideoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selectedVideo: video, loading } = useAppSelector((s) => s.videos);
  const { items: watchlist } = useAppSelector((s) => s.watchlist);
  const currentUser = useCurrentUser();
  const [recording, setRecording] = useState(false);

  const videoId = Number(id);
  const inWatchlist = watchlist.some((w) => w.videoId === videoId);

  useEffect(() => {
    dispatch(fetchVideoById(videoId));
    if (currentUser) dispatch(fetchWatchlist(currentUser.id));
  }, [dispatch, videoId, currentUser]);

  const handleWatchlist = () => {
    if (!currentUser) { navigate('/login'); return; }
    if (inWatchlist) {
      dispatch(removeFromWatchlist({ userId: currentUser.id, videoId }));
    } else {
      dispatch(addToWatchlist({ userId: currentUser.id, videoId }));
    }
  };

  const handleRecordWatch = async () => {
    if (!currentUser) { navigate('/login'); return; }
    setRecording(true);
    await dispatch(recordWatch({ userId: currentUser.id, data: { videoId, progressTime: 0, completed: false } }));
    setRecording(false);
  };

  const handleDelete = () => {
    if (window.confirm('Supprimer cette vidéo ?')) {
      dispatch(deleteVideo(videoId));
      navigate('/videos');
    }
  };

  if (loading) return <Spinner />;
  if (!video) return <div style={{ padding: '60px', textAlign: 'center', color: '#64748b' }}>Vidéo introuvable</div>;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Back */}
      <Link to="/videos" style={{ color: '#64748b', textDecoration: 'none', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}>
        ← Retour au catalogue
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '32px' }}>
        {/* Left: Thumbnail + Actions */}
        <div>
          {video.thumbnailUrl ? (
            <img src={video.thumbnailUrl} alt={video.title} style={{ width: '100%', borderRadius: '16px', display: 'block', border: '1px solid #1e2430' }}
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x560/111318/00d4ff?text=StreamVid'; }} />
          ) : (
            <div style={{ width: '100%', aspectRatio: '2/3', background: '#111318', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', border: '1px solid #1e2430' }}>🎬</div>
          )}

          {/* Action buttons */}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={handleRecordWatch} disabled={recording}
              style={{ padding: '12px', borderRadius: '10px', border: 'none', background: '#00d4ff', color: '#0a0c10', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
              ▶ Regarder
            </button>
            <button onClick={handleWatchlist}
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid ' + (inWatchlist ? '#ef4444' : '#1e2430'), background: inWatchlist ? 'rgba(239,68,68,0.08)' : 'none', color: inWatchlist ? '#ef4444' : '#94a3b8', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
              {inWatchlist ? '✕ Retirer de ma liste' : '+ Ajouter à ma liste'}
            </button>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to={`/videos/${video.id}/edit`} style={{ flex: 1, textAlign: 'center', padding: '10px', borderRadius: '10px', border: '1px solid #1e2430', color: '#94a3b8', textDecoration: 'none', fontSize: '13px' }}>
                ✏ Modifier
              </Link>
              <button onClick={handleDelete} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.06)', color: '#ef4444', cursor: 'pointer', fontSize: '13px' }}>
                🗑 Supprimer
              </button>
            </div>
          </div>
        </div>

        {/* Right: Info */}
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <Badge value={video.type} kind="type" />
            <Badge value={video.category} kind="category" />
          </div>

          <h1 style={{ color: '#e2e8f0', fontSize: '32px', fontWeight: 800, margin: '0 0 8px', lineHeight: 1.2 }}>{video.title}</h1>

          {/* Meta row */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {video.releaseYear && <InfoItem label="Année" value={String(video.releaseYear)} />}
            {video.duration && <InfoItem label="Durée" value={formatDuration(video.duration)} />}
            {video.rating && <InfoItem label="Note" value={`★ ${video.rating.toFixed(1)}/10`} accent />}
          </div>

          {video.description && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ color: '#64748b', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', margin: '0 0 8px' }}>Synopsis</h3>
              <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{video.description}</p>
            </div>
          )}

          {video.director && <DetailRow label="Réalisateur" value={video.director} />}
          {video.cast && <DetailRow label="Casting" value={video.cast} />}
          {/* YouTube Trailer */}
          {video.trailerUrl && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ color: '#64748b', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', margin: '0 0 12px' }}>Bande-annonce</h3>
              <div style={{ position: 'relative', paddingBottom: '56.25%', background: '#111318', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1e2430' }}>
                <iframe
                  src={video.trailerUrl} title="Trailer"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                  allowFullScreen
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ label: string; value: string; accent?: boolean }> = ({ label, value, accent }) => (
  <div>
    <div style={{ color: '#64748b', fontSize: '11px', letterSpacing: '0.5px', marginBottom: '2px' }}>{label}</div>
    <div style={{ color: accent ? '#f59e0b' : '#e2e8f0', fontSize: '14px', fontWeight: 600 }}>{value}</div>
  </div>
);

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ marginBottom: '10px' }}>
    <span style={{ color: '#64748b', fontSize: '12px', fontWeight: 600 }}>{label} : </span>
    <span style={{ color: '#94a3b8', fontSize: '13px' }}>{value}</span>
  </div>
);

export default VideoDetailPage;
