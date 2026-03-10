import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { fetchVideos } from '../store/slices/videoSlice';
import VideoCard from '../components/video/VideoCard';
import Spinner from '../components/common/Spinner';

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { videos, loading } = useAppSelector((s) => s.videos);
  const currentUser = useCurrentUser();

  useEffect(() => { dispatch(fetchVideos()); }, [dispatch]);

  const recent = videos.slice(0, 6);
  const films = videos.filter((v) => v.type === 'FILM').slice(0, 4);
  const series = videos.filter((v) => v.type === 'SERIE').slice(0, 4);

  const featured = videos[0];

  return (
    <div style={{ background: '#0a0c10', minHeight: '100vh' }}>

      {/* HERO */}
      {featured && (
        <div style={styles.hero}>
          {featured.thumbnailUrl && (
            <img src={featured.thumbnailUrl} alt="" style={styles.heroBg} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          )}
          <div style={styles.heroGrad} />
          <div style={styles.heroContent}>
            {!currentUser && (
              <div style={styles.heroBadge}>Bienvenue sur StreamVid</div>
            )}
            <h1 style={styles.heroTitle}>{featured.title}</h1>
            <p style={styles.heroDesc}>{featured.description?.slice(0, 120)}{featured.description?.length > 120 ? '...' : ''}</p>
            <div style={styles.heroActions}>
              <Link to={`/videos/${featured.id}`} style={styles.heroBtn}>▶ Voir le détail</Link>
              {!currentUser && (
                <Link to="/register" style={styles.heroOutline}>Créer un compte</Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STATS BANNER */}
      {!currentUser && (
        <div style={styles.statsBanner}>
          <div style={styles.stat}><span style={styles.statNum}>{videos.length}</span><span style={styles.statLabel}>Vidéos</span></div>
          <div style={styles.statDivider} />
          <div style={styles.stat}><span style={styles.statNum}>{films.length}</span><span style={styles.statLabel}>Films</span></div>
          <div style={styles.statDivider} />
          <div style={styles.stat}><span style={styles.statNum}>{series.length}</span><span style={styles.statLabel}>Séries</span></div>
          <div style={styles.statDivider} />
          <div style={styles.stat}><span style={styles.statNum}>6</span><span style={styles.statLabel}>Catégories</span></div>
        </div>
      )}

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 24px' }}>
        {loading ? <Spinner /> : (
          <>
            {/* Recent */}
            <Section title="Récemment ajoutés" link="/videos">
              <Grid videos={recent} />
            </Section>

            {/* Films */}
            {films.length > 0 && (
              <Section title="Films" link="/videos">
                <Grid videos={films} />
              </Section>
            )}

            {/* Series */}
            {series.length > 0 && (
              <Section title="Séries" link="/videos">
                <Grid videos={series} />
              </Section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; link: string; children: React.ReactNode }> = ({ title, link, children }) => (
  <div style={{ marginBottom: '48px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
      <h2 style={{ color: '#e2e8f0', fontSize: '20px', fontWeight: 700, margin: 0 }}>{title}</h2>
      <Link to={link} style={{ color: '#00d4ff', fontSize: '13px', textDecoration: 'none' }}>Voir tout →</Link>
    </div>
    {children}
  </div>
);

const Grid: React.FC<{ videos: any[] }> = ({ videos }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
    {videos.map((v) => <VideoCard key={v.id} video={v} />)}
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  hero: {
    position: 'relative', height: '500px', overflow: 'hidden',
    display: 'flex', alignItems: 'flex-end',
  },
  heroBg: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' },
  heroGrad: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(to right, rgba(10,12,16,0.95) 40%, transparent 100%), linear-gradient(to top, rgba(10,12,16,1) 0%, transparent 60%)',
  },
  heroContent: { position: 'relative', padding: '0 60px 60px', maxWidth: '600px' },
  heroBadge: {
    display: 'inline-block', padding: '4px 12px', borderRadius: '20px',
    background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)',
    color: '#00d4ff', fontSize: '11px', fontWeight: 600, letterSpacing: '1px',
    marginBottom: '16px',
  },
  heroTitle: { color: '#e2e8f0', fontSize: '36px', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.2 },
  heroDesc: { color: '#94a3b8', fontSize: '14px', lineHeight: 1.6, margin: '0 0 24px' },
  heroActions: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  heroBtn: {
    padding: '12px 28px', borderRadius: '10px', background: '#00d4ff',
    color: '#0a0c10', textDecoration: 'none', fontWeight: 700, fontSize: '15px',
  },
  heroOutline: {
    padding: '12px 28px', borderRadius: '10px',
    border: '1px solid #1e2430', color: '#e2e8f0', textDecoration: 'none', fontWeight: 600,
  },
  statsBanner: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px',
    padding: '24px', background: '#111318', borderBottom: '1px solid #1e2430',
  },
  stat: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  statNum: { color: '#00d4ff', fontSize: '28px', fontWeight: 800 },
  statLabel: { color: '#64748b', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase' },
  statDivider: { width: '1px', height: '40px', background: '#1e2430' },
};

export default HomePage;
