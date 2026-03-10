import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchUsers, createUser, deleteUser, setCurrentUser } from '../store/slices/userSlice';
import { UserRequest } from '../types';
import Modal from '../components/common/Modal';
import FormField from '../components/common/FormField';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import toast from 'react-hot-toast';

const emptyForm = (): UserRequest => ({ username: '', email: '', password: '' });

const UsersPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { users, loading, currentUser } = useAppSelector((s) => s.users);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<UserRequest>(emptyForm());

  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) { toast.error('Tous les champs sont requis'); return; }
    await dispatch(createUser(form));
    setShowModal(false);
    setForm(emptyForm());
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Supprimer cet utilisateur ?')) dispatch(deleteUser(id));
  };

  const handleSelect = (user: any) => {
    dispatch(setCurrentUser(user));
    toast.success(`Connecté en tant que ${user.username}`);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
        <div>
          <h1 style={{ color: '#e2e8f0', fontSize: '28px', fontWeight: 800, margin: 0 }}>Utilisateurs</h1>
          <p style={{ color: '#64748b', fontSize: '14px', margin: '4px 0 0' }}>{users.length} compte{users.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => setShowModal(true)}
          style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#00d4ff', color: '#0a0c10', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
          + Nouvel utilisateur
        </button>
      </div>

      {loading ? <Spinner /> : users.length === 0 ? (
        <EmptyState icon="👤" title="Aucun utilisateur" message="Créez votre premier compte." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {users.map((u) => (
            <div key={u.id} style={{
              background: '#111318', border: `1px solid ${currentUser?.id === u.id ? 'rgba(0,212,255,0.4)' : '#1e2430'}`,
              borderRadius: '12px', padding: '16px 20px',
              display: 'flex', alignItems: 'center', gap: '16px',
            }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg,#00d4ff,#0066ff)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', fontWeight: 700, color: '#fff',
              }}>
                {u.username[0].toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '15px' }}>{u.username}</span>
                  {currentUser?.id === u.id && (
                    <span style={{ padding: '2px 8px', borderRadius: '10px', background: 'rgba(0,212,255,0.1)', color: '#00d4ff', fontSize: '10px', fontWeight: 600 }}>
                      Connecté
                    </span>
                  )}
                </div>
                <div style={{ color: '#64748b', fontSize: '13px' }}>{u.email}</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {currentUser?.id !== u.id && (
                  <button onClick={() => handleSelect(u)} style={{
                    padding: '7px 14px', borderRadius: '8px', border: '1px solid #1e2430',
                    background: 'none', color: '#94a3b8', fontSize: '12px', cursor: 'pointer',
                  }}>
                    Se connecter
                  </button>
                )}
                <button onClick={() => handleDelete(u.id)} style={{
                  padding: '7px 12px', borderRadius: '8px', border: '1px solid rgba(239,68,68,0.3)',
                  background: 'rgba(239,68,68,0.06)', color: '#ef4444', fontSize: '13px', cursor: 'pointer',
                }}>
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Créer un compte">
        <form onSubmit={handleCreate}>
          <FormField label="NOM D'UTILISATEUR" name="username" value={form.username} onChange={handleChange} required placeholder="Ex: johndoe" />
          <FormField label="EMAIL" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
          <FormField label="MOT DE PASSE" name="password" type="password" value={form.password} onChange={handleChange} required placeholder="Min. 6 caractères" />
          <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button type="button" onClick={() => setShowModal(false)}
              style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #1e2430', background: 'none', color: '#94a3b8', cursor: 'pointer' }}>
              Annuler
            </button>
            <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#00d4ff', color: '#0a0c10', fontWeight: 700, cursor: 'pointer' }}>
              Créer
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UsersPage;
