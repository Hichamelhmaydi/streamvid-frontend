import React from 'react';

interface Props { open: boolean; onClose: () => void; title: string; children: React.ReactNode; width?: number; }

const Modal: React.FC<Props> = ({ open, onClose, title, children, width = 560 }) => {
  if (!open) return null;
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={{ ...styles.modal, maxWidth: width }} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>{title}</h2>
          <button style={styles.close} onClick={onClose}>✕</button>
        </div>
        <div style={styles.body}>{children}</div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 2000, padding: '20px',
  },
  modal: {
    background: '#111318', border: '1px solid #1e2430',
    borderRadius: '16px', width: '100%',
    boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
  },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 24px', borderBottom: '1px solid #1e2430',
  },
  title: { color: '#e2e8f0', fontSize: '18px', fontWeight: 700, margin: 0 },
  close: {
    background: 'none', border: 'none', color: '#64748b',
    fontSize: '18px', cursor: 'pointer', padding: '4px',
  },
  body: { padding: '24px' },
};

export default Modal;
