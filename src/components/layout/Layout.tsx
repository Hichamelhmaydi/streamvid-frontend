import React from 'react';
import Navbar from './Navbar';

interface LayoutProps { children: React.ReactNode; }

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div style={{ minHeight: '100vh', background: '#0a0c10', color: '#e2e8f0' }}>
    <Navbar />
    <main style={{ paddingTop: '64px', minHeight: 'calc(100vh - 64px)' }}>
      {children}
    </main>
  </div>
);

export default Layout;
