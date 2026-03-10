import React from 'react';

interface Props { icon?: string; title: string; message?: string; action?: React.ReactNode; }

const EmptyState: React.FC<Props> = ({ icon = '📭', title, message, action }) => (
  <div style={{ textAlign: 'center', padding: '80px 20px' }}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>{icon}</div>
    <h3 style={{ color: '#e2e8f0', fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{title}</h3>
    {message && <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>{message}</p>}
    {action}
  </div>
);

export default EmptyState;
