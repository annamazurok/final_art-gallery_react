import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import WelcomePage from '../pages/welcome/WelcomePage';
import HomePage from '../pages/home/HomePage';
import ArtistsPage from '../pages/artists/ArtistsPage';
import PaintingsPage from '../pages/paintings/PaintingsPage';
import ExhibitionsPage from '../pages/exhibitions/ExhibitionsPage';
import NotFoundPage from '../pages/404/NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/welcome" replace />} />

      <Route path="/welcome" element={<WelcomePage />} />

      <Route element={<Layout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/artists" element={<ArtistsPage />} />
        <Route path="/paintings" element={<PaintingsPage />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default AppRoutes;