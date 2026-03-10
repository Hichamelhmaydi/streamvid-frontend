import React from 'react';

const Spinner: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
    <div style={{
      width: size, height: size,
      border: `3px solid #1e2430`,
      borderTop: `3px solid #00d4ff`,
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default Spinner;
