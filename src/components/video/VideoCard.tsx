import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from '../../types';
import Badge from '../common/Badge';
import { formatDuration } from '../../utils/formatters';

interface Props { video: Video; onDelete?: (id: number) => void; showActions?: boolean; }

const VideoCard: React.FC<Props> = ({ video, onDelete, showActions }) => (
  <div style={styles.card}>
    {/* Thumbnail */}
    <div style={styles.thumb}>
      {video.thumbnailUrl ? (
        <img src={video.thumbnailUrl} alt={video.title} style={styles.img} onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x220/111318/00d4ff?text=StreamVid'; }} />
      ) : (
        <div style={styles.noImg}><span style={{ fontSize: '32px' }}>🎬</span></div>
      )}
      <div style={styles.overlay}>
        <span style={styles.playBtn}>▶</span>
      </div>
      <div style={styles.typeBadge}>
        <Badge value={video.type} kind="type" />
      </div>
    </div>

    {/* Info */}
    <div style={styles.info}>
      <h3 style={styles.title} title={video.title}>{video.title}</h3>
      <div style={styles.meta}>
        <Badge value={video.category} kind="category" />
        <span style={styles.year}>{video.releaseYear}</span>
        {video.duration && <span style={styles.dur}>{formatDuration(video.duration)}</span>}
      </div>
      {video.rating && (
        <div style={styles.rating}>
          <span style={{ color: '#f59e0b' }}>★</span>
          <span style={styles.ratingVal}>{video.rating.toFixed(1)}</span>
        </div>
      )}
      {video.director && <p style={styles.director}>Réal. {video.director}</p>}
    </div>

    {/* Actions */}
    <div style={styles.actions}>
      <Link to={`/videos/${video.id}`} style={styles.btnView}>Voir</Link>
      <Link to={`/videos/${video.id}/edit`} style={styles.btnEdit}>✏</Link>
      {onDelete && (
        <button style={styles.btnDelete} onClick={() => onDelete(video.id)}>🗑</button>
      )}
    </div>
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: '#111318', border: '1px solid #1e2430', borderRadius: '12px',
    overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex', flexDirection: 'column',
  },
  thumb: { position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: '#0a0c10' },
  img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  noImg: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  overlay: {
    position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    opacity: 0, transition: 'opacity 0.2s',
  },
  playBtn: {
    width: '48px', height: '48px', background: 'rgba(0,212,255,0.9)',
    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '18px', color: '#0a0c10',
  },
  typeBadge: { position: 'absolute', top: '10px', left: '10px' },
  info: { padding: '14px 16px', flex: 1 },
  title: { color: '#e2e8f0', fontSize: '14px', fontWeight: 600, margin: '0 0 8px', lineHeight: 1.3,
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  meta: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' },
  year: { color: '#64748b', fontSize: '12px' },
  dur: { color: '#64748b', fontSize: '12px' },
  rating: { display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' },
  ratingVal: { color: '#f59e0b', fontSize: '13px', fontWeight: 600 },
  director: { color: '#64748b', fontSize: '11px', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  actions: { display: 'flex', gap: '8px', padding: '12px 16px', borderTop: '1px solid #1e2430', background: 'rgba(0,0,0,0.2)' },
  btnView: {
    flex: 1, textAlign: 'center', padding: '7px', borderRadius: '8px',
    background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', fontSize: '12px', fontWeight: 700,
  },
  btnEdit: {
    padding: '7px 12px', borderRadius: '8px',
    background: 'rgba(255,255,255,0.05)', color: '#94a3b8', textDecoration: 'none', fontSize: '13px',
  },
  btnDelete: {
    padding: '7px 12px', borderRadius: '8px', fontSize: '13px',
    background: 'rgba(239,68,68,0.08)', border: 'none', color: '#ef4444', cursor: 'pointer',
  },
};

export default VideoCard;
