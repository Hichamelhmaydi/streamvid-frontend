import React from 'react';
import { categoryLabel, categoryColors, typeLabel } from '../../utils/formatters';

interface Props { value: string; kind: 'category' | 'type' | 'status'; }

const Badge: React.FC<Props> = ({ value, kind }) => {
  let label = value;
  let color = '#64748b';
  let bg = 'rgba(100,116,139,0.12)';

  if (kind === 'category') {
    label = categoryLabel[value] || value;
    color = categoryColors[value] || '#64748b';
    bg = `${color}18`;
  } else if (kind === 'type') {
    label = typeLabel[value] || value;
    color = value === 'FILM' ? '#00d4ff' : '#a78bfa';
    bg = `${color}18`;
  } else if (kind === 'status') {
    label = value === 'COMPLETED' ? '✓ Terminé' : '▶ En cours';
    color = value === 'COMPLETED' ? '#10b981' : '#f59e0b';
    bg = `${color}18`;
  }

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      padding: '3px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 600,
      color, background: bg, border: `1px solid ${color}30`,
    }}>
      {label}
    </span>
  );
};

export default Badge;
