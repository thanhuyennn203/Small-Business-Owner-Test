import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import MainLayout from '../components/layout/MainLayout';
import CategoriesPage from '../features/categories/pages/CategoriesPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.CATEGORIES} element={<CategoriesPage />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.CATEGORIES} replace />} />
    </Routes>
  );
}