import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { fetchWatchlist, removeFromWatchlist } from '../store/slices/watchlistSlice';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { formatDate } from '../utils/formatters';

const WatchlistPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const currentUser = useCurrentUser();
  const { items, loading } = useAppSelector((s) => s.watchlist);

  useEffect(() => {
    if (!currentUser) { navigate('/login'); return; }
    dispatch(fetchWatchlist(currentUser.id));
  }, [dispatch, currentUser, navigate]);

  const handleRemove = (videoId: number) => {
    if (!currentUser) return;
    dispatch(removeFromWatchlist({ userId: currentUser.id, videoId }));
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ color: '#e2e8f0', fontSize: '28px', fontWeight: 800, margin: 0 }}>Ma Liste</h1>
        <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 0' }}>{items.length} vidéo{items.length !== 1 ? 's' : ''} sauvegardée{items.length !== 1 ? 's' : ''}</p>
      </div>

      {loading ? <Spinner /> : items.length === 0 ? (
        <EmptyState icon="📋" title="Votre liste est vide"
          message="Ajoutez des vidéos à votre liste pour les retrouver facilement."
          action={<Link to="/videos" style={{ padding: '10px 20px', background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', borderRadius: '8px', fontWeight: 700 }}>Parcourir le catalogue</Link>}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {items.map((item) => {
            const v = item.videoDetails;
            return (
              <div key={item.id} style={{ background: '#111318', border: '1px solid #1e2430', borderRadius: '12px', overflow: 'hidden' }}>
                {/* Thumbnail */}
                <div style={{ position: 'relative', aspectRatio: '16/9', background: '#0a0c10' }}>
                  {v?.thumbnailUrl ? (
                    <img src={v.thumbnailUrl} alt={v?.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>🎬</div>
                  )}
                  <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                    <button onClick={() => handleRemove(item.videoId)} title="Retirer de la liste"
                      style={{ background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', color: '#ef4444', cursor: 'pointer', fontSize: '14px' }}>
                      ✕
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: '12px 16px' }}>
                  <h3 style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600, margin: '0 0 6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {v?.title || `Vidéo #${item.videoId}`}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    {v?.type && <Badge value={v.type} kind="type" />}
                    {v?.category && <Badge value={v.category} kind="category" />}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '11px' }}>Ajouté le {formatDate(item.addedAt)}</div>
                </div>

                {/* Actions */}
                <div style={{ padding: '10px 16px', borderTop: '1px solid #1e2430', display: 'flex', gap: '8px' }}>
                  <Link to={`/videos/${item.videoId}`} style={{ flex: 1, textAlign: 'center', padding: '7px', borderRadius: '8px', background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', fontSize: '12px', fontWeight: 700 }}>
                    ▶ Voir
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;
