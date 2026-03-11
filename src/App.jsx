import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext'; // Импортируем провайдер языка
import Layout from './layout/Layout';
import Home from './pages/Home';
import MatrixBackground from './components/MatrixBackground';

function App() {
  return (
    <LanguageProvider>
      <MatrixBackground />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}

export default App;