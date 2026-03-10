import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import Layout from './components/layout/Layout';

import HomePage from './pages/HomePage';
import VideosPage from './pages/VideosPage';
import VideoDetailPage from './pages/VideoDetailPage';
import VideoFormPage from './pages/VideoFormPage';
import UsersPage from './pages/UsersPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import WatchlistPage from './pages/WatchlistPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => (
  <Provider store={store}>
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#111318', color: '#e2e8f0', border: '1px solid #1e2430' },
          success: { iconTheme: { primary: '#10b981', secondary: '#0a0c10' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#0a0c10' } },
        }}
      />
      <Routes>
        {/* Auth pages (no layout) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main pages (with layout) */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/videos" element={<Layout><VideosPage /></Layout>} />
        <Route path="/videos/new" element={<Layout><VideoFormPage /></Layout>} />
        <Route path="/videos/:id" element={<Layout><VideoDetailPage /></Layout>} />
        <Route path="/videos/:id/edit" element={<Layout><VideoFormPage /></Layout>} />
        <Route path="/users" element={<Layout><UsersPage /></Layout>} />
        <Route path="/watchlist" element={<Layout><WatchlistPage /></Layout>} />
        <Route path="/history" element={<Layout><HistoryPage /></Layout>} />
        <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  </Provider>
);

export default App;
