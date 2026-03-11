import React from 'react';
import { Outlet } from 'react-router-dom';
// Исправленные пути для компонентов:
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer';

const Layout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;