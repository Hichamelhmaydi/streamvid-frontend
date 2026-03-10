import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { setCurrentUser } from '../store/slices/userSlice';
import { fetchUsers } from '../store/slices/userSlice';
import toast from 'react-hot-toast';

const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { users } = useAppSelector((s) => s.users);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) { toast.error("Entrez votre nom d'utilisateur"); return; }
    setLoading(true);
    await dispatch(fetchUsers());
    const found = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
    if (found) {
      dispatch(setCurrentUser(found));
      toast.success(`Bienvenue, ${found.username} !`);
      navigate('/');
    } else {
      toast.error('Utilisateur introuvable');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>
          <span style={{ color: '#00d4ff', fontSize: '28px' }}>▶</span>
          <span style={{ fontWeight: 800, fontSize: '24px' }}>Stream<span style={{ color: '#00d4ff' }}>Vid</span></span>
        </div>
        <h1 style={styles.title}>Connexion</h1>
        <p style={styles.sub}>Entrez votre nom d'utilisateur pour continuer</p>
        <form onSubmit={handleLogin} style={{ marginTop: '24px' }}>
          <label style={styles.label}>NOM D'UTILISATEUR</label>
          <input
            type="text" value={username} onChange={(e) => setUsername(e.target.value)}
            placeholder="Ex: johndoe" required
            style={styles.input}
          />
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Connexion...' : 'Se connecter →'}
          </button>
        </form>
        <p style={styles.footer}>
          Pas encore de compte ?{' '}
          <Link to="/register" style={{ color: '#00d4ff', textDecoration: 'none', fontWeight: 600 }}>S'inscrire</Link>
        </p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: '#0a0c10' },
  card: { background: '#111318', border: '1px solid #1e2430', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '420px', textAlign: 'center' },
  logo: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '28px', color: '#e2e8f0' },
  title: { color: '#e2e8f0', fontSize: '24px', fontWeight: 700, margin: '0 0 8px' },
  sub: { color: '#64748b', fontSize: '13px', margin: 0 },
  label: { display: 'block', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: 600, letterSpacing: '1px', marginBottom: '6px' },
  input: { width: '100%', padding: '12px 16px', background: '#0a0c10', border: '1px solid #1e2430', borderRadius: '10px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '16px' },
  btn: { width: '100%', padding: '13px', borderRadius: '10px', border: 'none', background: '#00d4ff', color: '#0a0c10', fontWeight: 700, fontSize: '15px', cursor: 'pointer' },
  footer: { color: '#64748b', fontSize: '13px', marginTop: '20px' },
};

export default LoginPage;
