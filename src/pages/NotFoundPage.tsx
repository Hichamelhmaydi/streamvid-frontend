import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => (
  <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
    <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎬</div>
    <h1 style={{ color: '#00d4ff', fontSize: '72px', fontWeight: 800, margin: '0 0 8px', lineHeight: 1 }}>404</h1>
    <p style={{ color: '#94a3b8', fontSize: '18px', margin: '0 0 32px' }}>Cette page n'existe pas dans notre catalogue</p>
    <Link to="/" style={{ padding: '12px 28px', borderRadius: '10px', background: '#00d4ff', color: '#0a0c10', textDecoration: 'none', fontWeight: 700, fontSize: '15px' }}>
      Retour à l'accueil
    </Link>
  </div>
);

export default NotFoundPage;
