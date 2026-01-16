
import React from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import AccessPage from './pages/AccessPage';
import CabinetPage from './pages/CabinetPage';
import AdminPage from './pages/AdminPage';

const RootRedirect = () => {
  const navigate = useNavigate();
  React.useEffect(() => {
    // Basic logic: if there was a session, try to find it. 
    // Since we don't know the slug, we just go to access.
    navigate('/access');
  }, [navigate]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/access" element={<AccessPage onSuccess={(slug) => window.location.hash = `#/cabinet/${slug}`} />} />
        <Route path="/cabinet/:slug" element={<CabinetPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/access" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
