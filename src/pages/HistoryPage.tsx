import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { fetchHistory, fetchStatistics, clearHistory } from '../store/slices/historySlice';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { formatDate, formatWatchTime, getProgressPercent } from '../utils/formatters';

const HistoryPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const currentUser = useCurrentUser();
  const { items, statistics, loading } = useAppSelector((s) => s.history);

  useEffect(() => {
    if (!currentUser) { navigate('/login'); return; }
    dispatch(fetchHistory(currentUser.id));
    dispatch(fetchStatistics(currentUser.id));
  }, [dispatch, currentUser, navigate]);

  const handleClear = () => {
    if (!currentUser || !window.confirm("Effacer tout l'historique ?")) return;
    dispatch(clearHistory(currentUser.id));
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ color: '#e2e8f0', fontSize: '28px', fontWeight: 800, margin: 0 }}>Historique</h1>
          <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 0' }}>{items.length} vidéo{items.length !== 1 ? 's' : ''} visionnée{items.length !== 1 ? 's' : ''}</p>
        </div>
        {items.length > 0 && (
          <button onClick={handleClear} style={{ padding: '8px 18px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.06)', color: '#ef4444', cursor: 'pointer', fontSize: '13px' }}>
            Effacer l'historique
          </button>
        )}
      </div>

      {/* Statistics */}
      {statistics && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Total visionné', value: statistics.totalVideosWatched, color: '#00d4ff' },
            { label: 'Terminés', value: statistics.completedVideos, color: '#10b981' },
            { label: 'En cours', value: statistics.inProgressVideos, color: '#f59e0b' },
            { label: 'Temps de visionnage', value: formatWatchTime(statistics.totalWatchTimeSeconds), color: '#a78bfa' },
          ].map((s) => (
            <div key={s.label} style={{ background: '#111318', border: '1px solid #1e2430', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              <div style={{ color: s.color, fontSize: '26px', fontWeight: 800 }}>{s.value}</div>
              <div style={{ color: '#64748b', fontSize: '11px', marginTop: '4px', letterSpacing: '0.5px' }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      )}

      {loading ? <Spinner /> : items.length === 0 ? (
        <EmptyState icon="📺" title="Aucun historique" message="Commencez à regarder des vidéos pour les retrouver ici."
          action={<Link to="/videos" style={{ padding: '10px 20px', background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', borderRadius: '8px', fontWeight: 700 }}>Parcourir le catalogue</Link>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map((item) => {
            const v = item.videoDetails;
            const pct = v ? getProgressPercent(item.progressTime, v.duration) : 0;
            return (
              <div key={item.id} style={{ background: '#111318', border: '1px solid #1e2430', borderRadius: '12px', display: 'flex', gap: '16px', overflow: 'hidden' }}>
                {/* Thumb */}
                <div style={{ width: '140px', flexShrink: 0, background: '#0a0c10', position: 'relative' }}>
                  {v?.thumbnailUrl ? (
                    <img src={v.thumbnailUrl} alt={v?.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', minHeight: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🎬</div>
                  )}
                  {/* Progress bar */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: '#1e2430' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: item.completed ? '#10b981' : '#00d4ff' }} />
                  </div>
                </div>

                {/* Info */}
                <div style={{ flex: 1, padding: '14px 16px 14px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600, margin: '0 0 6px' }}>
                    {v?.title || `Vidéo #${item.videoId}`}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <Badge value={item.completed ? 'COMPLETED' : 'IN_PROGRESS'} kind="status" />
                    {v?.category && <Badge value={v.category} kind="category" />}
                    <span style={{ color: '#64748b', fontSize: '11px' }}>{pct}% visionné</span>
                  </div>
                  <div style={{ color: '#64748b', fontSize: '11px' }}>Regardé le {formatDate(item.watchedAt)}</div>
                </div>

                {/* Action */}
                <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
                  <Link to={`/videos/${item.videoId}`}
                    style={{ padding: '8px 16px', borderRadius: '8px', background: '#00d4ff18', border: '1px solid #00d4ff44', color: '#00d4ff', textDecoration: 'none', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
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

export default HistoryPage;
