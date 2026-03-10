import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { logout } from '../../store/slices/userSlice';

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentUser = useCurrentUser();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>▶</span>
          <span style={styles.logoText}>Stream<span style={styles.logoAccent}>Vid</span></span>
        </Link>

        {/* Links */}
        <div style={styles.links}>
          <Link to="/videos" style={{ ...styles.link, ...(isActive('/videos') ? styles.linkActive : {}) }}>
            Catalogue
          </Link>
          {currentUser && (
            <>
              <Link to="/watchlist" style={{ ...styles.link, ...(isActive('/watchlist') ? styles.linkActive : {}) }}>
                Ma Liste
              </Link>
              <Link to="/history" style={{ ...styles.link, ...(isActive('/history') ? styles.linkActive : {}) }}>
                Historique
              </Link>
            </>
          )}
        </div>

        {/* User area */}
        <div style={styles.userArea}>
          {currentUser ? (
            <div style={styles.userMenu}>
              <button style={styles.userBtn} onClick={() => setMenuOpen(!menuOpen)}>
                <span style={styles.avatar}>{currentUser.username[0].toUpperCase()}</span>
                <span style={styles.username}>{currentUser.username}</span>
                <span style={{ color: '#94a3b8', fontSize: '10px' }}>▼</span>
              </button>
              {menuOpen && (
                <div style={styles.dropdown}>
                  <div style={styles.dropdownHeader}>
                    <div style={styles.dropdownName}>{currentUser.username}</div>
                    <div style={styles.dropdownEmail}>{currentUser.email}</div>
                  </div>
                  <Link to={`/users/${currentUser.id}`} style={styles.dropdownItem} onClick={() => setMenuOpen(false)}>
                    Mon profil
                  </Link>
                  <button style={styles.dropdownLogout} onClick={handleLogout}>
                    Se déconnecter
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" style={styles.btnOutline}>Connexion</Link>
              <Link to="/register" style={styles.btnPrimary}>S'inscrire</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles: Record<string, React.CSSProperties> = {
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    background: 'rgba(10, 12, 16, 0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #1e2430',
    height: '64px',
  },
  container: {
    maxWidth: '1400px', margin: '0 auto',
    padding: '0 24px', height: '100%',
    display: 'flex', alignItems: 'center', gap: '32px',
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: '8px',
    textDecoration: 'none', flexShrink: 0,
  },
  logoIcon: { color: '#00d4ff', fontSize: '20px' },
  logoText: { fontFamily: 'sans-serif', fontWeight: 800, fontSize: '20px', color: '#e2e8f0' },
  logoAccent: { color: '#00d4ff' },
  links: { display: 'flex', alignItems: 'center', gap: '4px', flex: 1 },
  link: {
    textDecoration: 'none', color: '#94a3b8', fontSize: '14px',
    padding: '6px 14px', borderRadius: '8px', fontWeight: 500,
    transition: 'all 0.2s',
  },
  linkActive: { color: '#00d4ff', background: 'rgba(0,212,255,0.08)' },
  userArea: { display: 'flex', alignItems: 'center', gap: '12px', marginLeft: 'auto', flexShrink: 0 },
  userMenu: { position: 'relative' },
  userBtn: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: 'rgba(255,255,255,0.04)', border: '1px solid #1e2430',
    borderRadius: '10px', padding: '6px 12px', cursor: 'pointer', color: '#e2e8f0',
    fontSize: '13px',
  },
  avatar: {
    width: '26px', height: '26px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: 700, color: '#fff',
    flexShrink: 0,
  },
  username: { color: '#e2e8f0', fontSize: '13px', fontWeight: 500 },
  dropdown: {
    position: 'absolute', top: 'calc(100% + 8px)', right: 0,
    background: '#111318', border: '1px solid #1e2430', borderRadius: '12px',
    minWidth: '200px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden',
  },
  dropdownHeader: { padding: '14px 16px', borderBottom: '1px solid #1e2430' },
  dropdownName: { fontSize: '13px', fontWeight: 600, color: '#e2e8f0' },
  dropdownEmail: { fontSize: '11px', color: '#64748b', marginTop: '2px' },
  dropdownItem: {
    display: 'block', padding: '10px 16px', color: '#94a3b8',
    textDecoration: 'none', fontSize: '13px',
  },
  dropdownLogout: {
    width: '100%', textAlign: 'left', padding: '10px 16px',
    background: 'none', border: 'none', color: '#ef4444', fontSize: '13px', cursor: 'pointer',
    borderTop: '1px solid #1e2430',
  },
  btnOutline: {
    padding: '7px 16px', borderRadius: '8px',
    border: '1px solid #1e2430', color: '#e2e8f0', textDecoration: 'none',
    fontSize: '13px', fontWeight: 500,
  },
  btnPrimary: {
    padding: '7px 16px', borderRadius: '8px',
    background: '#00d4ff', color: '#0a0c10', textDecoration: 'none',
    fontSize: '13px', fontWeight: 700,
  },
};

export default Navbar;
