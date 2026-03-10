import React from 'react';
import { VideoFilters, VideoType, VideoCategory } from '../../types';

interface Props { filters: VideoFilters; onChange: (f: VideoFilters) => void; }

const TYPES = ['', 'FILM', 'SERIE'];
const CATS = ['', 'ACTION', 'COMEDIE', 'DRAME', 'SCIENCE_FICTION', 'THRILLER', 'HORREUR'];
const LABELS: Record<string, string> = {
  '': 'Tous', FILM: 'Films', SERIE: 'Séries',
  ACTION: 'Action', COMEDIE: 'Comédie', DRAME: 'Drame',
  SCIENCE_FICTION: 'Sci-Fi', THRILLER: 'Thriller', HORREUR: 'Horreur',
};

const VideoFilterBar: React.FC<Props> = ({ filters, onChange }) => {
  const sel: React.CSSProperties = { background: '#00d4ff18', border: '1px solid #00d4ff44', color: '#00d4ff' };
  const def: React.CSSProperties = { background: 'none', border: '1px solid #1e2430', color: '#64748b' };
  const btn: React.CSSProperties = {
    padding: '5px 14px', borderRadius: '20px', fontSize: '12px',
    fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
      {/* Search */}
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}>🔍</span>
        <input
          type="text" placeholder="Rechercher un titre..."
          value={filters.search || ''}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          style={{ width: '100%', padding: '10px 14px 10px 40px', background: '#111318', border: '1px solid #1e2430', borderRadius: '10px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
        />
      </div>
      {/* Type filter */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {TYPES.map((t) => (
          <button key={t} style={{ ...btn, ...(filters.type === (t || undefined) ? sel : def) }}
            onClick={() => onChange({ ...filters, type: (t as VideoType) || undefined })}>
            {LABELS[t]}
          </button>
        ))}
        <span style={{ color: '#1e2430', margin: '0 4px' }}>|</span>
        {CATS.map((c) => (
          <button key={c} style={{ ...btn, ...(filters.category === (c || undefined) ? sel : def) }}
            onClick={() => onChange({ ...filters, category: (c as VideoCategory) || undefined })}>
            {LABELS[c]}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VideoFilterBar;
