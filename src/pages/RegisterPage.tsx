import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { createUser } from '../store/slices/userSlice';
import toast from 'react-hot-toast';

const RegisterPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Mot de passe trop court (min 6 caractères)'); return; }
    setLoading(true);
    const result = await dispatch(createUser(form));
    if (createUser.fulfilled.match(result)) navigate('/');
    setLoading(false);
  };

  const field = (label: string, name: string, type = 'text', placeholder = '') => (
    <div style={{ marginBottom: '16px' }}>
      <label style={styles.label}>{label}</label>
      <input name={name} type={type} value={(form as any)[name]} onChange={handleChange} placeholder={placeholder} required
        style={styles.input} />
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>
          <span style={{ color: '#00d4ff', fontSize: '28px' }}>▶</span>
          <span style={{ fontWeight: 800, fontSize: '24px' }}>Stream<span style={{ color: '#00d4ff' }}>Vid</span></span>
        </div>
        <h1 style={styles.title}>Créer un compte</h1>
        <form onSubmit={handleSubmit} style={{ marginTop: '24px' }}>
          {field("NOM D'UTILISATEUR", 'username', 'text', 'johndoe')}
          {field('EMAIL', 'email', 'email', 'john@example.com')}
          {field('MOT DE PASSE', 'password', 'password', 'Min. 6 caractères')}
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Création...' : "Créer mon compte →"}
          </button>
        </form>
        <p style={styles.footer}>
          Déjà un compte ?{' '}
          <Link to="/login" style={{ color: '#00d4ff', textDecoration: 'none', fontWeight: 600 }}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', background: '#0a0c10' },
  card: { background: '#111318', border: '1px solid #1e2430', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '420px', textAlign: 'center' },
  logo: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '28px', color: '#e2e8f0' },
  title: { color: '#e2e8f0', fontSize: '24px', fontWeight: 700, margin: 0 },
  label: { display: 'block', textAlign: 'left', color: '#94a3b8', fontSize: '11px', fontWeight: 600, letterSpacing: '1px', marginBottom: '6px' },
  input: { width: '100%', padding: '12px 16px', background: '#0a0c10', border: '1px solid #1e2430', borderRadius: '10px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box' },
  btn: { width: '100%', marginTop: '8px', padding: '13px', borderRadius: '10px', border: 'none', background: '#00d4ff', color: '#0a0c10', fontWeight: 700, fontSize: '15px', cursor: 'pointer' },
  footer: { color: '#64748b', fontSize: '13px', marginTop: '20px' },
};

export default RegisterPage;
