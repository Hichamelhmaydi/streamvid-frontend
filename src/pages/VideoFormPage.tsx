import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { createVideo, updateVideo, fetchVideoById } from '../store/slices/videoSlice';
import { VideoRequest } from '../types';
import VideoForm from '../components/video/VideoForm';
import Spinner from '../components/common/Spinner';

const VideoFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { selectedVideo, loading } = useAppSelector((s) => s.videos);
  const isEdit = Boolean(id);

  useEffect(() => {
    if (id) dispatch(fetchVideoById(Number(id)));
  }, [dispatch, id]);

  const handleSubmit = async (data: VideoRequest) => {
    if (isEdit && id) {
      await dispatch(updateVideo({ id: Number(id), data }));
      navigate(`/videos/${id}`);
    } else {
      const result = await dispatch(createVideo(data));
      if (createVideo.fulfilled.match(result)) {
        navigate(`/videos/${result.payload.id}`);
      }
    }
  };

  if (loading && isEdit) return <Spinner />;

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/videos" style={{ color: '#64748b', textDecoration: 'none', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}>
        ← Retour
      </Link>
      <div style={{ background: '#111318', border: '1px solid #1e2430', borderRadius: '16px', padding: '32px' }}>
        <h1 style={{ color: '#e2e8f0', fontSize: '22px', fontWeight: 700, margin: '0 0 24px' }}>
          {isEdit ? '✏ Modifier la vidéo' : '+ Nouvelle vidéo'}
        </h1>
        <VideoForm initial={isEdit ? selectedVideo ?? undefined : undefined} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default VideoFormPage;
